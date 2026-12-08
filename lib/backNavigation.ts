import { router, type Href } from "expo-router";

/** Pop the existing screen whenever possible; only replace a root/deep link
 * when no back history exists. The native stack owns the animation. */
export function backOrReplace(fallbackHref: Href = "/(tabs)") {
  if (router.canGoBack()) {
    router.back();
    return;
  }
  router.replace(fallbackHref);
}

/** For buttons explicitly returning to a named hub rather than to the
 * previous screen. Expo Router pops to an existing route, or replaces
 * the current screen if that target is not in the stack. */
export function returnTo(href: Href) {
  router.dismissTo(href);
}
