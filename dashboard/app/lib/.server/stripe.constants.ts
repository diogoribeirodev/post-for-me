export const STRIPE_PUBLISHABLE_KEY = process.env?.STRIPE_PUBLISHABLE_KEY || "pk_test_placeholder";
export const STRIPE_API_PRODUCT_ID = process.env?.STRIPE_API_PRODUCT_ID || "prod_placeholder";
export const STRIPE_CREDS_ADDON_PRODUCT_ID =
  process.env?.STRIPE_CREDS_ADDON_PRODUCT_ID || "prod_addon_placeholder";

// Only validate in production - allow placeholders in development
if (process.env.NODE_ENV === "production") {
  if (!STRIPE_PUBLISHABLE_KEY || STRIPE_PUBLISHABLE_KEY.includes("placeholder")) {
    throw new Error("STRIPE_PUBLISHABLE_KEY is not defined for production");
  }

  if (!STRIPE_API_PRODUCT_ID || STRIPE_API_PRODUCT_ID.includes("placeholder")) {
    throw new Error("STRIPE_API_PRODUCT_ID is not defined for production");
  }
}
