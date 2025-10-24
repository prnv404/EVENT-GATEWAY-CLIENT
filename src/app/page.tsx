// app/page.tsx
import { DottedSurface } from '@/components/ui/dotted-surface';
import { FloatingHeader } from '@/components/ui/floating-header';
import { Footer } from '@/components/ui/footer-section';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Button } from '@/components/ui/Button';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs';
import WebhookPlayground from '@/components/playground/playground';

export default function HomePage() {
  return (
    <div className="relative w-full flex flex-col">
      <div className="px-4 pt-9">
        <FloatingHeader />
      </div>

      <section className="relative flex flex-col items-center justify-center min-h-[calc(100vh-5rem)] text-center">
        {/* <DottedSurface className="size-full" /> */}

        <div className="relative z-10">
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute -top-10 left-1/2 size-full -translate-x-1/2 rounded-full',
              'bg-[radial-gradient(ellipse_at_center,hsl(var(--foreground)/.1),transparent_50%)]',
              'blur-[30px]',
            )}
          />
          <h1 className="font-mono text-6xl font-bold mb-4 bg-gradient-to-br from-foreground to-foreground/50 bg-clip-text text-transparent">
            Hakuna
          </h1>
        </div>
      </section>

      <section>
        <div className="px-15 pt-9 h-[calc(100vh-5rem)]">
          <WebhookPlayground />
        </div>
      </section>

      <div className="mt-40">
        <Footer />
      </div>
    </div>
  );
}
