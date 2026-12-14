// The internal-access flag also unlocks locally assembled release APKs.
// Store profiles explicitly disable it in eas.json and app.config.js.
const IS_DEVELOPMENT =
  typeof __DEV__ === "boolean"
    ? __DEV__
    : process.env.NODE_ENV !== "production";

export function isDeveloperPremiumUnlockEnabled(
  isDevelopment: boolean,
  devUnlockValue: string | undefined,
  internalAccessValue: string | undefined,
) {
  return (
    (isDevelopment && devUnlockValue === "1") || internalAccessValue === "1"
  );
}

export const IS_REVENUECAT_TEST_STORE =
  process.env.EXPO_PUBLIC_REVENUECAT_STORE === "test";

// Deployment attestation, not a server-side policy change. Set only after
// auditing legacy anonymous purchases and the project's actual restore policy.
export const ACCOUNT_PURCHASE_POLICY_VERIFIED = IS_REVENUECAT_TEST_STORE ||
  process.env.EXPO_PUBLIC_REVENUECAT_ACCOUNT_POLICY === "keep-original-verified";

export const DEV_UNLOCK_ALL =
  !IS_REVENUECAT_TEST_STORE && isDeveloperPremiumUnlockEnabled(
    IS_DEVELOPMENT,
    process.env.EXPO_PUBLIC_DEV_UNLOCK_ALL,
    process.env.EXPO_PUBLIC_INTERNAL_PREMIUM_ACCESS,
  );

export const ENABLE_NATIVE_IAP =
  process.env.EXPO_PUBLIC_ENABLE_NATIVE_IAP === "1" ||
  (!IS_DEVELOPMENT && process.env.EXPO_PUBLIC_ENABLE_NATIVE_IAP !== "0");

export const PREMIUM_ENTITLEMENT_ID = "premium_all_access";

export type SubscriptionOfferId = "monthly" | "yearly";

export type PremiumSubscriptionOffer = {
  id: SubscriptionOfferId;
  productId: string;
  title: string;
  cta: string;
  fallbackPrice: string;
  caption: string;
};

export const PREMIUM_SUBSCRIPTION_OFFERS = [
  {
    id: "monthly",
    productId: IS_REVENUECAT_TEST_STORE ? "monthly" :
      process.env.EXPO_PUBLIC_REVENUECAT_MONTHLY_PRODUCT_ID || "kapp_premium_monthly",
    title: "Premium mensuel",
    cta: "Choisir l’abonnement mensuel",
    fallbackPrice: "8,99 € / mois",
    caption: IS_REVENUECAT_TEST_STORE ? "Formule de test RevenueCat, sans paiement réel." :
      "Abonnement mensuel, résiliable depuis l’App Store ou Google Play.",
  },
  {
    id: "yearly",
    productId: IS_REVENUECAT_TEST_STORE ? "yearly" :
      process.env.EXPO_PUBLIC_REVENUECAT_YEARLY_PRODUCT_ID || "kapp_premium_yearly",
    title: "Premium annuel",
    cta: "Choisir l’abonnement annuel",
    fallbackPrice: "69,99 € / an",
    caption: IS_REVENUECAT_TEST_STORE ? "Formule de test RevenueCat, sans paiement réel." :
      "Abonnement annuel, résiliable depuis l’App Store ou Google Play.",
  },
] as const satisfies readonly PremiumSubscriptionOffer[];

export const SUBSCRIPTION_PRODUCT_IDS = PREMIUM_SUBSCRIPTION_OFFERS.reduce(
  (productIds, offer) => ({
    ...productIds,
    [offer.id]: offer.productId,
  }),
  {} as Record<SubscriptionOfferId, string>
);

export const PREMIUM_PRODUCT_IDS = PREMIUM_SUBSCRIPTION_OFFERS.map(
  (offer) => offer.productId
);

export const PREMIUM_PRICE_FALLBACKS = PREMIUM_SUBSCRIPTION_OFFERS.reduce(
  (fallbacks, offer) => ({
    ...fallbacks,
    [offer.id]: offer.fallbackPrice,
  }),
  {} as Record<SubscriptionOfferId, string>
);

export const STORE_PACKAGE_NAME_ANDROID = "com.arben60.kapp";

export const PAYWALL_COPY = {
  title: "K-App Premium",
  subtitle:
    "Débloque les parcours et missions Premium disponibles.",
  cta: "S’abonner",
  restore: "Restaurer mes achats",
  manage: "Gérer ou résilier mon abonnement",
};

export const PREMIUM_ROUTE_PATHS = new Set([
  "/voc/kdrama",
  "/voc/romance",
  "/voc/nuit",
  "/voc/sante",
  "/voc/work",
  "/comptage/heures",
  "/comptage/prix",
  "/comptage/phone",
  "/comptage/dates",
  "/comptage/age",
  "/comptage/ordinals",
  "/classificateur/animals",
  "/classificateur/paper",
  "/classificateur/drinks",
  "/classificateur/machines",
]);

export function isPremiumRoutePath(pathname: string) {
  return PREMIUM_ROUTE_PATHS.has(pathname);
}
