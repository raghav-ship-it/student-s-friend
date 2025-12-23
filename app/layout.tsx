import type { Metadata, Viewport } from 'next'

export const metadata: Metadata = {
    title: '100x Performance Manager',
    description: 'Daily tracker for personal growth, academics, and building projects',
    manifest: '/manifest.json',
    appleWebApp: {
        capable: true,
        statusBarStyle: 'default',
        title: '100x Manager',
    },
    icons: {
        icon: '/icon-192x192.png',
        apple: '/icon-192x192.png',
    },
}

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    themeColor: '#302b63',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <head>
                <link rel="manifest" href="/manifest.json" />
                <meta name="theme-color" content="#302b63" />
                <meta name="apple-mobile-web-app-capable" content="yes" />
                <meta name="apple-mobile-web-app-status-bar-style" content="default" />
                <meta name="apple-mobile-web-app-title" content="100x Manager" />
                <link rel="apple-touch-icon" href="/icon-192x192.png" />
            </head>
            <body style={{ margin: 0, padding: 0 }}>
                {children}
            </body>
        </html>
    )
}
