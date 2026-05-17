import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Symptom Pattern Health Tracker',
  description: 'Track health patterns across symptoms. Correlate multiple health symptoms over time to identify patterns and potential triggers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d22a9d4d-4dcb-43d5-908d-c9558ad96985"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
