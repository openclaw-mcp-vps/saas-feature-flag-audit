import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FlagAudit — Find & Remove Stale Feature Flags',
  description: 'Scan your codebase for unused feature flags, calculate technical debt cost, and get prioritized cleanup recommendations.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9fc7d22b-7a36-4257-81ec-5e283e63f16d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
