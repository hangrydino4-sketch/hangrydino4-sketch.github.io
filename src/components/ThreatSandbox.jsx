import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';
import { EASE_OUT_EXPO, PANEL_TRANSITION, SPRING_SNAPPY, TACTILE_HOVER, TACTILE_TAP } from './MotionPrimitives.jsx';

const samples = {
  phishing: `Return-Path: <bounce-8842@amaz0n-security-update.com>
Received: from mail-relay.ru-host-99.net (185.220.101.44) by mx.aims.edu with ESMTP
Authentication-Results: mx.aims.edu; spf=fail (sender IP is 185.220.101.44); dkim=none; dmarc=fail
From: "Account Security Team" <support@amazon.com>
Reply-To: verify-urgent@amaz0n-security-update.com
Subject: URGENT: Your account has been suspended - Verify within 2 hours

Click here to restore access: http://185.220.101.44/login/verify.php?id=9921`,
  ssh: `Dec 09 03:14:02 ubuntu-lab sshd[4812]: Invalid user admin from 45.155.205.93 port 54122
Dec 09 03:14:04 ubuntu-lab sshd[4812]: Failed password for invalid user admin from 45.155.205.93 port 54122 ssh2
Dec 09 03:14:06 ubuntu-lab sshd[4819]: Failed password for root from 45.155.205.93 port 54188 ssh2
Dec 09 03:14:08 ubuntu-lab sshd[4825]: Failed password for root from 45.155.205.93 port 54210 ssh2
Dec 09 03:14:11 ubuntu-lab sshd[4831]: Accepted publickey for elijah from 10.0.14.22 port 60112 ssh2`,
  script: `import base64, subprocess
payload = "cG93ZXJzaGVsbCAtbm9wIC13IGhpZGRlbiAtZW5jIEpBR0FBQT09"
cmd = base64.b64decode(payload).decode('utf-8')
subprocess.Popen(cmd, shell=True)`,
};

