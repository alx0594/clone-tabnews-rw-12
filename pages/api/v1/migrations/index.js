import { createRouter } from "next-connect";
import controller from "infra/controller.js";
import migrator from "model/migrator.js";

const router = createRouter();

router.get(getHandler);
router.post(postHandler);

export default router.handler(controller.errorHandlers);

async function getHandler(request, response) {
  const listPendingMigrate = await migrator.listPendingMigrations();
  return response.status(200).json(listPendingMigrate);
}

async function postHandler(request, response) {
  const pendingMigrated = await migrator.runPendingMigrated();
  if (pendingMigrated.length > 0) {
    return response.status(201).json(pendingMigrated);
  }

  return response.status(200).json(pendingMigrated);
}
