import { ArrowRightIcon, PlusIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function CallToAction() {
  return (
    <div className="relative mx-auto flex w-full max-w-3xl flex-col justify-between gap-y-6 border-y px-4 py-8 bg-[radial-gradient(35%_80%_at_25%_0%,--theme(--color-foreground/.08),transparent)]">
      {/* Decorative Plus Icons */}
      <PlusIcon className="absolute top-[-12.5px] left-[-11.5px] z-0 size-6" strokeWidth={1} />
      <PlusIcon className="absolute top-[-12.5px] right-[-11.5px] z-0 size-6" strokeWidth={1} />
      <PlusIcon className="absolute bottom-[-12.5px] left-[-11.5px] z-0 size-6" strokeWidth={1} />
      <PlusIcon className="absolute right-[-11.5px] bottom-[-12.5px] z-0 size-6" strokeWidth={1} />

      {/* Decorative borders */}
      <div className="absolute left-0 top-0 h-full w-px border-l pointer-events-none z-0 -inset-y-6" />
      <div className="absolute right-0 top-0 h-full w-px border-r pointer-events-none z-0 -inset-y-6" />
      <div className="absolute top-0 left-1/2 h-full border-l border-dashed -z-10 pointer-events-none" />

      {/* Heading & description */}
      <div className="space-y-1 relative z-10">
        <h2 className="text-center font-bold text-2xl">Build reliable webhook events, effortlessly </h2>
        <p className="text-center text-muted-foreground">Start your free trial today. No credit card required.</p>
      </div>

      {/* Buttons */}
      <div className="relative z-20 flex items-center justify-center gap-2">
        <Button variant="outline">Contact Sales</Button>
        <Button>
          Get Started <ArrowRightIcon className="size-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
