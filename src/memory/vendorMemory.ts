import { dbPromise } from "../db/database";

export async function getVendorMemory(vendor: string) {
  const db = await dbPromise;
  return db.all(
    "SELECT * FROM vendor_memory WHERE vendor = ?",
    vendor
  );
}

export async function saveVendorMemory(
  vendor: string,
  pattern: string,
  normalizedField: string
) {
  const db = await dbPromise;
  await db.run(
    `INSERT INTO vendor_memory 
     (vendor, pattern, normalizedField, confidence, usageCount)
     VALUES (?, ?, ?, ?, ?)`,
    vendor,
    pattern,
    normalizedField,
    0.6,
    1
  );
}
