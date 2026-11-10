import type {Metadata} from 'next';
import {getLocale} from 'next-intl/server';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Ibiza Harbour | Port d\'Eivissa',
  description: 'Visitor guide to Ibiza Harbour (Port d\'Eivissa), including ferries, Dalt Vila access, practical information and maps.',
  metadataBase: new URL('https://www.ibzharbour.com'),
  other: {
    'google-adsense-account': 'ca-pub-9279583389810634'
  }
};

const themeScript = `
  (function() {
    try {
      const theme = localStorage.getItem('theme');
      if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
      }
    } catch (error) {}
  })();
`;

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const locale = await getLocale();
  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <Script id="theme-script" strategy="beforeInteractive">
          {themeScript}
        </Script>
        {children}
      </body>
    </html>
  );
}
