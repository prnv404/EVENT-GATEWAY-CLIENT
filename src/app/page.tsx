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

export default function HomePage() {
  return (
    <div className="relative w-full flex flex-col">
      {/* <DottedSurface /> */}
      <div className="px-4 pt-9">
        <FloatingHeader />
      </div>
      <section className="relative flex items-center justify-between min-h-[calc(100vh-5rem)] px-12">
        <DottedSurface className="absolute inset-0" />

        {/* Left side content */}
        <div className="relative z-10 flex-1 md:translate-x-35 -translate-y-40">
          <h1 className="font-mono text-6xl font-bold mb-4 bg-gradient-to-br from-foreground to-foreground/50 bg-clip-text text-transparent">
            Hakuna
          </h1>
          <p className="text-lg text-muted-foreground max-w-md">A reliable webhook event delivery platform</p>
        </div>

        {/* Right side image */}
        <div className="relative z-10 flex-1 flex justify-center">
          <Image
            src="/a-sleek--futuristic-vector-illustration-for-a-land.svg" // or .png
            alt="Webhook illustration"
            width={800}
            height={600}
            className="object-contain"
          />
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
