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
import { MotionProvider } from '@/components/motion-provider';
import { SmoothScroll } from '@/components/smooth-scroll';
import { PageTransition } from '@/components/page-transition';
import { TopProgressBar } from '@/components/top-progress-bar';
import { GrainTexture } from '@/components/ui/grain-texture';
import { RevealObserver } from '@/components/reveal-observer';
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
  preload: false,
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
        {/* Google Analytics, Meta Pixel and Clarity. Calls are queued from the first moment, and each tool sends
            its queue once loaded: Analytics right after the page, the other two on the first touch, scroll or key,
            or 3 seconds after the page has loaded, so none of them slows the page down. */}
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
              window.clarity = window.clarity || function(){(clarity.q = clarity.q || []).push(arguments)};
              if (!agCfg.traffic_type) {
                !function(f,n){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[]}(window);
                fbq('init', '1376715417782723');
                fbq('track', 'PageView');
              }
              (function(){
                var add = function(u){var s=document.createElement('script');s.async=true;s.src=u;document.head.appendChild(s)};
                var ev = ['pointerdown','touchstart','keydown','scroll','mousemove'], done = false;
                var rest = function(){
                  if (done) return; done = true;
                  ev.forEach(function(e){removeEventListener(e, rest, true)});
                  if (!agCfg.traffic_type) add('https://connect.facebook.net/en_US/fbevents.js');
                  add('https://www.clarity.ms/tag/y03ngen2k4');
                };
                ev.forEach(function(e){addEventListener(e, rest, {capture:true, passive:true})});
                var after = function(){
                  setTimeout(function(){add('https://www.googletagmanager.com/gtag/js?id=G-5M4ZMJNZJR')}, 200);
                  setTimeout(rest, 3000);
                };
                if (document.readyState === 'complete') after(); else addEventListener('load', after);
              })();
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
            <RevealObserver />
            <GrainTexture />
            <TopProgressBar />
            <MotionProvider>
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
            </MotionProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

