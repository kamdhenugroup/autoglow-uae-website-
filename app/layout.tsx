import '@/components/patch-insertion-effect';
import { PatchInsertionEffect } from '@/components/patch-insertion-effect';
import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { WhatsAppButton } from '@/components/layout/whatsapp-button';
import { ThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/components/language-provider';
import { getLocations, getTranslations } from '@/lib/cms';
import { SEO_COPY } from '@/lib/seo-copy';
import { siteSchema } from '@/lib/schema';
import { JsonLd } from '@/components/json-ld';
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
  metadataBase: new URL('https://autoglow.ae'),
  title: SEO_COPY['/'].title,
  description: SEO_COPY['/'].description,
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
};

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const [translations, studios] = await Promise.all([getTranslations(), getLocations()]);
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
        <JsonLd data={siteSchema(studios)} />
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

