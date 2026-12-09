# UAE owner dashboard: copy the India dashboard into the UAE packages build and localise it.
# Usage: python3 dash_ae.py <OUTDIR>   (OUTDIR is the built /packages folder)
import os, sys, shutil, re
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(sys.argv[1]); D = OUT + '/dashboard'
shutil.copytree(os.path.join(HERE, '..', 'dashboard'), D, dirs_exist_ok=True)
miss = []
def sub(fn, pairs):
    p = D + '/' + fn; t = open(p).read()
    for a, b in pairs:
        if a not in t: miss.append(fn + ': ' + a[:60]); continue
        t = t.replace(a, b)
    open(p, 'w').write(t)
def all_(fn, pairs):
    p = D + '/' + fn; t = open(p).read()
    for a, b in pairs: t = t.replace(a, b)
    open(p, 'w').write(t)

# money, locale, time zone
for fn in ('dash.js', 'report.js', 'leads.js'):
    all_(fn, [("'en-IN'", "'en-AE'"), ("'₹' + nf.format", "'AED ' + nf.format"), ("m.currency === 'INR' || !m.currency ? '₹'", "m.currency === 'AED' || !m.currency ? 'AED '"), ("cur === 'INR' || !cur ? '₹'", "cur === 'AED' || !cur ? 'AED '")])
sub('leads.js', [("digits(l.phone).length === 10 ? '91' + digits(l.phone)", "digits(l.phone).length === 9 ? '971' + digits(l.phone)")])
all_('index.php', [('India time', 'UAE time'), ('lang="en-IN"', 'lang="en-AE"')])
sub('external.php', [("?? 'INR'", "?? 'AED'")])

# paths: the site lives under /packages/
for fn in ('index.php', '_auth.php', 'dash.css'):
    all_(fn, [('"/media/', '"/packages/media/'), ('"/assets/', '"/packages/assets/'), ('url(/assets/', 'url(/packages/assets/')])
sub('_auth.php', [("'path' => '/dashboard/'", "'path' => '/packages/dashboard/'"),
                  ('packages.autoglowcare.in/_data/setup-code.txt', 'ae-site/packages/_data/setup-code.txt')])

# UAE accounts: Meta ad account, GA4 property, pixel
for fn in ('connections.php', 'external.php', 'conn.js'):
    all_(fn, [('act_1902265933544058', 'act_683502280651854'), ('543034699', '549272282'), ("'2552030738656688'", "'1376715417782723'")])

# CRM is Kit19 here, not Kylas
all_('data.php', [("foreach (['kylas', 'meta'] as $to)", "foreach (['kit19', 'meta'] as $to)"),
                  ("'kylas' => ['ok' => 0, 'fail' => 0]", "'kit19' => ['ok' => 0, 'fail' => 0]"),
                  ("$out['health']['kylas_on'] = !empty(ag_settings()['kylas_api_key']);", "$out['health']['kit19_on'] = !empty(ag_settings()['kit19_key']);"),
                  ('India time', 'UAE time')])
