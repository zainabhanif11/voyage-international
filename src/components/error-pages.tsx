import {
  Link,
  useRouter,
  type ErrorComponentProps,
} from '@tanstack/react-router'

export function NotFoundPage() {
  return (
    <div className="container message-page">
      <h1>Page not found</h1>
      <p>
        This page doesn’t exist. Check the address or return to the home page.
      </p>
      <Link to="/" className="button button-primary">
        Go home
      </Link>
    </div>
  )
}

export function RouteErrorPage({ reset }: ErrorComponentProps) {
  const router = useRouter()
  return (
    <div className="container message-page">
      <h1>This page couldn’t load</h1>
      <p role="alert">Please try again, or return to the home page.</p>
      <div className="hero-actions">
        <button
          type="button"
          className="button button-primary"
          onClick={() => {
            void router.invalidate()
            reset()
          }}
        >
          Try again
        </button>
        <a href="/" className="button button-outline">
          Go home
        </a>
      </div>
    </div>
  )
}
