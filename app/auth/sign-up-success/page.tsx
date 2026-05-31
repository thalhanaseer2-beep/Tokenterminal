'use client'

import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'

export default function Page() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Success Card */}
        <div className="glass rounded-2xl p-8 text-center">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center gold-glow">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Message */}
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Account Created!
          </h1>
          <p className="text-foreground/70 mb-6">
            Please check your email to confirm your account. Look for an email from TokenTerminal with a confirmation link.
          </p>

          {/* Info Box */}
          <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mb-8">
            <p className="text-sm text-foreground/80">
              💡 Check your spam folder if you don't see the email within 5 minutes.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link
              href="/"
              className="block w-full px-4 py-3 bg-gradient-to-r from-primary to-primary/80 text-black font-bold rounded-lg gold-glow-hover transition-all"
            >
              Return to Home
            </Link>
            <Link
              href="/auth/login"
              className="block w-full px-4 py-3 border-2 border-primary/50 text-primary font-bold rounded-lg hover:border-primary hover:bg-primary/5 transition-all"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