sub('dash.js', [("crm(hl.kylas_on, hl.kylas || { ok: 0, fail: 0 }, 'Kylas CRM')", "crm(hl.kit19_on, hl.kit19 || { ok: 0, fail: 0 }, 'Kit19 CRM')")])
sub('leads.js', [
    ("if (l.crm && l.crm.kylas !== undefined) b += '<span class=\"bd ' + (l.crm.kylas ? 'ok' : 'bad') + '\">' + (l.crm.kylas ? 'Kylas ✓' : 'Kylas ✕') + '</span>';",
     "if (l.crm && l.crm.kit19 !== undefined) b += '<span class=\"bd ' + (l.crm.kit19 ? 'ok' : 'bad') + '\">' + (l.crm.kit19 ? 'Kit19 ✓' : 'Kit19 ✕') + '</span>';"),
    ("crmLine('kylas', 'Kylas')", "crmLine('kit19', 'Kit19')"),
    ("((!crm.kylas || !crm.kylas.ok) && !+l.internal ? '<div class=\"dr-act\"><button type=\"button\" class=\"btn-sec btn-xs\" id=\"dr-kylas\" style=\"margin-top:0\">' + (crm.kylas ? 'Not in Kylas yet. Send to Kylas again' : 'Send to Kylas')",
     "((!crm.kit19 || !crm.kit19.ok) && !+l.internal ? '<div class=\"dr-act\"><button type=\"button\" class=\"btn-sec btn-xs\" id=\"dr-kylas\" style=\"margin-top:0\">' + (crm.kit19 ? 'Not in Kit19 yet. Send to Kit19 again' : 'Send to Kit19')"),
    ("'Sending to Kylas… (up to a minute)'", "'Sending to Kit19…'"),
    ("A.toast(j.ok ? 'Sent to Kylas' : 'Kylas refused it')", "A.toast(j.ok ? 'Sent to Kit19' : 'Kit19 refused it')"),
])
# resend button posts kylas_resend: route it to Kit19
sub('connections.php', [
    ("    $ok = ag_kylas_send($L, $s);\n    $last = null;", "    require_once dirname(__DIR__) . '/api/_kit19.php';\n    $ok = ag_kit19_send($L, $s);\n    $last = null;"),
    ("($x['to'] ?? '') === 'kylas') { $last = $x; break; } }\n    $how", "($x['to'] ?? '') === 'kit19') { $last = $x; break; } }\n    $how"),
    ("ag_json(200, ['ok' => (bool)$ok, 'msg' => $ok ? 'In Kylas: ' . $how . ' (lead #' . ($last['id'] ?? '?') . ').' : 'Kylas did not accept it: ' . substr($last['note'] ?? '', 0, 300)]);",
     "ag_json(200, ['ok' => (bool)$ok, 'msg' => $ok ? 'Saved in Kit19.' : 'Kit19 did not accept it: ' . substr(($last['resp'] ?? '') . ' ' . ($last['err'] ?? $last['note'] ?? ''), 0, 300)]);"),
])
# Connections panel: Kit19 key lives in server settings, so drop the Kylas card
t = open(D + '/conn.js').read()
t2 = re.sub(r"row\('kylas',.*?\n.*?\n.*?\)\) \+\n", "", t, count=1, flags=re.S)
if t2 == t: miss.append('conn.js: kylas row')
open(D + '/conn.js', 'w').write(t2)
for f in ('setup-code.txt',):
    pass

