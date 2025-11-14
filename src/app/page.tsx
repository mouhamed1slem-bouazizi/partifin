import ResponsiveNav from "@/components/layout/ResponsiveNav"
import InteractiveContainer from "@/components/interaction/InteractiveContainer"

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold">Flight Tracker System</div>
            <div className="hidden md:block text-xs text-muted-foreground">Responsive • Accessible • Cross‑Platform</div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-2">
          <ResponsiveNav />
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
        <section aria-labelledby="intro">
          <h1 id="intro" className="text-xl font-semibold">Welcome</h1>
          <p className="mt-2 text-sm text-muted-foreground">Your cross‑platform Next.js app is ready.</p>
        </section>
        <section className="mt-8" aria-labelledby="map">
          <h2 id="map" className="sr-only">Interactive map demo</h2>
          <InteractiveContainer />
        </section>
      </main>
    </div>
  )
}
