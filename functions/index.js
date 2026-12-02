const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const { getAuth } = require("firebase-admin/auth");

initializeApp();
const db = getFirestore();
const REGION = "asia-south1";

function requireUser(request) {
  if (!request.auth) throw new HttpsError("unauthenticated", "Please sign in first.");
  return request.auth;
}

function requireModerator(request) {
  const user = requireUser(request);
  if (user.token.moderator !== true) {
    throw new HttpsError("permission-denied", "Moderator access is required.");
  }
  return user;
}

exports.listPendingContent = onCall({ region: REGION }, async (request) => {
  requireModerator(request);
  const [posts, listings] = await Promise.all([
    db.collection("communityPosts").where("status", "==", "pending").limit(50).get(),
    db.collection("marketListings").where("status", "==", "pending").limit(50).get()
  ]);
  const clean = (snap, type) => snap.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      type,
      title: String(data.title || ""),
      message: String(data.message || data.description || "").slice(0, 1000),
      category: String(data.topic || data.category || ""),
      ownerUid: String(data.authorUid || data.sellerUid || ""),
      createdAt: data.createdAt && data.createdAt.toDate ? data.createdAt.toDate().toISOString() : null
    };
  });
  return { items: [...clean(posts, "community"), ...clean(listings, "marketplace")] };
});

exports.moderateContent = onCall({ region: REGION }, async (request) => {
  requireModerator(request);
  const { id, type, decision } = request.data || {};
  if (typeof id !== "string" || id.length < 1 || id.length > 150 ||
      !["community", "marketplace"].includes(type) ||
      !["approved", "rejected"].includes(decision)) {
    throw new HttpsError("invalid-argument", "Invalid moderation request.");
  }
  const collection = type === "community" ? "communityPosts" : "marketListings";
  const ref = db.collection(collection).doc(id);
  await db.runTransaction(async tx => {
    const snap = await tx.get(ref);
    if (!snap.exists || snap.get("status") !== "pending") {
      throw new HttpsError("failed-precondition", "This item is no longer pending.");
    }
    tx.update(ref, {
      status: decision,
      moderatedAt: FieldValue.serverTimestamp(),
      moderatedBy: request.auth.uid
    });
  });
  return { ok: true, status: decision };
});

async function deleteMatching(query) {
  while (true) {
    const snap = await query.limit(400).get();
    if (snap.empty) return;
    const batch = db.batch();
    snap.docs.forEach(doc => batch.delete(doc.ref));
    await batch.commit();
  }
}

exports.deleteMyAccount = onCall({ region: REGION }, async (request) => {
  const user = requireUser(request);
  const uid = user.uid;
  await Promise.all([
    db.recursiveDelete(db.collection("users").doc(uid)),
    deleteMatching(db.collection("communityPosts").where("authorUid", "==", uid)),
    deleteMatching(db.collection("marketListings").where("sellerUid", "==", uid))
  ]);
  await getAuth().deleteUser(uid);
  return { ok: true };
});
