"""UAE build. Reuses the India builder (build.py) with UAE content. India output is untouched.
Usage: python3 _src/build_ae.py <out-dir>"""
import os, sys, re, shutil, json, hashlib, glob
HERE = os.path.dirname(os.path.abspath(__file__))
OUTDIR = os.path.abspath(sys.argv[1])
src = open(os.path.join(HERE, 'build.py')).read()
cut = src.index("CSS = open(os.path.join(HERE, 'style.css')).read()")
body, tail_src = src[:cut], src[cut:]

def sub(text, a, b, n=None):
    assert a in text, 'missing: ' + a[:60]
    return text.replace(a, b)

# ---- text changes inside the shared India templates ----
for a, b in [
 ('Now in Ahmedabad', 'Dubai &amp; Abu Dhabi'),
 ("wtag, wpanel = 'Price details', ''", "wtag, wpanel = p.get('dur') or 'Price details', ''"),
 ('<span class="cc" aria-hidden="true">+91</span>', '<span class="cc" aria-hidden="true">+971</span>'),
 ('placeholder="98765 43210"', 'placeholder="50 123 4567"'),
 ('e.g. Hyundai Creta', 'e.g. Toyota Land Cruiser'),
 ('e.g. Rahul Patel', 'e.g. Ahmed Khan'),
 ('Leading UAE {FLAG_AE} car care brand, now in India {FLAG_IN}', '{FLAG_AE} Car care in Dubai &amp; Abu Dhabi'),
 ('Free inspection included', 'Free quote on WhatsApp'),
 ('Exact price on WhatsApp. Free inspection, no obligation.', 'Exact price on WhatsApp. No obligation.'),
 ('Free inspection at the studio. We confirm the exact price and a time that suits you.', 'Visit the studio. We confirm the exact price and a time that suits you.'),
 ('We confirm it at the free inspection.', 'We confirm it before you book.'),
 ('Final price depends on your car and the warranty.', 'Final price depends on your car.'),
 ('<small>Free inspection and consultation</small>', '<small>Free quote on WhatsApp</small>'),
 ('lang="en-IN"', 'lang="en-AE"'),
 ('Premium car care from the UAE, now in India. Free inspection before any work.', 'Premium car care in Dubai and Abu Dhabi. Exact price on WhatsApp before any work.'),
 ('Free valuation on WhatsApp', 'Free quote on WhatsApp'),
 ('Get free valuation', 'Get free quote'),
 ('Get your free valuation.', 'Get your free quote.'),
 ('<span>WhatsApp us</span>', '<span>WhatsApp us</span>'),
 ('<span>© AutoGlow Care</span><a href="https://autoglowcare.in">autoglowcare.in</a>', '<span>© AutoGlow Car Care Expert, UAE</span><a href="https://autoglow.ae">autoglow.ae</a>'),
 ('{IG_SVG}@autoglow_india', '{IG_SVG}Instagram'),
 ('Free consultation', 'Free consultation'),
]:
    body = sub(body, a, b)

OUT = OUTDIR
sys.argv = [sys.argv[0], OUTDIR]
g = {'__file__': os.path.join(HERE, 'build.py'), '__name__': 'build_ae'}
os.makedirs(OUTDIR + '/assets', exist_ok=True); os.makedirs(OUTDIR + '/media', exist_ok=True)
for f in ('autoglow-logo.png', 'favicon.png', 'apple-touch-icon.png'):
    shutil.copy(os.path.join(HERE, '..', 'media', f), OUTDIR + '/media/' + f)
shutil.copytree(os.path.join(HERE, '..', 'assets', 'fonts'), OUTDIR + '/assets/fonts', dirs_exist_ok=True)
exec(compile(body, 'build.py', 'exec'), g)

