import type { EmailOtpType } from '@supabase/supabase-js';
import { NextResponse, type NextRequest } from 'next/server';
import { getSafeInternalPath } from '@/lib/security/safe-redirect';
import { createClient } from '@/lib/supabase/server';

const allowedTypes = new Set<EmailOtpType>(['signup', 'recovery']);
export async function GET(request: NextRequest) {
  const tokenHash = request.nextUrl.searchParams.get('token_hash');
  const requestedType = request.nextUrl.searchParams.get(
    'type',
  ) as EmailOtpType | null;
  const destination = getSafeInternalPath(
    request.nextUrl.searchParams.get('next'),
  );
  if (tokenHash && requestedType && allowedTypes.has(requestedType)) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({
      type: requestedType,
      token_hash: tokenHash,
    });
    if (!error) {
      const target =
        requestedType === 'recovery' ? '/reset-password' : destination;
      return NextResponse.redirect(new URL(target, request.url), {
        headers: { 'Cache-Control': 'private, no-store' },
      });
    }
  }
  return NextResponse.redirect(
    new URL('/verify-email?error=invalid-link', request.url),
    { headers: { 'Cache-Control': 'private, no-store' } },
  );
}
