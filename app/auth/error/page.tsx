import Link from 'next/link'
import { AlertCircle } from 'lucide-react'

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>
}) {
  const params = await searchParams

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Error Card */}
        <div className="glass rounded-2xl p-8 text-center">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-destructive to-destructive/70 rounded-full flex items-center justify-center">
              <AlertCircle className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Message */}
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-destructive to-destructive/70 bg-clip-text text-transparent">
            Authentication Error
          </h1>
          <p className="text-foreground/70 mb-6">
            {params?.error
              ? `Error: ${params.error}`
              : 'An unspecified error occurred during authentication.'}
          </p>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link
              href="/auth/login"
              className="block w-full px-4 py-3 bg-gradient-to-r from-primary to-primary/80 text-black font-bold rounded-lg gold-glow-hover transition-all"
            >
              Try Again
            </Link>
            <Link
              href="/"
              className="block w-full px-4 py-3 border-2 border-primary/50 text-primary font-bold rounded-lg hover:border-primary hover:bg-primary/5 transition-all"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
