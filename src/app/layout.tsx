import type { Metadata } from 'next';
import Script from 'next/script';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { SITE_CONFIG } from '@/config/siteConfig';
import { ConsentProvider } from '@/components/ConsentManager';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.brand.subdomainUrl),
  title: 'Doctor of Business Administration (DBA) | LearnifyOps',
  description:
    'Explore flexible international DBA pathways for working professionals. Compare partner institutions, programme fees and eligibility with a complimentary LearnifyOps profile review.',
  alternates: {
    canonical: SITE_CONFIG.brand.subdomainUrl,
  },
  openGraph: {
    title: 'Doctor of Business Administration (DBA) | LearnifyOps',
    description:
      'Compare flexible international DBA pathways and receive a complimentary 1:1 profile review from LearnifyOps.',
    url: SITE_CONFIG.brand.subdomainUrl,
    siteName: 'LearnifyOps',
    type: 'website',
    images: [
      {
        url: SITE_CONFIG.images.heroExecutive.src,
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.images.heroExecutive.alt,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.brand.legalName,
    url: SITE_CONFIG.brand.subdomainUrl,
    email: SITE_CONFIG.contact.email,
    telephone: SITE_CONFIG.contact.phoneDisplay,
  };

  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <head>
        {/* Google Consent Mode v2 Default Denied Setup (Runs Before GTM) */}
        <Script id="consent-mode-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: 'denied',
              wait_for_update: 500
            });
          `}
        </Script>

        {/* Load GTM ONLY when NEXT_PUBLIC_GTM_ID is configured */}
        {gtmId && (
          <Script id="gtm-loader" strategy="afterInteractive">
            {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');
            `}
          </Script>
        )}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>
        <ConsentProvider>{children}</ConsentProvider>
      </body>
    </html>
  );
}
