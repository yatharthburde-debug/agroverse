const { initializeApp, applicationDefault } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

const uid = process.argv[2];
const enabled = process.argv[3] !== "false";
if (!uid) {
  console.error("Usage: node functions/set-moderator.js <firebase-auth-uid> [false]");
  process.exit(1);
}

initializeApp({ credential: applicationDefault() });
getAuth().getUser(uid)
  .then(user => getAuth().setCustomUserClaims(uid, { ...user.customClaims, moderator: enabled }))
  .then(() => console.log("Moderator claim updated. The user must sign out and sign in again."))
  .catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
