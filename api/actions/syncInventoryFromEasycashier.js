import { randomUUID } from "node:crypto";
import { EASYCASHIER_QUEUE } from "../lib/easycashierQueue.js";

/**
 * Queue the inventory sync and return immediately.
 * All EasyCashier and Shopify requests run inside the queued worker action.
 * @type {ActionRun}
 */
export const run = async ({ api }) => {
  const backgroundActionId = `easycashier-inventory-sync-${randomUUID()}`;
  const job = await api.enqueue(
    api.processEasyCashierInventorySync,
    {},
    {
      id: backgroundActionId,
      queue: EASYCASHIER_QUEUE,
      priority: "HIGH",
      retries: {
        retryCount: 2,
      },
    }
  );
  return {
    queued: true,
    jobId: job?.id ?? null,
  };
};

export const options = {
  triggers: {
    api: true,
    scheduler: [{ cron: "*/5 * * * *" }],
  },
};
