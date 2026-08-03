type IdempotencyState = "processing" | "completed";

type IdempotencyRecord = {
  state: IdempotencyState;
  updatedAt: number;
};

type IdempotentHandlerResult<TValue> = {
  status: "processed" | "duplicate";
  value?: TValue;
};

const demoWebhookStore = new Map<string, IdempotencyRecord>();

export function buildWebhookIdempotencyKey({
  webhookId,
  topic,
  shopDomain
}: {
  webhookId: string | null;
  topic: string | null;
  shopDomain: string | null;
}) {
  if (webhookId) {
    return `shopify:webhook:${webhookId}`;
  }

  return `shopify:webhook:${shopDomain ?? "unknown-shop"}:${topic ?? "unknown-topic"}`;
}

export async function runWebhookOnce<TValue>(
  key: string,
  handler: () => Promise<TValue>
): Promise<IdempotentHandlerResult<TValue>> {
  const existing = demoWebhookStore.get(key);

  if (existing?.state === "completed" || existing?.state === "processing") {
    return {
      status: "duplicate"
    };
  }

  demoWebhookStore.set(key, {
    state: "processing",
    updatedAt: Date.now()
  });

  try {
    const value = await handler();

    demoWebhookStore.set(key, {
      state: "completed",
      updatedAt: Date.now()
    });

    return {
      status: "processed",
      value
    };
  } catch (error) {
    demoWebhookStore.delete(key);
    throw error;
  }
}
