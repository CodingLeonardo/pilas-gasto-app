import { useEffect, useState } from 'react';

export const useDatabase = () => {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // const initDb = async () => {
    //   try {
    //     // Ejecutamos migraciones manuales para asegurar triggers y esquema inicial
        
    //     // Tabla Accounts
    //     await db.run(sql`
    //       CREATE TABLE IF NOT EXISTS accounts (
    //         id TEXT PRIMARY KEY NOT NULL,
    //         name TEXT NOT NULL,
    //         type TEXT NOT NULL,
    //         currency TEXT NOT NULL,
    //         current_balance REAL NOT NULL DEFAULT 0
    //       );
    //     `);

    //     // Tabla Transactions
    //     await db.run(sql`
    //       CREATE TABLE IF NOT EXISTS transactions (
    //         id TEXT PRIMARY KEY NOT NULL,
    //         account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
    //         type TEXT NOT NULL,
    //         amount_ves REAL NOT NULL,
    //         amount_usd REAL NOT NULL,
    //         exchange_rate REAL NOT NULL,
    //         note TEXT,
    //         date TEXT NOT NULL
    //       );
    //     `);

    //     // Triggers para Bimonetarismo y Trazabilidad de Saldos
    //     // 1. Al insertar una transacción
    //     await db.run(sql`
    //       CREATE TRIGGER IF NOT EXISTS update_account_balance_after_insert
    //       AFTER INSERT ON transactions
    //       BEGIN
    //         UPDATE accounts
    //         SET current_balance = CASE
    //           WHEN accounts.currency = 'VES' THEN
    //             CASE 
    //               WHEN NEW.type = 'income' THEN current_balance + NEW.amount_ves
    //               ELSE current_balance - NEW.amount_ves
    //             END
    //           WHEN accounts.currency = 'USD' THEN
    //             CASE
    //               WHEN NEW.type = 'income' THEN current_balance + NEW.amount_usd
    //               ELSE current_balance - NEW.amount_usd
    //             END
    //           ELSE current_balance
    //         END
    //         WHERE id = NEW.account_id;
    //       END;
    //     `);

    //     // 2. Al eliminar una transacción
    //     await db.run(sql`
    //       CREATE TRIGGER IF NOT EXISTS update_account_balance_after_delete
    //       AFTER DELETE ON transactions
    //       BEGIN
    //         UPDATE accounts
    //         SET current_balance = CASE
    //           WHEN accounts.currency = 'VES' THEN
    //             CASE 
    //               WHEN OLD.type = 'income' THEN current_balance - OLD.amount_ves
    //               ELSE current_balance + OLD.amount_ves
    //             END
    //           WHEN accounts.currency = 'USD' THEN
    //             CASE
    //               WHEN OLD.type = 'income' THEN current_balance - OLD.amount_usd
    //               ELSE current_balance + OLD.amount_usd
    //             END
    //           ELSE current_balance
    //         END
    //         WHERE id = OLD.account_id;
    //       END;
    //     `);

    //     setIsReady(true);
    //   } catch (e) {
    //     console.error('Error inicializando la base de datos:', e);
    //     setError(e as Error);
    //   }
    // };

    // initDb();
    setIsReady(true);
  }, []);

  return { isReady, error };
};
