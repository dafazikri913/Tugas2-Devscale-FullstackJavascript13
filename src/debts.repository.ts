import { eq } from "drizzle-orm";
import { db } from "./db/client";
import { debts } from "./db/schema";
import type { DebtPayload } from "./debts.types";

export async function findAllDebts() {
  return db.select().from(debts);
}

export async function findDebtById(id: number) {
  const [debt] = await db.select().from(debts).where(eq(debts.id, id));
  return debt;
}

export async function createDebt(data: DebtPayload) {
  const [insertedDebt] = await db.insert(debts).values(data).returning();
  return insertedDebt;
}

export async function updateDebtById(id: number, data: DebtPayload) {
  const [updatedDebt] = await db
    .update(debts)
    .set(data)
    .where(eq(debts.id, id))
    .returning();
  return updatedDebt;
}

export async function deleteDebtById(id: number) {
  const [deletedDebt] = await db.delete(debts).where(eq(debts.id, id)).returning();
  return deletedDebt;
}
