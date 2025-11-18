// app/page.tsx
import { Button } from '@/components/ui/Button';
import { SignedIn, SignedOut, SignInButton } from '@clerk/nextjs';
import WebhookPlayground from '@/components/playground/playground';
import { Zap, Shield, BarChart3, Code2, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="relative w-full flex flex-col min-h-screen">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto max-w-7xl flex h-16 items-center justify-between px-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">ASYNC GATEWAY</span>
          </div>
          
          {/* Center Navigation */}
          <SignedOut>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium absolute left-1/2 -translate-x-1/2">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#playground" className="text-muted-foreground hover:text-foreground transition-colors">Playground</a>
              <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
              <a href="#docs" className="text-muted-foreground hover:text-foreground transition-colors">Docs</a>
            </nav>
          </SignedOut>
          
          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <SignedOut>
              <Button asChild variant="ghost" size="sm" className='cursor-pointer' >
                <SignInButton mode="modal"  forceRedirectUrl="/dashboard">Sign In</SignInButton>
              </Button>
              <Button asChild size="sm" className="bg-primary hover:bg-primary/90 cursor-pointer">
                <SignInButton mode="modal" forceRedirectUrl="/dashboard">Get Started</SignInButton>
              </Button>
            </SignedOut>
            <SignedIn>
              <Button asChild variant="default" size="sm">
                <Link href="/dashboard">Go to Dashboard</Link>
              </Button>
            </SignedIn>
          </div>
        </div>
      </nav>

      {/* For Logged In Users - Show Playground First */}
      <SignedIn>
        {/* Webhook Playground Section */}
        <section id="playground" className="py-12 md:py-16">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Webhook Playground</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Test webhooks instantly with our interactive playground.
              </p>
            </div>
            
            <div className="max-w-7xl mx-auto">
              <WebhookPlayground />
            </div>
          </div>
        </section>
      </SignedIn>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        
        <div className="container mx-auto max-w-7xl relative px-4 py-24 md:py-32 lg:py-40">
          <div className="mx-auto max-w-4xl text-center space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span className="text-primary font-medium">Webhook infrastructure made simple</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                Receive, Process & Monitor
                <span className="block text-primary mt-2">Webhooks at Scale</span>
              </h1>

              {/* Subheadline */}
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                The developer-first webhook infrastructure. Route, transform, and monitor webhooks 
                with powerful tools that just work.
              </p>

              {/* CTA Buttons - Only for signed out users */}
              <SignedOut>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 cursor-pointer" asChild>
                    <SignInButton mode="modal" forceRedirectUrl="/dashboard">
                      <span className="flex items-center gap-2">
                        Start for Free
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </SignInButton>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <a href="#playground">Try the Playground</a>
                  </Button>
                </div>

                {/* Trust Indicators */}
                <div className="flex items-center justify-center gap-8 pt-8 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>No credit card required</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>Free tier included</span>
                  </div>
                </div>
              </SignedOut>
            </div>
          </div>
        </section>

      {/* Webhook Playground Section (For Signed Out Users - Shows after Hero) */}
      <SignedOut>
        <section id="playground" className="py-12 md:py-16">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Try it yourself</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Test webhooks instantly with our interactive playground. No signup required.
              </p>
            </div>
            
            <div className="max-w-7xl mx-auto">
              <WebhookPlayground />
            </div>
          </div>
        </section>
      </SignedOut>

      {/* Features Section */}
      <section id="features" className="py-24 md:py-32">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">Everything you need for webhooks</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Built for developers who need reliable webhook infrastructure without the complexity.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="group relative rounded-xl border border-border bg-card p-6 hover:border-primary/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Instant Webhook URLs</h3>
                <p className="text-muted-foreground">
                  Get a unique webhook URL instantly. Start receiving events in seconds with zero configuration.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="group relative rounded-xl border border-border bg-card p-6 hover:border-primary/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Code2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Transform & Route</h3>
                <p className="text-muted-foreground">
                  Apply custom rules to transform payloads and route webhooks to multiple destinations.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="group relative rounded-xl border border-border bg-card p-6 hover:border-primary/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Secure by Default</h3>
                <p className="text-muted-foreground">
                  Verify webhook signatures, manage authentication, and keep your endpoints secure.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="group relative rounded-xl border border-border bg-card p-6 hover:border-primary/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Real-time Monitoring</h3>
                <p className="text-muted-foreground">
                  Track every webhook with detailed logs, analytics, and real-time event inspection.
                </p>
              </div>

              {/* Feature 5 */}
              <div className="group relative rounded-xl border border-border bg-card p-6 hover:border-primary/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Retry & Recovery</h3>
                <p className="text-muted-foreground">
                  Automatic retries with exponential backoff. Never miss a webhook event.
                </p>
              </div>

              {/* Feature 6 */}
              <div className="group relative rounded-xl border border-border bg-card p-6 hover:border-primary/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Developer Experience</h3>
                <p className="text-muted-foreground">
                  Beautiful UI, comprehensive API, and SDKs. Built by developers, for developers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 md:py-32 bg-muted/30">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">Simple, transparent pricing</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choose the plan that fits your needs. Start free, upgrade as you grow.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Free Tier */}
              <div className="relative rounded-2xl border border-border bg-card p-8 flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">Free</h3>
                  <p className="text-sm text-muted-foreground mb-4">For developers</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold">$0</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </div>
                
                <ul className="space-y-4 mb-8 flex-1">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">1,000 requests/month</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">5 connections</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">7-day log retention</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Email support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Community access</span>
                  </li>
                </ul>
                
                <Button className="w-full" variant="outline" size="lg" asChild>
                  <SignInButton mode="modal" forceRedirectUrl="/dashboard">
                    Get Started
                  </SignInButton>
                </Button>
              </div>

              {/* Pro Tier */}
              <div className="relative rounded-2xl border-2 border-primary bg-card p-8 flex flex-col shadow-xl scale-105 hover:scale-110 hover:shadow-2xl transition-all duration-300">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
                
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">Pro</h3>
                  <p className="text-sm text-muted-foreground mb-4">For teams</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold">$49</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </div>
                
                <ul className="space-y-4 mb-8 flex-1">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">100,000 requests/month</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Unlimited connections</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">30-day log retention</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Priority support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Advanced transformations</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Custom retry policies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Team collaboration</span>
                  </li>
                </ul>
                
                <Button className="w-full bg-primary hover:bg-primary/90" size="lg" asChild>
                  <SignInButton mode="modal" forceRedirectUrl="/dashboard">
                    Start Pro Trial
                  </SignInButton>
                </Button>
              </div>

              {/* Enterprise Tier */}
              <div className="relative rounded-2xl border border-border bg-card p-8 flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">Custom</h3>
                  <p className="text-sm text-muted-foreground mb-4">For enterprise</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold">Custom</span>
                  </div>
                </div>
                
                <ul className="space-y-4 mb-8 flex-1">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Unlimited requests</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Unlimited connections</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Custom log retention</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Dedicated support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">SLA guarantees</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">On-premise deployment</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Custom integrations</span>
                  </li>
                </ul>
                
                <Button className="w-full" variant="outline" size="lg" asChild>
                  <a href="#docs">Contact Sales</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

      {/* CTA Section (Only for signed out users) */}
      <SignedOut>
        <section className="py-24 md:py-32">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-12 md:p-16 text-center">
              <div className="relative z-10 space-y-6">
                <h2 className="text-3xl md:text-5xl font-bold">
                  Ready to get started?
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Join developers who trust ASYNC GATEWAY for their webhook infrastructure.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 cursor-pointer" asChild>
                    <SignInButton mode="modal" forceRedirectUrl="/dashboard">
                      <span className="flex items-center gap-2">
                        Start Building Now
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </SignInButton>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </SignedOut>

      {/* Footer */}
      <footer id="docs" className="border-t border-border/40 py-12 mt-auto">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Zap className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="text-lg font-bold">ASYNC GATEWAY</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Webhook infrastructure that just works.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground transition-colors hover:underline">Features</a></li>
                <li><a href="#playground" className="hover:text-foreground transition-colors hover:underline">Playground</a></li>
                <li><a href="#pricing" className="hover:text-foreground transition-colors hover:underline">Pricing</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Developers</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#docs" className="hover:text-foreground transition-colors hover:underline">Documentation</a></li>
                <li><a href="#docs" className="hover:text-foreground transition-colors hover:underline">API Reference</a></li>
                <li><a href="#docs" className="hover:text-foreground transition-colors hover:underline">Guides</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors hover:underline">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors hover:underline">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors hover:underline">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} ASYNC GATEWAY. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}


