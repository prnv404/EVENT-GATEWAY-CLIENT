export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-black">
      <main className="flex flex-col items-center justify-center gap-8 p-8 text-center max-w-2xl">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl">
            Welcome to <span className="text-blue-600 dark:text-blue-400">HakunaHook</span>
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
            A production-ready Next.js application with optimized configuration, security headers, and modern best practices.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <a
            href="/api"
            className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
          >
            Get Started
          </a>
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            Documentation
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
          <div className="p-6 rounded-lg bg-white dark:bg-zinc-800 shadow-sm">
            <h3 className="font-semibold text-lg mb-2 text-zinc-900 dark:text-zinc-50">Optimized</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Pre-configured with performance and SEO optimizations
            </p>
          </div>
          <div className="p-6 rounded-lg bg-white dark:bg-zinc-800 shadow-sm">
            <h3 className="font-semibold text-lg mb-2 text-zinc-900 dark:text-zinc-50">Secure</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Built-in security headers and best practices
            </p>
          </div>
          <div className="p-6 rounded-lg bg-white dark:bg-zinc-800 shadow-sm">
            <h3 className="font-semibold text-lg mb-2 text-zinc-900 dark:text-zinc-50">Modern</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Latest Next.js, React, and TypeScript
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
