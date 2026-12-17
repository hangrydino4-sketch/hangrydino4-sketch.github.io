import { useState } from 'react';
import { Play } from 'lucide-react';

const samples = {
  ssh: 'Dec 10 04:11:06 bastion sshd[102]: Failed password for root from 185.220.101.44 port 44122 ssh2',
  safe: 'Dec 10 04:12:10 bastion sshd[103]: Accepted password for deploy from 192.168.1.20 port 51022 ssh2',
};

export default function ThreatSandbox() {
  const [input, setInput] = useState(samples.ssh);
  const [result, setResult] = useState(null);

  function analyze() {
    const ip = input.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/)?.[0];
    const privateIp = ip && (/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip));
    const failed = /failed password|invalid user/i.test(input);
    setResult({
      ip: ip || 'N/A',
      verdict: privateIp ? 'GUARDRAIL HOLD' : failed ? 'SUSPICIOUS' : 'BENIGN',
      action: privateIp ? 'Block denied by RFC 1918 policy' : failed ? 'Recommend UFW review' : 'No action',
    });
  }

  return (
    <section id="sandbox" className="border-b border-hairline py-10">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald">Interactive detector</p>
          <h2 className="mt-1 font-display text-3xl font-semibold">Threat Sandbox</h2>
        </div>
        <button onClick={() => setInput(samples.safe)} className="font-mono text-[10px] text-bone/50 hover:text-amber">LOAD SAFE SAMPLE</button>
      </div>
      <div className="grid border border-hairline md:grid-cols-[1fr_220px]">
        <div className="border-b border-hairline p-4 md:border-b-0 md:border-r">
          <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={5} className="w-full resize-none bg-transparent font-mono text-xs leading-5 outline-none" aria-label="Security event log" />
          <button onClick={analyze} className="mt-3 flex items-center gap-2 bg-amber px-3 py-2 font-mono text-[11px] font-bold text-obsidian">
            <Play size={13} /> ANALYZE EVENT
          </button>
        </div>
        <div className="p-4 font-mono text-[11px]">
          {result ? (
            <>
              <p className="text-bone/45">VERDICT</p>
              <p className={`mt-2 text-sm ${result.verdict === 'SUSPICIOUS' ? 'text-amber' : result.verdict === 'BENIGN' ? 'text-emerald' : 'text-bone'}`}>{result.verdict}</p>
              <p className="mt-5 text-bone/45">TARGET</p><p className="mt-1">{result.ip}</p>
              <p className="mt-5 text-bone/45">ACTION</p><p className="mt-1 text-bone/70">{result.action}</p>
            </>
          ) : <p className="text-bone/35">Awaiting event…</p>}
        </div>
      </div>
    </section>
  );
}
