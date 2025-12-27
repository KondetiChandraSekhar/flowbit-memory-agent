import { dbPromise } from "../db/database";

export async function saveResolution(
  invoiceId: string,
  decision: string,
  impact: number
) {
  const db = await dbPromise;
  await db.run(
    `INSERT INTO resolution_memory 
     (invoiceId, decision, impact)
     VALUES (?, ?, ?)`,
    invoiceId,
    decision,
    impact
  );
}
