import 'dotenv/config';
import admin from 'firebase-admin';

const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
if (!serviceAccountJson) {
  console.error('Missing FIREBASE_SERVICE_ACCOUNT_JSON env var containing your service account JSON');
  process.exit(1);
}
const serviceAccount = JSON.parse(serviceAccountJson);

if (!admin.apps.length) {
  admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
}

const db = admin.firestore();

function toHours(minutes) {
  return Math.round((minutes / 60) * 100) / 100; // 2 decimals
}

async function main() {
  console.log('Reading usage_events…');
  const usageSnap = await db.collection('usage_events').get();
  console.log(`Found ${usageSnap.size} usage events`);

  const byAsset = new Map();
  for (const doc of usageSnap.docs) {
    const u = doc.data();
    const assetId = u.assetId;
    if (!assetId) continue;
    const current = byAsset.get(assetId) || { runtime: 0, idle: 0 };
    current.runtime += Number(u.runtimeDeltaMinutes || 0);
    current.idle += Number(u.idleDeltaMinutes || 0);
    byAsset.set(assetId, current);
  }

  console.log(`Aggregating for ${byAsset.size} assets…`);
  const writer = db.bulkWriter();
  writer.onWriteError((e) => { console.error('Write error:', e.documentRef.path, e.message); return true; });

  let updated = 0;
  for (const [assetId, sums] of byAsset.entries()) {
    writer.update(db.collection('assets').doc(assetId), {
      runtimeHours: toHours(sums.runtime),
      idleHours: toHours(sums.idle),
    });
    updated++;
  }

  await writer.close();
  console.log(`Backfill complete. Updated ${updated} assets.`);
}

main().catch((e) => { console.error(e); process.exit(1); });



