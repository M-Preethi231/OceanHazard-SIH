/**
 * Seed demo reports into Firestore using Admin SDK.
 * This script requires FIREBASE_SERVICE_ACCOUNT_JSON env var (stringified JSON) and NEXT_PUBLIC_FIREBASE_PROJECT_ID.
 * Usage: FIREBASE_SERVICE_ACCOUNT_JSON='{"type":...}' node scripts/seedDemo.js
 */
const admin = require('firebase-admin')
const sa = process.env.FIREBASE_SERVICE_ACCOUNT_JSON
if(!sa){
  console.error('Set FIREBASE_SERVICE_ACCOUNT_JSON env var with service account JSON string'); process.exit(1)
}
const serviceAccount = JSON.parse(sa)
admin.initializeApp({ credential: admin.credential.cert(serviceAccount) })
const db = admin.firestore()
async function seed(){
  const reports = [
    { text: 'Coastal flooding at East Bay. Water level high, houses affected.', location:{lat:11.1271,lng:78.6569}, status:'verified', image:'' },
    { text: 'Broken fishing boat near shore, oil spill suspected.', location:{lat:10.8505,lng:76.2711}, status:'verified', image:'' },
    { text: 'Strong winds and uprooted trees on coastal road.', location:{lat:9.9252,lng:78.1198}, status:'suspicious', image:'' }
  ]
  for(const r of reports){
    await db.collection('reports').add({...r, createdAt: admin.firestore.FieldValue.serverTimestamp()})
  }
  console.log('Seeded demo reports')
}
seed().then(()=>process.exit(0))
