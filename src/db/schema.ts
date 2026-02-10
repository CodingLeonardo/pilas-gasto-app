import { real, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const accounts = sqliteTable('accounts', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  type: text('type').notNull(), // e.g., 'cash', 'bank'
  currency: text('currency').notNull(), // 'VES' or 'USD'
  currentBalance: real('current_balance').notNull().default(0),
});

export const transactions = sqliteTable('transactions', {
  id: text('id').primaryKey(),
  accountId: text('account_id')
    .notNull()
    .references(() => accounts.id, { onDelete: 'cascade' }),
  type: text('type').notNull(), // 'income' or 'expense'
  amountVes: real('amount_ves').notNull(),
  amountUsd: real('amount_usd').notNull(),
  exchangeRate: real('exchange_rate').notNull(),
  note: text('note'),
  date: text('date').notNull(), // ISO string or similar
});

export type Account = typeof accounts.$inferSelect;
export type NewAccount = typeof accounts.$inferInsert;
export type Transaction = typeof transactions.$inferSelect;
export type NewTransaction = typeof transactions.$inferInsert;
