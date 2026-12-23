import '@/components/patch-insertion-effect';
import { PatchInsertionEffect } from '@/components/patch-insertion-effect';
import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { WhatsAppButton } from '@/components/layout/whatsapp-button';
import { ThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/components/language-provider';
import { getTranslations } from '@/lib/cms';
import { SmoothScroll } from '@/components/smooth-scroll';
import { PageTransition } from '@/components/page-transition';
import { TopProgressBar } from '@/components/top-progress-bar';
import { GrainTexture } from '@/components/ui/grain-texture';
import { EntryLoader } from '@/components/ui/entry-loader';
import { SoundEffects } from '@/components/sound-effects';
import { CookieBanner } from '@/components/cookie-banner';
import { AnalyticsEvents } from '@/components/analytics-events';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://autoglow.ae'),
  title: {
    default: 'AutoGlow | Premium Paint Protection Film, Ceramic Coating & Detailing UAE',
    template: '%s | AutoGlow Car Care Dubai & Abu Dhabi',
  },
  description: 'Precision auto detailing, XPEL Paint Protection Film (PPF), Permagard ceramic coatings, GlanzPro nanocoatings, vinyl wrapping, and window tinting in Dubai & Abu Dhabi.',
  keywords: [
    'AutoGlow',
    'Paint Protection Film Dubai',
    'PPF Dubai',
    'XPEL Dubai',
    'Permagard Ceramic Coating',
    'GlanzPro Nanocoating',
    'Car Detailing Dubai',
    'Ceramic Coating Abu Dhabi',
    'Car Tinting Dubai',
    'Vinyl Wrap UAE',
    'Paint Correction Dubai',
    'Luxury Auto Care UAE'
  ],
  authors: [{ name: 'AutoGlow Car Care' }],
  creator: 'AutoGlow Car Care',
  publisher: 'AutoGlow Car Care',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: 'https://autoglow.ae',
    siteName: 'AutoGlow Car Care',
    title: 'AutoGlow | Premium Paint Protection Film & Detailing UAE',
    description: 'Precision auto detailing, XPEL PPF, Permagard ceramic coatings, and GlanzPro surface protection in Dubai & Abu Dhabi.',
    images: [
      {
        url: '/images/autoglow-logo.png',
        width: 1670,
        height: 532,
        alt: 'AutoGlow Premium Surface Protection UAE',
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AutoGlow | Premium Paint Protection & Detailing UAE',
    description: 'XPEL PPF, Permagard Ceramic Coatings, GlanzPro Nanotechnology & Luxury Detailing in Dubai & Abu Dhabi.',
    images: ['/images/autoglow-logo.png'],
  }
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  'name': 'AutoGlow Car Care Expert',
  'image': 'https://autoglow.ae/images/autoglow-logo.png',
  'url': 'https://autoglow.ae',
  'email': 'info@autoglow.ae',
  'telephone': '+971506321408',
  'priceRange': '$$$',
  'address': {
    '@type': 'PostalAddress',
    'streetAddress': 'Gate No.3 - Plot No. 1014 22nd St, Al Qouz Industrial Second',
    'addressLocality': 'Dubai',
    'addressRegion': 'Dubai',
    'addressCountry': 'AE'
  },
  'geo': {
    '@type': 'GeoCoordinates',
    'latitude': 25.1275,
    'longitude': 55.2281
  },
  'openingHoursSpecification': {
    '@type': 'OpeningHoursSpecification',
    'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    'opens': '08:00',
    'closes': '20:00'
  },
  'sameAs': [
    'https://www.instagram.com/autoglowcarcare/',
    'https://www.instagram.com/glanzpro.film/'
  ]
};

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const translations = await getTranslations();
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-5M4ZMJNZJR"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              var agCfg = {};
              try {
                var agQ = new URLSearchParams(location.search);
                if (agQ.get('internal') === '1') localStorage.setItem('ag_internal', '1');
                if (agQ.get('internal') === '0') localStorage.removeItem('ag_internal');
                if (localStorage.getItem('ag_internal') === '1') agCfg.traffic_type = 'internal';
              } catch (e) {}
              if (['autoglow.ae', 'www.autoglow.ae'].indexOf(location.hostname) < 0) agCfg.traffic_type = 'internal';
              gtag('config', 'G-5M4ZMJNZJR', agCfg);
              if (!agCfg.traffic_type) {
                !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '1376715417782723');
                fbq('track', 'PageView');
              }
            `,
          }}
        />
        {/* Microsoft Clarity */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "y03ngen2k4");
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground transition-colors duration-200" suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <LanguageProvider overrides={translations}>
            <SoundEffects />
            <PatchInsertionEffect />
            <EntryLoader />
            <GrainTexture />
            <TopProgressBar />
            <SmoothScroll>
              <Header />
              <PageTransition>
                <main className="min-h-screen pt-20">
                  {children}
                </main>
              </PageTransition>
              <Footer />
              <WhatsAppButton />
              <CookieBanner />
              <AnalyticsEvents />
            </SmoothScroll>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

