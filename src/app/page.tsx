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
import {  } from '@/components/ui/hero-195-1';


export default function HomePage() {
  return (
    <div className="relative w-full flex flex-col">
      {/* <DottedSurface /> */}
      <div className="px-4 pt-9">
        <FloatingHeader />
      </div>

            <section>
        <div className="px-15 pt-9 h-[calc(100vh-5rem)]">
          <WebhookPlayground />
        </div>
      </section>
      <section className="relative flex items-center justify-between min-h-[calc(100vh-5rem)] px-12">
        {/* <DottedSurface className="absolute inset-0" /> */}

        {/* Left side content */}
        <div className="relative z-30 flex-1 md:translate-x-1 -translate-y-15">
          <div className="relative z-10 flex-1 flex flex-col items-center">
            <div className="relative z-10 md:translate-x-10 -translate-y-0">
              <Image
                src="/hakuna (2).svg"
                alt="Webhook illustration"
                width={200}
                height={200}
                className="object-contain"
              />
              <p className="text-lg ml-1 text-muted-foreground">A reliable webhook event management platform</p>

              {/* CTA Component */}
              <div className="mt-5">
                <CallToAction />
              </div>
            </div>
          </div>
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
          
        </div>
      </section>

      <div className="mt-40">
        <Footer />
      </div>
    </div>
  );
}