# ---- UAE data ----
TEL = '+971506321408'; TEL_TXT = '+971 50 632 1408'
g.update(TEL=TEL, TEL_TXT=TEL_TXT, SITE='https://autoglow.ae/packages', IG_URL='')
g['BANNER'] = ['Dubai and Abu Dhabi car care', 'PPF, ceramic coating and tint', 'Ceramic Pro tint', 'Exact price on WhatsApp', 'Packages from AED 899']
g['TRUST'] = [
 ('message-square-text', 'Free quote on WhatsApp', 'Send your car model and get your exact price before you book.'),
 ('shield-check', 'Clear package prices', 'Starting prices are on the page. No surprises.'),
 ('map-pin', 'Dubai and Abu Dhabi', 'Studios in Al Quoz, Dubai and Musaffah, Abu Dhabi.'),
]
g['OFFERS'] = [
 ('message-square-text', 'Free quote', 'Exact price on WhatsApp.'),
 ('shield-check', 'Clear prices', 'Starting price shown on every package.'),
 ('map-pin', 'Two studios', 'Dubai and Abu Dhabi.'),
]
GOOD = 'Final price depends on your car. Send your car model on WhatsApp and we confirm the price before you book.'
def pk(slug, level, name, price, dur, benefit, incl, ph, reels):
    g['EXTRA_PHOTOS'][slug] = ph; g['REELS'][slug] = reels
    return dict(slug=slug, level=level, name=name, price='AED ' + price, warranty='', dur=dur, benefit=benefit, incl=incl, good=GOOD, reel=reels[0], gallery=[])
g['P'][:] = [
 pk('full-car-ppf', 'Full protection', 'Full Car PPF Package', '6,999', '4 to 5 working days',
    'Full-body paint protection film with window tint, interior protection and wheel-face coating.',
    ['Full-body PPF', 'Ceramic window tint', 'Interior ceramic protection', 'Screen PPF', 'Ceramic coating on four wheel faces'],
    ['Lexus LX after full-body PPF', 'Film laid on the front wing', 'Nissan Patrol with matte PPF', 'Jeep Grand Cherokee after XPEL PPF', 'Interior protected for handover'], ['Lexus LX, full-body PPF', 'Nissan Patrol, full PPF']),
 pk('front-impact-ppf', 'Front impact', 'PPF Front Impact Package', '3,499', '3 to 4 working days',
    'Film on the parts that take the most stone chips, plus tint, screen PPF and wheel-face coating.',
    ['Front bumper, full bonnet, front fenders and 2 mirrors', 'Window tint on side/rear doors and rear shield', 'Interior screen PPF', 'Ceramic protection on agreed surfaces', 'Ceramic coating on four wheel faces'],
    ['GMC Canyon after front PPF', 'Film laid on the bonnet', 'Squeegee work on the bonnet', 'Front end with film', 'Finished rear and wheel'], ['GMC Canyon, front PPF', 'Jetour T2, body kit and matte PPF']),
 pk('paint-protection-coating', 'Coating', 'Paint Protection Coating Package', '2,999', '2 to 3 working days',
    'Ceramic coating for gloss and easy cleaning, with Ceramic Pro tint and clear PPF on headlights and door edges.',
    ['Exterior ceramic coating with wash, decontamination and light polish', 'Ceramic Pro tint on side/rear door and rear shield', 'Clear PPF on both headlights', 'Clear PPF on door edges'],
    ['Dodge Challenger after ceramic coating', 'Machine polish before coating', 'Foam wash and decontamination', 'Gloss on the roof and glass', 'Coated wheel and arch'], ['Ceramic coating, polish to finish', 'McLaren polish and PPF']),
 pk('window-tint', 'Window tint', 'Window Tint Package', '999', '1 working day',
    'Ceramic Pro tint for less heat and glare, with a sunroof and clear PPF on headlights and door edges.',
    ['Ceramic Pro tint on side/rear door and rear shield', 'Tint on one standard sunroof', 'Clear PPF on both headlights', 'Clear PPF on door edges'],
    ['BMW 5 Series after ceramic tint', 'Fitting a side window', 'Heat rejection test with a meter', 'Finished car, tinted glass', 'Tint going on, door open'], ['Tint heat test with a meter', 'Ceramic window tint, explained']),
 pk('pdr-full-polish', 'Dent repair', 'PDR + Full Car Polishing Package', '899', '1 working day',
    'One small dent removed without repainting, then a full exterior polish, interior detail and engine wash.',
    ['Paintless dent repair on one small dent', 'Premium exterior wash', 'Full exterior polish', 'Full interior detailing', 'Engine wash'],
    ['Dent checked under a reflection light', 'Paintless dent repair in progress', 'Dent pulled with a glue tab', 'Paint after full polish', 'Polished panel and wheel'], ['Paintless dent repair, explained', 'Full polish, before and after']),
]
def faqs(p):
    return [('What does the price include?', 'Everything listed above. The final price for your car is confirmed on WhatsApp before you book.'),
            ('How long will my car be with you?', f'About {p["dur"]}.'),
            ('Are prices with VAT?', '[CONFIRM: prices with or without VAT]'),
            ('How do I book?', f'Tap Get free quote, add your car, name and mobile number, and send the WhatsApp message. Or call us on {TEL_TXT}.')]
