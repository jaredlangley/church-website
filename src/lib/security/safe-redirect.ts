const DEFAULT_AUTHENTICATED_PATH = '/account/profile';

export function getSafeInternalPath(value: string | null | undefined): string {
  if (!value || !value.startsWith('/') || value.startsWith('//'))
    return DEFAULT_AUTHENTICATED_PATH;
  try {
    const parsed = new URL(value, 'https://internal.invalid');
    if (
      parsed.origin !== 'https://internal.invalid' ||
      parsed.pathname.startsWith('/company')
    )
      return DEFAULT_AUTHENTICATED_PATH;
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return DEFAULT_AUTHENTICATED_PATH;
  }
}
