"use client";

import { useState } from "react";
import { db } from "@/lib/firebaseClient";
import {
  addDoc,
  collection,
  getDocs,
  query,
  where,
  serverTimestamp,
  Timestamp,
  doc,
  runTransaction,
} from "firebase/firestore";

async function getOrCreateByField(colName, field, value, createData) {
  const q = query(collection(db, colName), where(field, "==", value));
  const snap = await getDocs(q);
  if (!snap.empty) {
    const d = snap.docs[0];
    return { id: d.id, ref: d.ref, exists: true };
  }
  const ref = await addDoc(collection(db, colName), createData);
  return { id: ref.id, ref, exists: false };
}

export default function SeedPage() {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const handleSeed = async () => {
    setStatus("loading");
    setMessage("");
    try {
      // Sites
      const central = await getOrCreateByField("sites", "name", "Central Depot", {
        name: "Central Depot",
        lat: 40.7128,
        lng: -74.0060,
        radiusMeters: 2000,
        createdAt: serverTimestamp(),
      });
      const west = await getOrCreateByField("sites", "name", "West Yard", {
        name: "West Yard",
        lat: 34.0522,
        lng: -118.2437,
        radiusMeters: 2000,
        createdAt: serverTimestamp(),
      });

      // Customers
      const acme = await getOrCreateByField("customers", "name", "Acme Construction", {
        name: "Acme Construction",
        email: "ops@acme.test",
        phone: "+1-555-1000",
        createdAt: serverTimestamp(),
      });
      const north = await getOrCreateByField("customers", "name", "NorthBuild Ltd", {
        name: "NorthBuild Ltd",
        email: "contact@northbuild.test",
        phone: "+1-555-2000",
        createdAt: serverTimestamp(),
      });

      // Assets
      const genG1 = await getOrCreateByField("assets", "name", "Generator G1", {
        name: "Generator G1",
        type: "Generator",
        siteId: west.id,
        trackerCode: "QR-GEN-1",
        status: "rented",
        fuelLevel: 60,
        runtimeHours: 0,
        idleHours: 0,
        createdAt: serverTimestamp(),
      });
      const excA = await getOrCreateByField("assets", "name", "Excavator A", {
        name: "Excavator A",
        type: "Excavator",
        siteId: central.id,
        trackerCode: "QR-EXC-A",
        status: "available",
        fuelLevel: 85,
        runtimeHours: 0,
        idleHours: 0,
        createdAt: serverTimestamp(),
      });
      const loadL2 = await getOrCreateByField("assets", "name", "Loader L2", {
        name: "Loader L2",
        type: "Loader",
        siteId: central.id,
        trackerCode: "QR-LOD-2",
        status: "maintenance",
        fuelLevel: 40,
        runtimeHours: 0,
        idleHours: 0,
        createdAt: serverTimestamp(),
      });

      // Rentals: ensure one active rental for Generator G1
      await runTransaction(db, async (trx) => {
        const activeSnap = await getDocs(
          query(
            collection(db, "rentals"),
            where("assetId", "==", genG1.id),
            where("status", "==", "active")
          )
        );
        if (activeSnap.empty) {
          const rentalRef = doc(collection(db, "rentals"));
          trx.set(rentalRef, {
            assetId: genG1.id,
            customerId: acme.id,
            siteId: west.id,
            status: "active",
            startAt: serverTimestamp(),
            dueAt: Timestamp.fromDate(new Date(Date.now() + 6 * 3600 * 1000)),
            pricePerHour: 25,
            createdAt: serverTimestamp(),
          });
        }
      });

      // Usage events for Generator G1 (against the active rental if found later)
      // Find active rental id
      const rSnap = await getDocs(
        query(
          collection(db, "rentals"),
          where("assetId", "==", genG1.id),
          where("status", "==", "active")
        )
      );
      const rentalId = rSnap.empty ? null : rSnap.docs[0].id;

      await addDoc(collection(db, "usage_events"), {
        assetId: genG1.id,
        rentalId,
        ts: serverTimestamp(),
        runtimeDeltaMinutes: 20,
        idleDeltaMinutes: 5,
        fuelDelta: -3.5,
        lat: 34.05,
        lng: -118.25,
        source: "sim",
      });

      await addDoc(collection(db, "usage_events"), {
        assetId: genG1.id,
        rentalId,
        ts: serverTimestamp(),
        runtimeDeltaMinutes: 10,
        idleDeltaMinutes: 0,
        fuelDelta: -1.2,
        lat: 34.05,
        lng: -118.25,
        source: "sim",
      });

      setStatus("done");
      setMessage("Seeded sites, customers, assets, rentals, and usage events.");
    } catch (e) {
      setStatus("error");
      setMessage(String(e?.message || e));
    }
  };

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="container mx-auto px-6 py-12 md:py-16">
        <div className="mx-auto max-w-lg rounded-xl border border-foreground/10 p-6">
          <h1 className="text-2xl font-bold">Seed sample data</h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Creates demo docs for sites, customers, assets, rentals, and usage events.</p>
          <div className="mt-6 flex items-center gap-3">
            <button
              onClick={handleSeed}
              disabled={status === "loading"}
              className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition disabled:opacity-50"
            >
              {status === "loading" ? "Seeding…" : "Seed data"}
            </button>
            {status === "done" && (
              <span className="text-sm text-green-600 dark:text-green-400">Done</span>
            )}
          </div>
          {message && (
            <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">{message}</p>
          )}
        </div>
      </section>
    </main>
  );
}



