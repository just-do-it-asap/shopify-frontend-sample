import { createHmac, timingSafeEqual } from "node:crypto";

import {
  buildWebhookIdempotencyKey,
  runWebhookOnce
} from "@/lib/webhook-idempotency";

export const runtime = "nodejs";

type ProductUpdatePayload = {
  id: number;
  admin_graphql_api_id?: string;
  handle?: string;
  title?: string;
  updated_at?: string;
};

function getHeader(request: Request, name: string) {
  return request.headers.get(name);
}

function verifyShopifyHmac(rawBody: string, receivedHmac: string | null) {
  const secret = process.env.SHOPIFY_WEBHOOK_SECRET;

  if (!secret || !receivedHmac) {
    return false;
  }

  const digest = createHmac("sha256", secret)
    .update(rawBody, "utf8")
    .digest("base64");
  const digestBuffer = Buffer.from(digest, "base64");
  const receivedBuffer = Buffer.from(receivedHmac, "base64");

  if (digestBuffer.length !== receivedBuffer.length) {
    return false;
  }

  return timingSafeEqual(digestBuffer, receivedBuffer);
}

export async function POST(request: Request) {
  const rawBody = await request.text();
  const topic = getHeader(request, "x-shopify-topic");
  const shopDomain = getHeader(request, "x-shopify-shop-domain");
  const webhookId = getHeader(request, "x-shopify-webhook-id");
  const receivedHmac = getHeader(request, "x-shopify-hmac-sha256");

  if (!verifyShopifyHmac(rawBody, receivedHmac)) {
    return Response.json(
      { error: "Invalid Shopify webhook signature." },
      { status: 401 }
    );
  }

  let product: ProductUpdatePayload;

  try {
    product = JSON.parse(rawBody) as ProductUpdatePayload;
  } catch {
    return Response.json(
      { error: "Invalid Shopify webhook payload." },
      { status: 400 }
    );
  }

  const idempotencyKey = buildWebhookIdempotencyKey({
    webhookId,
    topic,
    shopDomain
  });

  const result = await runWebhookOnce(idempotencyKey, async () => {
    return {
      productId: product.admin_graphql_api_id ?? product.id,
      handle: product.handle ?? null,
      title: product.title ?? null,
      updatedAt: product.updated_at ?? null
    };
  });

  return Response.json({
    ok: true,
    topic,
    shopDomain,
    idempotencyKey,
    status: result.status
  });
}