g['faqs'] = faqs
SV = [('Full car PPF only', '6,499'), ('Full car colour PPF', '8,499'), ('PPF per panel', '499'), ('Colour PPF per panel', '849'),
      ('Window tint (4 doors, quarters, rear shield)', '649'), ('Paint protection coating', '999'), ('Detailing and polishing', '649'),
      ('Dent repair per panel', '249'), ('Painting and denting per panel', '349'), ('Leather restoration per panel', '249'), ('Glass repair', '249')]

ic, wa, slot, carousel, E, AST, topbar, buybar, sheet, footer, head = (g[k] for k in ('ic', 'wa', 'slot', 'carousel', 'E', 'AST', 'topbar', 'buybar', 'sheet', 'footer', 'head'))
def home():
    cards = ''
    for p in g['P']:
        s_ = p['slug']
        pdata = E(json.dumps({'level': p['level'], 'name': p['name'], 'price': 'From ' + p['price'], 'slug': s_}, ensure_ascii=False))
        cards += f'''<article class="pcard">
  <a class="pc-media" href="/packages/{s_}" tabindex="-1" aria-hidden="true">{slot("img", f"/media/{s_}/photo-1.jpg", "")}<span class="pc-tag">{E(p["dur"])}</span></a>
  <div class="pc-lv">{E(p["level"])}</div>
  <div class="pc-body"><h3><a href="/packages/{s_}">{E(p["name"])}</a></h3><p>{E(p["benefit"])}</p>
    <div class="pc-row"><span class="pc-price d"><small>From</small><span class="pc-amt">{E(p["price"])}{AST}</span></span><span class="pc-inc">{len(p["incl"])} services</span></div>
    <button type="button" class="btn btn-wa btn-block" data-open-form data-pkg="{pdata}">{wa(18)}<span>Get free quote</span></button>
    <a class="pc-link" href="/packages/{s_}">View details</a></div></article>'''
    trust = ''.join(f'<li>{ic(i_, 28, 1.5)}<div><b>{E(t)}</b><p>{E(d)}</p></div></li>' for i_, t, d in g['TRUST'])
    sv = ''.join(f'<li><span>{E(a)}</span><b>from AED {E(b)}{AST}</b></li>' for a, b in SV)
    gen = E(json.dumps({'level': '', 'name': '', 'price': '', 'slug': 'home'}))
    reels_h = ''.join(g['reel'](f'/media/home/reel-{i}.mp4', t, i) for i, t in enumerate(['Satin PPF on a Jeep Grand Cherokee', 'XPEL PPF, start to finish', 'Finished car reveal', 'PPF on a green sports car', 'McLaren polish and PPF', 'Ceramic coating, before and after'], 1))
    return head('AutoGlow UAE car care packages | PPF, ceramic coating, tint', 'PPF, ceramic coating and window tint packages in Dubai and Abu Dhabi. Starting prices on the page, exact quote on WhatsApp.', '/media/og-home.jpg', {'type': 'home'}) + topbar() + f'''
<main id="main" class="home" data-package="{gen}">
<section class="hero"><img class="hero-img" src="/media/studio-front.webp" srcset="/media/studio-front-sm.webp 900w, /media/studio-front.webp 1360w" sizes="100vw" alt="The AutoGlow studio in Dubai" width="1360" height="1020" fetchpriority="high"><div class="hero-shade"></div><div class="wrap hero-copy">
  <h1 class="d"><span class="hl">Care that shows.</span> <span class="hl">Protection that lasts.</span></h1>
  <p class="hero-sub">PPF, ceramic coating and tint in Dubai and Abu Dhabi. Get your exact price on WhatsApp.</p>
  <div class="hero-cta"><button type="button" class="btn btn-wa btn-lg" data-open-form>{wa(20)}<span>Get free quote</span></button><a class="btn btn-outline-light btn-lg" href="#packages">See all packages</a></div>
</div></section>
<section class="statement wrap"><p>Premium car care in Dubai and Abu Dhabi. Clear starting prices and your exact quote on WhatsApp before any work.</p></section>
<section class="sec" id="packages"><div class="wrap"><h2 class="h-title">Our packages.</h2>{carousel("prail", cards, "Packages")}
<p class="price-foot">*Starting prices in AED. Your final price depends on your car and is confirmed before you book.</p></div></section>
<section class="sec"><div class="wrap"><h2 class="h-title">Watch it done.</h2>{carousel("reels", reels_h, "Reels", 6000)}
<p class="center"><a class="link" href="https://www.instagram.com/autoglow.uae/" target="_blank" rel="noopener">Follow AutoGlow on Instagram</a></p></div></section>
<section class="sec sec-mist"><div class="wrap"><h2 class="h-title">Why AutoGlow.</h2><ul class="trust">{trust}</ul></div></section>
<section class="sec" id="single"><div class="wrap"><h2 class="h-title">Need just one thing?</h2><div class="dent"><ul class="dent-list">{sv}</ul>
<div class="dent-cta"><p>Send your car model and we will tell you the exact price.</p><button type="button" class="btn btn-wa btn-lg" data-open-form>{wa(20)}<span>Get free quote</span></button></div></div></div></section>
<section class="sec"><div class="wrap studio-in"><img class="studio-pic" src="/media/studio.jpg" alt="Cars at the AutoGlow studio" width="1080" height="1080" loading="lazy">
<div class="studio-info"><h2 class="h-title">Visit the studio.</h2><p><b>Dubai</b>Plot 454, Al Mutakamela Vehicle Testing Centre, Al Quoz 2</p><p><b>Abu Dhabi</b>Al Nail Business Centre, Musaffah M4</p><p><b>Open</b>Monday to Saturday, 9am to 7pm</p>
<div class="studio-cta"><button type="button" class="btn btn-wa" data-open-form>{wa(18)}<span>Book a visit</span></button><a class="btn btn-ghost" href="https://www.google.com/maps/search/?api=1&amp;query=AutoGlow+Car+Care+Al+Quoz+2+Dubai" target="_blank" rel="noopener">{ic("map-pin", 18)}<span>Directions</span></a></div></div></div></section>
<section class="sec sec-mist"><div class="wrap"><h2 class="h-title">Booked in three steps.</h2><ol class="steps">
<li><span class="step-n">1</span><b>Pick a package or ask us</b><p>Tap Get free quote and add your car, name and mobile number.</p></li>
<li><span class="step-n">2</span><b>Send the WhatsApp message</b><p>It is already written for you.</p></li>
<li><span class="step-n">3</span><b>Visit the studio</b><p>We confirm the exact price and a time that suits you.</p></li></ol></div></section>
<section class="sec"><div class="wrap"><div class="closing"><div><h2 class="d">Not sure which one?</h2><p>Tell us about your car. We will recommend the right package.</p></div>
<div class="closing-cta"><button type="button" class="btn btn-wa btn-lg" data-open-form>{wa(20)}<span>Free consultation</span></button><a class="btn btn-outline-light btn-lg" href="tel:{TEL}">{ic("phone", 18)}<span>Call {TEL_TXT}</span></a></div></div></div></section>
</main>
{buybar()}
{sheet()}
{footer()}
</body>
</html>
'''
g['home'] = home

