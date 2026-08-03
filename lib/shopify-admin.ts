type ShopifyAdminResponse<TData> = {
  data?: TData;
  errors?: Array<{
    message: string;
    extensions?: Record<string, unknown>;
  }>;
};

type ShopifyAdminUserError = {
  field?: string[];
  message: string;
};

type ShopifyAdminOptions<TVariables> = {
  query: string;
  variables?: TVariables;
  shopDomain?: string;
};

const SHOPIFY_API_VERSION = process.env.SHOPIFY_API_VERSION ?? "2026-04";
const SHOPIFY_STORE_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN;
const SHOPIFY_ADMIN_ACCESS_TOKEN = process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;

function normalizeStoreDomain(value?: string) {
  return value?.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function getAdminEndpoint(shopDomain = SHOPIFY_STORE_DOMAIN) {
  const domain = normalizeStoreDomain(shopDomain);

  if (!domain || !SHOPIFY_ADMIN_ACCESS_TOKEN) {
    return null;
  }

  return `https://${domain}/admin/api/${SHOPIFY_API_VERSION}/graphql.json`;
}

export class ShopifyAdminError extends Error {
  constructor(
    message: string,
    readonly userErrors: ShopifyAdminUserError[] = []
  ) {
    super(message);
    this.name = "ShopifyAdminError";
  }
}

export async function shopifyAdminGraphQL<
  TData,
  TVariables = Record<string, unknown>
>({
  query,
  variables,
  shopDomain
}: ShopifyAdminOptions<TVariables>): Promise<TData> {
  const endpoint = getAdminEndpoint(shopDomain);

  if (!endpoint || !SHOPIFY_ADMIN_ACCESS_TOKEN) {
    throw new ShopifyAdminError(
      "Shopify Admin API credentials are not configured."
    );
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Access-Token": SHOPIFY_ADMIN_ACCESS_TOKEN
    },
    body: JSON.stringify({ query, variables }),
    cache: "no-store"
  });

  if (!response.ok) {
    throw new ShopifyAdminError(
      `Shopify Admin API request failed with ${response.status} ${response.statusText}.`
    );
  }

  const payload = (await response.json()) as ShopifyAdminResponse<TData>;

  if (payload.errors?.length) {
    throw new ShopifyAdminError(
      payload.errors.map((error) => error.message).join(" | ")
    );
  }

  if (!payload.data) {
    throw new ShopifyAdminError(
      "Shopify Admin API returned an empty response payload."
    );
  }

  return payload.data;
}

export function assertNoShopifyUserErrors(
  userErrors: ShopifyAdminUserError[] = []
) {
  if (userErrors.length > 0) {
    throw new ShopifyAdminError(
      userErrors.map((error) => error.message).join(" | "),
      userErrors
    );
  }
}
