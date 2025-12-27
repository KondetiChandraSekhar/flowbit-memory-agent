import { dbPromise } from "../db/database";

export async function getCorrections(issue: string) {
  const db = await dbPromise;
  return db.all(
    "SELECT * FROM correction_memory WHERE issue = ?",
    issue
  );
}

export async function saveCorrection(
  issue: string,
  correction: string
) {
  const db = await dbPromise;
  await db.run(
    `INSERT INTO correction_memory 
     (issue, correction, confidence, count)
     VALUES (?, ?, ?, ?)`,
    issue,
    correction,
    0.6,
    1
  );
}
