// Element Plus writes trigger ARIA attributes on real elements. Supply only
// Popper geometry when Core owns the host's descriptions and interactions.
export function virtualReference(host?: HTMLElement) {
  if (host)
    return {
      getBoundingClientRect: () => host.getBoundingClientRect(),
      contextElement: host,
    }
}
