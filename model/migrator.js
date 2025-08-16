import migrationRunner from "node-pg-migrate";
import { resolve } from "node:path";
import database from "infra/database.js";

const defaultOptionsMigrate = {
  migrationsTable: "pgmigrations",
  dir: resolve("infra", "migrations"),
  direction: "up",
  dryRun: true,
  log: () => {},
};

async function listPendingMigrations() {
  let dbClient;
  try {
    dbClient = await database.getNewClient();
    const listPendingMigrate = await migrationRunner({
      ...defaultOptionsMigrate,
      dbClient,
    });
    return listPendingMigrate;
  } finally {
    dbClient?.end();
  }
}

async function runPendingMigrated() {
  let dbClient;
  try {
    dbClient = await database.getNewClient();
    const pendingMigrated = await migrationRunner({
      ...defaultOptionsMigrate,
      dbClient,
      dryRun: false,
    });
    return pendingMigrated;
  } finally {
    dbClient?.end();
  }
}

const migrator = {
  listPendingMigrations,
  runPendingMigrated,
};

export default migrator;