# ---- assets with UAE settings ----
CSS = open(os.path.join(HERE, 'style.css')).read() + '''
/* ---- UAE layout fixes ---- */
.home .dent-list b{white-space:nowrap;padding-left:12px}
.home .hero-shade{background:linear-gradient(to top,rgba(3,21,51,.92) 0%,rgba(3,21,51,.62) 45%,rgba(3,21,51,.38) 100%)}
@media (min-width:700px){.home .trust{grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--s5)}.home .trust li{flex-direction:column}}
.home .studio-in{display:grid;gap:var(--s6);align-items:center}
.home .studio-pic{width:100%;height:auto;aspect-ratio:1/1;object-fit:cover;border-radius:var(--r-lg);display:block}
.home .studio-info p{margin:0 0 var(--s4);color:var(--muted);font-size:16px;line-height:1.55}
.home .studio-info p b{display:block;color:var(--ink);font-weight:650;font-size:15px;margin-bottom:2px}
.home .studio-info .h-title{text-align:left;margin-bottom:var(--s5)}
.home .studio-cta{display:flex;flex-wrap:wrap;gap:var(--s3);margin-top:var(--s5)}
@media (min-width:860px){.home .studio-in{grid-template-columns:1fr 1fr;gap:var(--s8, 48px)}}
'''
APP = open(os.path.join(HERE, 'app.js')).read()
TRACK = open(os.path.join(HERE, 'track.js')).read()
APP = sub(APP, "if (/^\\+/.test(raw) && !/^\\+\\s*91/.test(raw))", "if (/^\\+/.test(raw) && !/^\\+\\s*971/.test(raw))")
APP = sub(APP, "if (d.length === 12 && d.slice(0, 2) === '91') d = d.slice(2); else if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1);",
          "if (d.length === 12 && d.slice(0, 3) === '971') d = d.slice(3); else if (d.length === 10 && d.charAt(0) === '0') d = d.slice(1);")
