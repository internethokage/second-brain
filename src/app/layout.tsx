import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "Hex's 2nd Brain",
  description: 'Personal knowledge base — journal, concepts, projects, research',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="h-full antialiased">{children}</body>
    </html>
  )
}
