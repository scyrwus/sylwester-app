export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white dark:bg-zinc-950 p-8">
      <div className="max-w-2xl w-full text-center space-y-6">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Sylwester Corporation
        </h1>
        <p className="text-lg text-zinc-500 dark:text-zinc-400">
          Product coming soon.
        </p>
        <div className="inline-flex items-center gap-2 text-sm text-zinc-400">
          <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          Staging environment is live
        </div>
      </div>
    </main>
  );
}
