/**
 * Returns new-tab attributes when an href points to an external HTTP(S) URL.
 */
export function externalLinkProps(href) {
  if (typeof href === 'string' && /^https?:\/\//i.test(href)) {
    return { target: '_blank', rel: 'noopener noreferrer' };
  }
  return {};
}
