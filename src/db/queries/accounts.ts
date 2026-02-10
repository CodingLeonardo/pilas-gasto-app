import { eq } from 'drizzle-orm';
import { db } from '../client';
import { accounts, type Account, type NewAccount } from '../schema';

export const getAccounts = async (): Promise<Account[]> => {
  return await db.select().from(accounts);
};

export const getAccountById = async (id: string): Promise<Account | undefined> => {
  const result = await db.select().from(accounts).where(eq(accounts.id, id));
  return result[0];
};

export const createAccount = async (account: NewAccount) => {
  return await db.insert(accounts).values(account);
};
