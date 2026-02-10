import { eq } from 'drizzle-orm';
import { db } from '../client';
import { transactions, type NewTransaction, type Transaction } from '../schema';

export const getTransactionsByAccount = async (accountId: string): Promise<Transaction[]> => {
  return await db.select().from(transactions).where(eq(transactions.accountId, accountId));
};

export const createTransaction = async (transaction: NewTransaction) => {
  // Nota: El trigger se encargará de actualizar el saldo de la cuenta
  return await db.insert(transactions).values(transaction);
};

export const deleteTransaction = async (id: string) => {
  // Nota: El trigger se encargará de revertir el saldo de la cuenta
  return await db.delete(transactions).where(eq(transactions.id, id));
};
