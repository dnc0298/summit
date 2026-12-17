function isModifiedClick(event) {
  return event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

export function beginSectionTransition(event, id) {
  if (isModifiedClick(event)) return;

  const target = document.getElementById(id);
  if (!target && window.location.pathname === "/") return;

  event.preventDefault();
  window.dispatchEvent(new CustomEvent("dc:page-transition", {
    detail: target ? { id } : { id, href: `/#${id}` },
  }));
}

export function beginRouteTransition(event, href, { returnSection } = {}) {
  if (isModifiedClick(event)) return;
  const destination = new URL(href, window.location.href);
  if (destination.origin !== window.location.origin) return;
  event.preventDefault();
  window.dispatchEvent(new CustomEvent("dc:page-transition", {
    detail: { href: `${destination.pathname}${destination.search}${destination.hash}`, returnSection },
  }));
}
