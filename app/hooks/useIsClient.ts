import { useSyncExternalStore } from "react";

const subscribe = () => () => undefined;

/**
 * Returns false during SSR and hydration, then true on the client.
 * Use it for components that behave differently on server and client,
 * to avoid hydration mismatches.
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
