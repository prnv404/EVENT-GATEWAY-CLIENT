'use client';

import React from 'react';
import { Grid2x2PlusIcon, MenuIcon } from 'lucide-react';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Button, buttonVariants } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
// import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs';

export function FloatingHeader() {
  const [open, setOpen] = React.useState(false);

  const links = [
    { label: 'Features', href: '#features' },
    { label: 'Playground', href: '#playground' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Docs', href: '#docs' },
    { label: 'About', href: '#about' },
  ];

  return (
    <header
      className={cn(
        'sticky top-5 z-40 mx-auto w-full max-w-2xl rounded-lg border shadow',
        'bg-background/95 supports-[backdrop-filter]:bg-background/80 backdrop-blur-lg',
      )}
    >
      <nav className="mx-auto flex items-center justify-between p-1.5">
        {/* Logo */}
        <a
          href="/"
          className="hover:bg-accent flex cursor-pointer items-center gap-0 rounded-md px-15 py-1 duration-100"
        >
          <Grid2x2PlusIcon className="size-5" />
          <p className="font-mono text-base font-bold">Hakuna</p>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap--5 lg:flex ">
          {links.map((link, index) => (
            <a key={index} className={buttonVariants({ variant: 'ghost', size: 'lg' })} href={link.href}>
              {link.label}
            </a>
          ))}

          
        </div>

        {/* Mobile menu */}
        <div className="flex items-center gap-1 lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <Button size="icon" variant="outline" onClick={() => setOpen(!open)}>
              <MenuIcon className="size-4" />
            </Button>
            <SheetContent
              className="bg-background/95 supports-[backdrop-filter]:bg-background/80 gap-0 backdrop-blur-lg"
              showClose={false}
              side="left"
            >
              <div className="grid gap-y-2 overflow-y-auto px-4 pt-12 pb-5">
                {links.map((link, index) => (
                  <a
                    key={index}
                    className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                    href={link.href}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}

                
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
