import { Container } from '@/components/layout/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
export default function NotFound() {
  return (
    <main className="bg-forest grid min-h-screen place-items-center text-white">
      <Container className="py-20 text-center">
        <p className="text-gold text-sm font-bold tracking-widest uppercase">
          404
        </p>
        <h1 className="display-title mt-4 text-6xl font-bold">
          Page not found
        </h1>
        <p className="mx-auto mt-5 max-w-md text-white/70">
          The page you requested may have moved or does not exist.
        </p>
        <ButtonLink className="mt-8" href="/">
          Return home
        </ButtonLink>
      </Container>
    </main>
  );
}