APP = sub(APP, "return /^[6-9]\\d{9}$/.test(d) ? '+91 ' + d.slice(0, 5) + ' ' + d.slice(5) : '';", "return /^5\\d{8}$/.test(d) ? '+971 ' + d.slice(0, 2) + ' ' + d.slice(2, 5) + ' ' + d.slice(5) : '';")
APP = APP.replace("'919825020746'", "'971506321408'")
TRACK = TRACK.replace("'INR'", "'AED'")
CONFIG = """// AutoGlow UAE package pages: settings you can change here.
// Leave an ID empty to switch that tool off. Add ?debug=1 to any page URL to see every tracking event in the console.
window.AG_CONFIG = {
  whatsappNumber: '971506321408',
  leadEndpoint: '/api/lead.php',
  collectEndpoint: '/api/e.php',
  metaPixelId: '1376715417782723', // AutoGlow UAE Website Landing Page dataset
  ga4Id: 'G-5M4ZMJNZJR', // AutoGlow UAE GA4 (property Auto Glow Dubai)
  clarityId: '',
  prodHosts: ['autoglow.ae', 'www.autoglow.ae'],
  debug: false,
  googleRating: '', googleReviews: '', instagramUrl: 'https://www.instagram.com/autoglow.uae/', carsDone: '', replyTime: '',
  studioAddress: 'Al Quoz 2, Dubai · Musaffah M4, Abu Dhabi', studioHours: 'Monday to Saturday, 9am to 7pm', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=AutoGlow+Car+Care+Al+Quoz+2+Dubai', reviewQuote: '', reviewName: ''
};
"""
VER = hashlib.sha1((CSS + APP + CONFIG + TRACK).encode()).hexdigest()[:8]
bust = g['bust']; page = g['page']
for p in g['P']:
    open(f'{OUTDIR}/{p["slug"]}.html', 'w').write(bust(page(p), VER))
open(f'{OUTDIR}/index.html', 'w').write(bust(home(), VER))
for old in glob.glob(f'{OUTDIR}/assets/style*.css') + glob.glob(f'{OUTDIR}/assets/app*.js') + glob.glob(f'{OUTDIR}/assets/track*.js'):
    os.remove(old)
open(f'{OUTDIR}/assets/style.{VER}.css', 'w').write(CSS)
open(f'{OUTDIR}/assets/app.{VER}.js', 'w').write(APP)
open(f'{OUTDIR}/assets/track.{VER}.js', 'w').write(TRACK)
open(f'{OUTDIR}/assets/config.js', 'w').write(CONFIG)
print('ok', VER)

