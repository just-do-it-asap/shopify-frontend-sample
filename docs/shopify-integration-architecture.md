# Shopify Integration Architecture Notes

This repository is primarily a storefront sample, but the same project shape can be extended into a Shopify custom app or middleware integration. These notes describe the backend patterns I would use for production Shopify work with React, Node.js, Admin API, webhooks, and third-party systems.

## Goals

- Keep Shopify API access isolated from UI components.
- Verify every webhook with HMAC before parsing or processing payloads.
- Make webhook processing idempotent so repeated deliveries do not duplicate side effects.
- Keep integration failures observable and retryable.
- Document operational tradeoffs so future maintainers can safely change the app.

## High-Level Flow

```text
Shopify Admin / Storefront
        |
        | Admin API / Storefront API / Webhooks
        v
Next.js application
        |
        | app/api/shopify/webhooks/*
        v
Webhook verification and idempotency layer
        |
        | enqueue domain work
        v
Worker or server action
        |
        | REST / GraphQL / database
        v
Third-party systems and PostgreSQL
```

## Admin API Layer

`lib/shopify-admin.ts` contains a minimal Admin API GraphQL client shape. It normalizes the store domain, reads credentials from environment variables, sends GraphQL requests to Shopify Admin API, and surfaces GraphQL user errors explicitly.

In a production app, this layer would be extended with:

- OAuth installation and token storage per shop.
- Shop-level access-token lookup instead of a single environment token.
- API throttling awareness.
- Typed operations for products, orders, customers, metafields, and app-owned metadata.
- Structured logging around request IDs and shop domains.

## Webhook Handling

`app/api/shopify/webhooks/products-update/route.ts` demonstrates the expected shape of a webhook endpoint:

1. Read the raw request body.
2. Verify `x-shopify-hmac-sha256` using `SHOPIFY_WEBHOOK_SECRET`.
3. Extract Shopify headers such as topic, shop domain, and webhook ID.
4. Run the handler through an idempotency guard.
5. Parse and process the payload only after verification succeeds.

The sample handler returns a successful response after validation and parsing. In production, this endpoint should enqueue work quickly and return within Shopify's webhook timeout window.

## Idempotency

`lib/webhook-idempotency.ts` uses an in-memory store to demonstrate the interface. This is intentionally simple for a demo repository.

For production Shopify integrations, the same interface should be backed by PostgreSQL or Redis:

- `webhook_id` or a derived idempotency key should have a unique constraint.
- Completed events should be retained long enough to cover Shopify retries.
- Failed events should be tracked separately from completed events.
- Retries should be safe to run without creating duplicate downstream changes.

## Retry Strategy

Webhook routes should avoid doing slow third-party work inline. A production-ready flow would:

- Persist the verified event.
- Enqueue a job with topic, shop, payload reference, and attempt count.
- Use exponential backoff for transient failures.
- Treat validation errors as permanent failures.
- Keep enough logs to distinguish Shopify payload issues, middleware errors, and third-party API failures.

## Security Notes

- Never commit Admin API tokens or webhook secrets.
- Always verify HMAC before parsing the webhook payload.
- Use per-shop tokens for installed custom apps.
- Validate topic and shop domain before running topic-specific business logic.
- Keep customer data out of logs unless there is a specific operational need.

## Relevance to Shopify Custom App Work

This sample demonstrates the reviewable building blocks behind Shopify custom app and integration work:

- React / Next.js storefront UI.
- Storefront API GraphQL data access.
- Admin API client structure.
- HMAC-verified webhook endpoint.
- Idempotency boundary for retry-safe integrations.
- Documentation of operational tradeoffs.
