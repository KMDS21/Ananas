import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 text-center max-content">
      <div className="text-8xl" aria-hidden="true">🍍</div>
      <h1 className="font-display text-4xl">404</h1>
      <p className="text-ink/70">That page went missing somewhere in the plantation.</p>
      <Button href="/">Back to home</Button>
    </div>
  )
}

