// app/page.tsx
import { DottedSurface } from '@/components/ui/dotted-surface';
import { FloatingHeader } from '@/components/ui/floating-header';
import { Footer } from '@/components/ui/footer-section';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Button } from '@/components/ui/Button';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs';
import WebhookPlayground from '@/components/playground/playground';
import { WebhookIntegrationDemo } from '@/components/features/webhook-integration-demo';
import Image from 'next/image';
import { CallToAction } from '@/components/ui/cta-3';
import {} from '@/components/ui/hero-195-1';

export default function HomePage() {
  return (
    <div className="relative w-full flex flex-col">
      {/* Header for landing page */}
      <header className="flex justify-end items-center p-4 gap-4 h-16">
        <SignedOut>
          <SignInButton />
          <Button asChild>
            <SignInButton mode="modal">Sign Up</SignInButton>
          </Button>
        </SignedOut>
        <SignedIn>
          <Button asChild variant="outline">
            <a href="/dashboard">Dashboard</a>
          </Button>
          <UserButton />
        </SignedIn>
      </header>

      <section>
        <div className="px-7 pt-9 h-[calc(100vh-5rem)]">
          <WebhookPlayground />
        </div>
      </section>

      <section>
        <div className="px-15 pt-9 h-[calc(100vh-5rem)]"></div>
      </section>

      <div className="mt-40">
        <Footer />
      </div>
    </div>
  );
}


