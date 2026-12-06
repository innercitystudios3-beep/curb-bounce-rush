/** Reserve a checkout tab during the tap, before asynchronous work loses user activation. */
export function needsCheckoutTab(browser: Pick<Window, "self" | "top" | "location">): boolean {
  return browser.self !== browser.top || browser.location.hostname.startsWith("id-preview--") ||
    browser.location.hostname === "localhost";
}

export function reserveCheckoutTab(): Window | null {
  const tab = window.open("about:blank", "_blank");
  if (tab) tab.opener = null;
  return tab;
}