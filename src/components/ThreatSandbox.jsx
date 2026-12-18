import { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';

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
  const lower = input.toLowerCase();
  if (lower.includes('spf=fail') || lower.includes('return-path') || lower.includes('reply-to')) {
    return {
      risk: 'HIGH RISK',
      type: 'Email Header / Phishing Artifact',
      summary: 'This email exhibits classic domain spoofing indicators. SPF and DMARC failed and the Reply-To routes to an external lookalike domain.',
      findings: ['Authentication-Results shows spf=fail and dmarc=fail.', 'Reply-To domain mismatches the visible From header.', 'Embedded link uses a raw IP address instead of an official TLS domain.'],
      mitigation: 'Quarantine the message, block the originating relay, and enforce strict DMARC policy.',
    };
  }
  if (lower.includes('failed password') || lower.includes('sshd')) {
    return {
      risk: 'MEDIUM RISK',
      type: 'Linux /var/log/auth.log',
      summary: 'Automated SSH brute-force activity is detected against privileged accounts from an external IP.',
      findings: ['Multiple rapid failed SSH attempts target root and invalid user admin.', 'High-port ephemeral connections indicate automated tooling.', 'A separate public-key login appears from the internal 10.0.14.22 subnet.'],
      mitigation: 'Block the source through UFW/iptables, disable PermitRootLogin, and enable Fail2Ban.',
    };
  }
  return {
    risk: 'HIGH RISK',
    type: 'Obfuscated Code / Script',
    summary: 'The snippet decodes a Base64 payload and passes it to a system shell—a common dropper and defense-evasion pattern.',
    findings: ['base64.b64decode() hides execution strings.', 'subprocess.Popen(..., shell=True) enables arbitrary command execution.', 'Decoded content invokes an encoded command process.'],
    mitigation: 'Stop execution, isolate the host if executed, and audit the parent process tree.',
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
    <section id="sandbox" className="border-b border-hairline py-10" aria-labelledby="sandbox-title">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald">Interactive detector // local heuristic engine</p>
          <h2 id="sandbox-title" className="mt-1 font-display text-3xl font-semibold">AI Security Triage Sandbox</h2>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-hairline pt-4">
        {Object.keys(samples).map((key) => (
          <button key={key} type="button" onClick={() => { setInput(samples[key]); setResult(null); setError(''); }} className="min-h-11 border border-hairline px-3 font-mono text-[10px] text-bone/70 hover:border-amber hover:text-amber active:translate-y-px">
            Load {key === 'ssh' ? 'Linux auth' : key === 'script' ? 'obfuscated script' : 'phishing'} sample
          </button>
        ))}
        <button type="button" onClick={() => { setInput(''); setResult(null); setError(''); }} className="min-h-11 px-3 font-mono text-[10px] text-bone/70 active:translate-y-px"><RotateCcw aria-hidden="true" size={13} className="mr-1 inline" /> Clear</button>
      </div>
      <div className="mt-4 grid border border-hairline md:grid-cols-[1fr_260px]">
        <div className="border-b border-hairline p-4 md:border-b-0 md:border-r">
          <label htmlFor="security-input" className="mb-2 block font-mono text-[10px] uppercase text-bone/70">Security artifact</label>
          <textarea id="security-input" value={input} onChange={(event) => setInput(event.target.value)} rows={8} className="w-full resize-y bg-obsidian p-3 font-mono text-xs leading-5 outline-none" placeholder="Paste email headers, auth logs, or a suspicious script…" />
          {error && <p role="alert" className="mt-2 text-sm text-amber">{error}</p>}
          <button type="button" onClick={runAnalysis} className="mt-3 flex min-h-11 items-center gap-2 bg-amber px-4 font-mono text-[11px] font-bold text-obsidian active:translate-y-px">
            <Play aria-hidden="true" size={14} /> Run threat analysis
          </button>
        </div>
        <div className="p-4 font-mono text-[11px]" aria-live="polite">
          {result ? (
            <>
              <p className="text-bone/70">THREAT ASSESSMENT</p>
              <p className={`mt-2 text-sm ${result.risk === 'HIGH RISK' ? 'text-amber' : 'text-emerald'}`}>{result.risk}</p>
              <p className="mt-5 text-bone/70">DETECTED</p>
              <p className="mt-1 text-bone/80">{result.type}</p>
              <p className="mt-5 text-bone/70">SUMMARY</p>
              <p className="mt-1 leading-5 text-bone/70">{result.summary}</p>
              <p className="mt-5 text-bone/70">MITIGATION</p>
              <p className="mt-1 leading-5 text-bone/70">{result.mitigation}</p>
            </>
          ) : <p className="text-bone/70">Awaiting artifact…</p>}
        </div>
      </div>
    </section>
  );
}