# ---- Google Analytics through the owner's own Google login (OAuth), instead of a service-account key ----
GHELP = r"""<?php
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === basename(__FILE__)) { http_response_code(404); exit; }
/* Google Analytics read-only access through the owner's Google login.
   Settings: ga_oauth_client_id, ga_oauth_client_secret (Google Cloud project autoglow-dashboards).
   The refresh token is kept in _data/google-oauth.json (not web-readable). */
function g_oauth_file() { return AG_DATA . '/google-oauth.json'; }
function g_oauth_get() { $f = g_oauth_file(); return is_file($f) ? (json_decode((string)file_get_contents($f), true) ?: []) : []; }
function g_oauth_connected() { return !empty(g_oauth_get()['refresh_token']); }
function g_oauth_email() { return (string)(g_oauth_get()['email'] ?? ''); }
function g_oauth_redirect() { return 'https://autoglow.ae/packages/dashboard/google.php'; }
function g_oauth_post(array $f) {
    $ch = curl_init('https://oauth2.googleapis.com/token');
    curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 12, CURLOPT_POSTFIELDS => http_build_query($f)]);
    $r = json_decode((string)curl_exec($ch), true); curl_close($ch);
    return is_array($r) ? $r : [];
}
function g_oauth_token() {
    $tf = AG_DATA . '/cache/.ga-oauth-token.json';
    if (is_file($tf)) { $t = json_decode((string)file_get_contents($tf), true); if (!empty($t['access_token']) && ($t['exp'] ?? 0) > time() + 60) return $t['access_token']; }
    $s = ag_settings(); $o = g_oauth_get();
    $r = g_oauth_post(['grant_type' => 'refresh_token', 'refresh_token' => $o['refresh_token'] ?? '', 'client_id' => $s['ga_oauth_client_id'] ?? '', 'client_secret' => $s['ga_oauth_client_secret'] ?? '']);
    if (empty($r['access_token'])) throw new Exception('Google sign-in has expired or was removed. Open Connections and click Connect with Google again (' . ($r['error'] ?? 'no answer') . ').');
    if (!is_dir(dirname($tf))) @mkdir(dirname($tf), 0750, true);
    @file_put_contents($tf, json_encode(['access_token' => $r['access_token'], 'exp' => time() + (int)($r['expires_in'] ?? 3600)]));
    return $r['access_token'];
}
"""
GPAGE = r"""<?php
/* Connect Google Analytics with the owner's Google login. ?a=start (logged in) sends you to Google;
   Google sends you back here with a code, which is swapped for a long-lived read-only refresh token. */
require __DIR__ . '/_auth.php';
require_once __DIR__ . '/_google.php';
$s = ag_settings();
$stateFile = AG_DATA . '/google-state.json';
function g_back($msg) {
    header('Content-Type: text/html; charset=utf-8'); header('Cache-Control: no-store');
    $u = './?google=' . rawurlencode($msg) . '#connections';
    echo '<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=' . htmlspecialchars($u) . '"><title>AutoGlow dashboard</title><p style="font:16px system-ui;padding:40px">Returning to the dashboard… <a href="' . htmlspecialchars($u) . '">continue</a></p>';
    exit;
}
if (isset($_GET['code']) || isset($_GET['error'])) {
    $st = is_file($stateFile) ? (json_decode((string)file_get_contents($stateFile), true) ?: []) : [];
    @unlink($stateFile);
    if (empty($st['state']) || ($st['exp'] ?? 0) < time() || !hash_equals($st['state'], (string)($_GET['state'] ?? ''))) g_back('expired');
    if (isset($_GET['error'])) g_back('declined');
    $r = g_oauth_post(['grant_type' => 'authorization_code', 'code' => (string)$_GET['code'], 'client_id' => $s['ga_oauth_client_id'] ?? '',
        'client_secret' => $s['ga_oauth_client_secret'] ?? '', 'redirect_uri' => g_oauth_redirect()]);
    if (empty($r['refresh_token'])) g_back('failed');
    $email = '';
    if (!empty($r['id_token'])) { $p = explode('.', $r['id_token']); $j = json_decode(base64_decode(strtr($p[1] ?? '', '-_', '+/')), true); $email = (string)($j['email'] ?? ''); }
    $tmp = g_oauth_file() . '.tmp';
    file_put_contents($tmp, json_encode(['refresh_token' => $r['refresh_token'], 'email' => $email, 'scope' => $r['scope'] ?? '', 'set' => date('c')]), LOCK_EX);
    @chmod($tmp, 0600); rename($tmp, g_oauth_file());
    foreach (glob(AG_DATA . '/cache/*.json') ?: [] as $f) @unlink($f);
    @unlink(AG_DATA . '/cache/.ga-oauth-token.json');
    g_back('ok');
}
dash_require_login();
if (($_GET['a'] ?? '') === 'start') {
    if (!hash_equals($_SESSION['csrf'] ?? '', (string)($_GET['csrf'] ?? ''))) { http_response_code(403); exit('Refresh the dashboard and try again.'); }
    if (empty($s['ga_oauth_client_id'])) { http_response_code(500); exit('Google sign-in is not set up on the server yet.'); }
    $state = bin2hex(random_bytes(16));
    file_put_contents($stateFile, json_encode(['state' => $state, 'exp' => time() + 900]), LOCK_EX); @chmod($stateFile, 0600);
    header('Location: https://accounts.google.com/o/oauth2/v2/auth?' . http_build_query(['client_id' => $s['ga_oauth_client_id'], 'redirect_uri' => g_oauth_redirect(),
        'response_type' => 'code', 'scope' => 'openid email https://www.googleapis.com/auth/analytics.readonly', 'access_type' => 'offline', 'prompt' => 'consent',
        'state' => $state, 'login_hint' => 'analyst.kamdhenu@gmail.com']));
    exit;
}
http_response_code(404);
"""
open(D + '/_google.php', 'w').write(GHELP)
open(D + '/google.php', 'w').write(GPAGE)
sub('external.php', [
    ("$ga = ['connected' => $gaJson !== ''];", "require_once __DIR__ . '/_google.php'; $gOAuth = g_oauth_connected();\n$ga = ['connected' => $gaJson !== '' || $gOAuth];"),
    ("function () use ($gaJson, $s, $from, $to) {", "function () use ($gaJson, $gOAuth, $s, $from, $to) {"),
    ("            $sa = json_decode($gaJson, true);\n            if (empty($sa['client_email']) || empty($sa['private_key'])) throw new Exception('The Google key file is not a service-account key');\n            $tok = ga_token($sa);",
     "            if ($gOAuth) $tok = g_oauth_token();\n            else { $sa = json_decode($gaJson, true);\n            if (empty($sa['client_email']) || empty($sa['private_key'])) throw new Exception('The Google key file is not a service-account key');\n            $tok = ga_token($sa); }"),
])
sub('connections.php', [
    ("dash_require_login();\n\nconst CONN_FILE", "require_once __DIR__ . '/_google.php';\ndash_require_login();\n\nconst CONN_FILE"),
    ("function test_ga($s) {\n    if (empty($s['ga_service_account_json'])) return ['ok' => false, 'msg' => 'No key saved'];",
     "function test_ga($s) {\n    if (g_oauth_connected()) {\n        try { $tok = g_oauth_token(); } catch (Throwable $e) { return ['ok' => false, 'msg' => $e->getMessage()]; }\n        $prop = $s['ga_property'] ?? '549272282';\n        [$code, $body] = ag_http_json(\"https://analyticsdata.googleapis.com/v1beta/properties/$prop:runReport\", ['dateRanges' => [['startDate' => '7daysAgo', 'endDate' => 'today']], 'metrics' => [['name' => 'activeUsers']]], ['Authorization: Bearer ' . $tok], 12);\n        $j = json_decode($body, true);\n        if ($code === 200) return ['ok' => true, 'msg' => 'Connected as ' . g_oauth_email() . ' to property ' . $prop . '. ' . (int)($j['rows'][0]['metricValues'][0]['value'] ?? 0) . ' active users in the last 7 days.'];\n        return ['ok' => false, 'msg' => $j['error']['message'] ?? ('HTTP ' . $code)];\n    }\n    if (empty($s['ga_service_account_json'])) return ['ok' => false, 'msg' => 'No key saved'];"),
    ("'ga' => ['set' => !empty($sa['client_email']), 'email' => $sa['client_email'] ?? '',", "'ga' => ['set' => !empty($sa['client_email']) || g_oauth_connected(), 'email' => g_oauth_email() ?: ($sa['client_email'] ?? ''),"),
    ("    foreach ($grp as $k) unset($c[$k]);", "    foreach ($grp as $k) unset($c[$k]);\n    if (($b['which'] ?? '') === 'ga') { @unlink(g_oauth_file()); @unlink(AG_DATA . '/cache/.ga-oauth-token.json'); }"),
])
sub('conn.js', [
    ("'<label class=\"cn-f\"><span>' + (s.ga.set ? 'Replace service-account key file' : 'Service-account key file (.json)') + '</span><input name=\"ga_file\" type=\"file\" accept=\".json,application/json\"></label>' +",
     "'<p class=\"cn-f\"><a class=\"btn-png btn-xs\" href=\"google.php?a=start&csrf=' + encodeURIComponent(A.csrf) + '\">' + (s.ga.set ? 'Reconnect Google account' : 'Connect with Google (analyst.kamdhenu)') + '</a></p>' +"),
    ("if (!ST[id].set && !v[secret]) { msg(card, false, id === 'ga' ? 'Choose the key file first.' : 'Paste the key first.'); return null; }",
     "if (!ST[id].set && !v[secret] && id !== 'ga') { msg(card, false, 'Paste the key first.'); return null; }"),
])

print('dashboard ae ok' + (' | MISSING: ' + '; '.join(miss) if miss else ''))
