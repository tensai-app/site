// Custom events for the Umami tracker loaded in BaseLayout. The tracker is missing when blocked, with Do Not Track or
// before it has loaded: the event is then dropped, never queued.
declare global {
  interface Window {
    umami?: { track(name: string, data?: Record<string, string>): unknown };
  }
}

export function track(name: string, data: Record<string, string>): void {
  window.umami?.track(name, data);
}
