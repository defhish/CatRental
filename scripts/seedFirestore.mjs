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

function parseArgs() {
  const argMap = Object.fromEntries(
    process.argv.slice(2).map((a) => {
      const [k, v] = a.replace(/^--/, '').split('=');
      return [k, v ?? '1'];
    })
  );
  return {
    sites: parseInt(argMap.sites || process.env.SEED_SITES || '10', 10),
    customers: parseInt(argMap.customers || process.env.SEED_CUSTOMERS || '100', 10),
    assets: parseInt(argMap.assets || process.env.SEED_ASSETS || '500', 10),
    usagePerRented: parseInt(argMap.usage || process.env.SEED_USAGE || '2', 10),
    rentRatio: parseFloat(argMap.rentRatio || process.env.SEED_RENT_RATIO || '0.4'),
    seed: (argMap.seed || process.env.SEED_SEED || Date.now().toString())
  };
}

// Lightweight seeded PRNG (mulberry32)
function createPRNG(seedStr) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  let a = h;
  return function rand() {
    a += 0x6D2B79F5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pad(n, width) { return String(n).padStart(width, '0'); }
function randInt(rand, min, max) { return Math.floor(rand() * (max - min + 1)) + min; }
function randChoice(rand, arr) { return arr[Math.floor(rand() * arr.length)]; }
function shuffleInPlace(rand, arr) { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; }
function codeFrom(rand, prefix, len) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let s = '';
  for (let i = 0; i < len; i++) s += alphabet[Math.floor(rand() * alphabet.length)];
  return `${prefix}-${s}`;
}

async function main() {
  const { sites, customers, assets, usagePerRented, rentRatio, seed } = parseArgs();
  const rand = createPRNG(String(seed));

  const writer = db.bulkWriter();
  writer.onWriteError((error) => {
    console.error('Write error:', error.documentRef.path, error.message);
    return true; // retry
  });

  // Seed sites with deterministic IDs but randomized geo around clusters
  const siteGeos = [];
  for (let i = 1; i <= sites; i++) {
    const id = `site-${pad(i, 3)}`;
    const baseLat = 25 + (i % 20);
    const baseLng = -120 + (i % 20);
    const lat = baseLat + (rand() - 0.5) * 0.2;
    const lng = baseLng + (rand() - 0.5) * 0.2;
    siteGeos[i] = { lat, lng };
    writer.set(db.collection('sites').doc(id), {
      name: `Site ${i}`,
      lat,
      lng,
      radiusMeters: 2000,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
  }

  // Seed customers
  const firstNames = ['Acme', 'North', 'West', 'Prime', 'Atlas', 'Nova', 'Pioneer', 'Summit', 'Vertex', 'Apex'];
  const lastNames = ['Build', 'Construct', 'Works', 'Heavy', 'Hire', 'Rentals', 'Logistics', 'Power', 'Tools', 'Systems'];
  for (let i = 1; i <= customers; i++) {
    const id = `customer-${pad(i, 4)}`;
    const name = `${randChoice(rand, firstNames)} ${randChoice(rand, lastNames)} ${i}`;
    writer.set(db.collection('customers').doc(id), {
      name,
      email: `${name.toLowerCase().replace(/\s+/g, '')}@example.test`,
      phone: `+1-${randInt(rand,200,999)}-${pad(randInt(rand,0,9999),4)}`,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
  }

  const assetTypes = ['Excavator', 'Generator', 'Loader', 'Forklift', 'Compressor', 'Bulldozer', 'Crane'];

  // Seed assets
  for (let i = 1; i <= assets; i++) {
    const id = `asset-${pad(i, 5)}`;
    const siteIndex = randInt(rand, 1, sites);
    const siteId = `site-${pad(siteIndex, 3)}`;
    const type = randChoice(rand, assetTypes);
    const status = rand() < 0.15 ? 'maintenance' : 'available';
    writer.set(db.collection('assets').doc(id), {
      name: `${type} ${pad(i, 4)}`,
      type,
      siteId,
      trackerCode: codeFrom(rand, `QR-${type.slice(0,3).toUpperCase()}`, 6),
      status,
      fuelLevel: randInt(rand, 20, 100),
      runtimeHours: 0,
      idleHours: 0,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
  }

  await writer.close();

  // Rentals and usage (separate writer to avoid long open)
  const writer2 = db.bulkWriter();
  writer2.onWriteError((e) => { console.error('Write error:', e.documentRef.path, e.message); return true; });

  const rentedCount = Math.floor(assets * rentRatio);
  // choose random unique assets to rent
  const allAssetIds = Array.from({length: assets}, (_, idx) => `asset-${pad(idx+1,5)}`);
  shuffleInPlace(rand, allAssetIds);
  const rentedAssets = allAssetIds.slice(0, rentedCount);

  for (let i = 0; i < rentedAssets.length; i++) {
    const assetId = rentedAssets[i];
    const rentalId = `rental-${assetId}`;
    const siteIndex = randInt(rand, 1, sites);
    const siteId = `site-${pad(siteIndex, 3)}`;
    const customerId = `customer-${pad(randInt(rand,1,customers), 4)}`;
    const start = new Date(Date.now() - randInt(rand, 1, 48) * 3600 * 1000);
    const due = new Date(Date.now() + randInt(rand, 4, 72) * 3600 * 1000);

    writer2.set(db.collection('rentals').doc(rentalId), {
      assetId, customerId, siteId,
      status: 'active',
      startAt: admin.firestore.Timestamp.fromDate(start),
      dueAt: admin.firestore.Timestamp.fromDate(due),
      pricePerHour: 20 + randInt(rand, 0, 20),
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    // reflect asset status
    writer2.update(db.collection('assets').doc(assetId), { status: 'rented' });

    // Variable usage per asset and deltas
    const usageN = usagePerRented + randInt(rand, 0, 3); // vary count 0..3 more per asset
    let runtimeSum = 0;
    let idleSum = 0;
    for (let j = 1; j <= usageN; j++) {
      const runtime = randInt(rand, 6, 35);      // 6..35 min
      const idle = randInt(rand, 0, 15);         // 0..15 min
      runtimeSum += runtime;
      idleSum += idle;
      const uId = `usage-${assetId}-${pad(j, 2)}`;
      writer2.set(db.collection('usage_events').doc(uId), {
        assetId,
        rentalId,
        ts: admin.firestore.FieldValue.serverTimestamp(),
        runtimeDeltaMinutes: runtime,
        idleDeltaMinutes: idle,
        fuelDelta: -1 * randInt(rand, 1, 4),
        lat: siteGeos[siteIndex].lat + (rand() - 0.5) * 0.01,
        lng: siteGeos[siteIndex].lng + (rand() - 0.5) * 0.01,
        source: 'sim',
      });
    }

    // Write per-asset totals (hours, 2 decimals)
    const runtimeHours = Math.round((runtimeSum / 60) * 100) / 100;
    const idleHours = Math.round((idleSum / 60) * 100) / 100;
    writer2.update(db.collection('assets').doc(assetId), {
      runtimeHours,
      idleHours,
      fuelLevel: admin.firestore.FieldValue.increment(-Math.min(40, Math.ceil(runtimeSum / 20)))
    });
  }

  await writer2.close();

  console.log(`Seed completed: sites=${sites}, customers=${customers}, assets=${assets}, rentals=${rentedCount}, usagePerRented=${usagePerRented}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