# ---- backend: copy India api, apply UAE settings, add Kit19 ----
KIT19 = r"""<?php
/* Kit19 CRM hand-off. Settings (in _data/settings.php): kit19_key (required), kit19_url (optional), kit19_source (optional). */
function ag_kit19_send(array $L, array $s) {
    $key = $s['kit19_key'] ?? '';
    if ($key === '') return null;
    if (!empty($L['internal']) && empty($s['kit19_send_internal'])) return null;
    $parts = ag_phone_parts($L['phone']);
    $cc = $parts ? $parts[0] : '971'; $num = $parts ? $parts[1] : '';
    $rem = implode(' | ', array_filter([
        'Package: ' . ($L['pkg_name'] ?: 'General enquiry'), $L['value'] ? 'Starting price: AED ' . number_format((int)$L['value']) : '',
        'Car: ' . $L['car'], 'Page: ' . $L['url'], 'Source: ' . trim($L['utm_source'] . ' / ' . $L['utm_campaign'] . ' / ' . $L['utm_content'], ' /'),
    ]));
    $pay = [
        'PersonName' => $L['name'], 'CompanyName' => '', 'MobileNo' => $num, 'MobileNo1' => '', 'MobileNo2' => '',
        'EmailID' => $L['email'] ?? '', 'EmailID1' => '', 'EmailID2' => '',
        'City' => $L['location'] ?: '', 'State' => '', 'Country' => 'UAE',
        'CountryCode' => '+' . $cc, 'CountryCode1' => '', 'CountryCode2' => '', 'PinCode' => '', 'ResidentialAddress' => '', 'OfficeAddress' => '',
        'SourceName' => $s['kit19_source'] ?? 'Website', 'MediumName' => $L['utm_medium'], 'CampaignName' => $L['utm_campaign'],
        'InitialRemarks' => $rem, 'LeadTime' => '', 'Category' => '', 'ParentID' => '', 'ContractID' => '', 'PinCodeOfBranch' => '', 'CallerAreaName' => '',
    ];
    [$code, $body, $err] = ag_http_json($s['kit19_url'] ?? 'https://sipapi.crmapp.in.net/Enquiry/Add', $pay, ['kit19-Auth-Key: ' . $key], 12);
    $j = json_decode($body, true);
    $ok = $code >= 200 && $code < 300 && is_array($j) && isset($j['Status']) && (int)$j['Status'] === 1;
    ag_crm_log(['to' => 'kit19', 'event_id' => $L['event_id'], 'ok' => $ok, 'code' => $code, 'resp' => mb_substr($body, 0, 200), 'err' => $err]);
    return $ok;
}
"""
shutil.copytree(os.path.join(HERE, '..', 'api'), OUTDIR + '/api', dirs_exist_ok=True)
for junk in ('_crm_tool.php',):
    try: os.remove(OUTDIR + '/api/' + junk)
    except OSError: pass
def patch_file(path, pairs):
    t = open(path).read()
    for a, b in pairs:
        assert a in t, 'missing in ' + path + ': ' + a[:50]
        t = t.replace(a, b)
    open(path, 'w').write(t)
patch_file(OUTDIR + '/api/_lib.php', [
    ("date_default_timezone_set('Asia/Kolkata');", "date_default_timezone_set('Asia/Dubai');"),
    ("'allowed_hosts' => ['packages.autoglowcare.in']", "'allowed_hosts' => ['autoglow.ae', 'www.autoglow.ae']"),
    ("'lead_to' => 'info@autoglowcare.in'", "'lead_to' => 'waleed@autoglow.ae'"),
    ("'lead_from' => 'AutoGlow Leads <leads@autoglowcare.in>'", "'lead_from' => 'AutoGlow Leads <onboarding@resend.dev>'"),
])
patch_file(OUTDIR + '/api/_crm.php', [
    ("if (strlen($d) === 10) return ['91', $d, 'IN'];", "if (strlen($d) === 9) return ['971', $d, 'AE'];"),
    ("return ['91', $d, 'IN'];\n}", "return ['971', $d, 'AE'];\n}"),
    ("'currency' => 'INR'", "'currency' => 'AED'"),
    ("from ₹", "from AED "),
])
open(OUTDIR + '/api/_kit19.php', 'w').write(KIT19)
patch_file(OUTDIR + '/api/lead.php', [
    ("try { ag_kylas_send($L, $s); }", "require_once __DIR__ . '/_kit19.php';\ntry { ag_kit19_send($L, $s); } catch (Throwable $e) { ag_crm_log(['to' => 'kit19', 'event_id' => $eid, 'ok' => false, 'note' => $e->getMessage()]); }\ntry { ag_kylas_send($L, $s); }"),
])

# ---- the site is mounted at autoglow.ae/packages/: prefix every root path ----
import re as _re
def prefix(t):
    t = _re.sub(r"""(["'(,\s=])/(assets|media|api)/""", r"\1/packages/\2/", t)
    t = t.replace('href="/#packages"', 'href="/packages/#packages"').replace('href="/"', 'href="/packages/"')
    t = t.replace("'/'", "'/packages/'") if False else t
    return t
for f in glob.glob(OUTDIR + '/*.html') + glob.glob(OUTDIR + '/assets/*.css') + [OUTDIR + '/assets/config.js']:
    t = open(f).read(); open(f, 'w').write(prefix(t))
for f in glob.glob(OUTDIR + '/assets/*.html'): pass
print('api + prefix ok')

import subprocess as _sp
_sp.run([sys.executable, os.path.join(HERE, "dash_ae.py"), OUTDIR], check=True)