function analyze(input) {
  const signals = { phishing: [], auth: [], script: [] };
  const add = (category, label, pattern) => {
    if (pattern.test(input)) signals[category].push(label);
  };
  add('phishing', 'SPF=fail', /\bspf\s*[=:]\s*fail\b/i);
  add('phishing', 'DKIM=fail', /\bdkim\s*[=:]\s*(?:fail|none)\b/i);
  add('phishing', 'DMARC=fail', /\bdmarc\s*[=:]\s*fail\b/i);
  add('phishing', 'Reply-To header', /^reply-to\s*:/im);
  add('phishing', 'Punycode/lookalike domain', /xn--|(?:[a-z0-9-]*(?:0|1|l|i)[a-z0-9-]*)\.(?:com|net|org)/i);
  add('phishing', 'Urgent credential request', /verify your account|suspended|password\s+(?:expire|expiration)|wire transfer/i);
  add('phishing', 'Raw IP URL', /https?:\/\/(?:\d{1,3}\.){3}\d{1,3}/i);
  add('phishing', 'URL shortener', /(?:bit\.ly|t\.co|tinyurl\.com|goo\.gl|ow\.ly)\//i);
  add('phishing', 'Suspicious TLD', /https?:\/\/[^/\s]+\.(?:zip|ru|xyz)(?:\/|\b)/i);

  const failedPasswords = (input.match(/failed password/gi) || []).length;
  const authFailures = (input.match(/authentication failure|authentication failed/gi) || []).length;
  if (failedPasswords) signals.auth.push(`Repeated Failed password (${failedPasswords})`);
  add('auth', 'Invalid user', /invalid user/i);
  if (authFailures) signals.auth.push(`Authentication failure (${authFailures})`);
  add('auth', 'sudo misuse', /sudo:\s*(?:pam_unix|.*(?:not allowed|authentication failure|command not allowed))/i);
  add('auth', 'Accepted password after failures', /accepted (?:password|publickey)/i);
  add('auth', 'chmod 777', /chmod\s+777/i);
  add('auth', 'rm -rf', /rm\s+-rf/i);

  add('script', 'Base64 decode', /base64(?:\.b64decode)?(?:\s+-d|\s+)/i);
  add('script', 'atob()', /\batob\s*\(/i);
  add('script', 'FromBase64String', /frombase64string/i);
  add('script', 'Pipe to sh/bash', /\|\s*(?:ba)?sh\b/i);
  add('script', 'eval()', /\beval\s*\(/i);
  add('script', 'exec()', /\bexec\s*\(/i);
  add('script', 'PowerShell encoded', /-enc(?:odedcommand)?\b/i);
  add('script', 'PowerShell no profile', /-nop(?:rofile)?\b/i);
  add('script', 'PowerShell hidden', /-w(?:indowstyle)?\s*hidden/i);
  add('script', 'IEX', /\b(?:iex|invoke-expression)\b/i);
  add('script', 'Download-execute chain', /(?:curl|wget)[^\n|&]*(?:\||&&)[^\n]*(?:sh|bash|iex|powershell)/i);
  add('script', 'Hex escape blob', /\\x[0-9a-f]{2}/i);
  add('script', 'Unicode escape blob', /\\u00[0-9a-f]{2}/i);

  const scores = {
    phishing: signals.phishing.length * 2,
    auth: signals.auth.length * 2 + (failedPasswords > 2 ? 3 : 0),
    script: signals.script.length * 2,
  };
  const category = Object.keys(scores).sort((a, b) => scores[b] - scores[a])[0];
  const score = scores[category];
  if (!score) {
    const lines = input.split(/\r?\n/).filter(Boolean).length;
    return {
      severity: 'LOW RISK',
      category: 'Benign / Unknown Artifact',
      matchedSignals: [],
      summary: `No threat indicators were detected. Scanned ${input.length} characters across ${lines} line${lines === 1 ? '' : 's'}, checking phishing headers, authentication logs, and obfuscated scripts.`,
      mitigation: 'No immediate action is indicated. Continue normal handling and monitor for unexpected changes.',
    };
  }

  const labels = { phishing: 'Phishing / Email Headers', auth: 'Authentication / System Logs', script: 'Obfuscated / Suspicious Script' };
  const details = {
    phishing: ['Email or web text contains authentication failures or deceptive delivery indicators associated with phishing.', 'Quarantine the artifact, verify the sender independently, block malicious domains/IPs, and enforce strict SPF/DKIM/DMARC policy.'],
    auth: ['Authentication activity contains repeated failures or dangerous system-administration patterns.', 'Block or throttle the source, review privileged accounts and sudo activity, and rotate exposed credentials.'],
    script: ['The text contains obfuscation or download-and-execute behavior commonly used by droppers and payloads.', 'Do not execute the content. Isolate affected hosts, preserve evidence, and review process, network, and persistence telemetry.'],
  };
  return {
    severity: score >= 8 ? 'HIGH RISK' : score >= 4 ? 'MEDIUM RISK' : 'LOW RISK',
    category: labels[category],
    matchedSignals: signals[category],
    summary: details[category][0],
    mitigation: details[category][1],
  };
}

export default function ThreatSandbox() {
  const [input, setInput] = useState(samples.phishing);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  function runAnalysis() {
    if (!input.trim()) {
      setResult(null);
      setError('Paste a log, header, or script, or load a sample first.');
      return;
    }
    setError('');
    setResult(analyze(input));
  }

  return (
    <motion.section id="sandbox" className="border-b border-hairline py-10" aria-labelledby="sandbox-title" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}>
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-purple)]">Interactive detector // local heuristic engine</p>
          <h2 id="sandbox-title" className="mt-1 font-display text-3xl font-semibold">AI Security Triage Sandbox</h2>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-hairline pt-4">
        {Object.keys(samples).map((key) => (
          <motion.button key={key} type="button" onClick={() => { setInput(samples[key]); setResult(null); setError(''); }} whileHover={TACTILE_HOVER} whileTap={TACTILE_TAP} transition={SPRING_SNAPPY} className="min-h-11 border border-hairline px-3 font-mono text-[10px] text-bone/70 hover:border-[var(--accent-purple)] hover:text-[var(--accent-purple)]">
            Load {key === 'ssh' ? 'Linux auth' : key === 'script' ? 'obfuscated script' : 'phishing'} sample
          </motion.button>
        ))}
        <motion.button type="button" onClick={() => { setInput(''); setResult(null); setError(''); }} whileHover={TACTILE_HOVER} whileTap={TACTILE_TAP} transition={SPRING_SNAPPY} className="min-h-11 px-3 font-mono text-[10px] text-bone/70"><RotateCcw aria-hidden="true" size={13} className="mr-1 inline" /> Clear</motion.button>
      </div>
      <div className="mt-4 grid border border-hairline md:grid-cols-[1fr_260px]">
        <div className="border-b border-hairline p-4 md:border-b-0 md:border-r">
          <label htmlFor="security-input" className="mb-2 block font-mono text-[10px] uppercase text-bone/70">Security artifact</label>
          <textarea id="security-input" value={input} onChange={(event) => { setInput(event.target.value); setResult(null); setError(''); }} rows={12} className="min-h-[240px] w-full resize-none bg-obsidian p-3 font-mono text-xs leading-5 outline-none" placeholder="Paste email headers, auth logs, or a suspicious script…" />
          {error && <p role="alert" className="mt-2 text-sm text-[var(--accent-purple)]">{error}</p>}
          <motion.button type="button" onClick={runAnalysis} whileHover={TACTILE_HOVER} whileTap={TACTILE_TAP} transition={SPRING_SNAPPY} className="mt-3 flex min-h-11 items-center gap-2 bg-[var(--accent-purple)] px-4 font-mono text-[11px] font-bold text-obsidian">
            <Play aria-hidden="true" size={14} /> Run threat analysis
          </motion.button>
        </div>
        <div className="p-4 font-mono text-[11px]" aria-live="polite">
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div key="analysis-output" layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={PANEL_TRANSITION}>
              <p className="text-bone/70">THREAT ASSESSMENT</p>
              <p className="mt-2 text-sm text-[var(--accent-purple)]">{result.severity}</p>
              <p className="mt-5 text-bone/70">DETECTED</p>
              <p className="mt-1 text-bone/80">{result.category}</p>
              {result.matchedSignals.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {result.matchedSignals.map((signal) => (
                    <span key={signal} className="border border-[var(--accent-purple)]/50 px-2 py-1 text-[9px] text-[var(--accent-purple)]">{signal}</span>
                  ))}
                </div>
              )}
              <p className="mt-5 text-bone/70">SUMMARY</p>
              <p className="mt-1 leading-5 text-bone/70">{result.summary}</p>
              <p className="mt-5 text-bone/70">MITIGATION</p>
              <p className="mt-1 leading-5 text-bone/70">{result.mitigation}</p>
              </motion.div>
            ) : <motion.p key="awaiting-output" layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={PANEL_TRANSITION} className="text-bone/70">Awaiting artifact…</motion.p>}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
