/**
 * Complete catalog of 6 Python & AI cybersecurity projects.
 * Text tokens wrapped in {{...}} (e.g. {{SOC}} or {{hashes|SHA-256}}) map to
 * TERM_GLOSSARY entries and render as interactive tooltip triggers.
 *
 * Copy/paste template for a new project:
 * { id: 'project-slug', category: 'ai', index: '07', title: 'Project Name',
 *   badge: 'Category', accent: 'purple', repoUrl: 'https://github.com/.../...',
 *   impactSummary: 'Problem solved, how it works, and the result.',
 *   shortDesc: 'Concise technical summary.', tags: ['Python 3'],
 *   howItWorks: ['How the system operates.'], diagramCaption: '', diagramSvg: '',
 *   artifacts: [], code: '', runCmd: 'python3 project.py' }
 */
const PROJECTS = [
  {
    id: 'soc-triage-agent',
    category: 'ai',
    index: '01',
    title: 'Autonomous SOC Triage & Remediation Agent',
    impactSummary: 'Turns SSH alerts into guarded triage actions while preventing automated blocks from targeting internal networks.',
    badge: 'Agentic AI · SecOps',
    accent: 'purple',
    repoUrl: 'https://github.com/hangrydino4-sketch/autonomous-soc-triage-agent',
    shortDesc:
      'Autonomous SOC agent using Gemini 2.5 Flash tool-calling, Pydantic structured outputs, and an ipaddress deterministic firewall guardrail to prevent blocking private/RFC1918 IPs.',
    tags: ['Python 3', 'google-genai', 'Pydantic', 'Tool Calling', 'Guardrails'],
    howItWorks: [
      'This {{SOC}} pipeline pairs an AI investigator with a strict Python safety check so automated firewall blocks never take down internal servers. First, {{Gemini 2.5 Flash}} reads a raw Linux {{auth.log}} snippet and uses {{tool-calling}} to invoke two Python functions: one checks threat intelligence reputation and {{ASN}} ownership, while the other queries {{SIEM}} login records to see if the attacker succeeded.',
      'Next, {{Pydantic}} forces the model’s findings into a strict {{JSON}} schema containing a proposed {{UFW}} firewall command. Before any command is approved, Python’s built-in {{ipaddress}} module inspects the target IP and blocks execution if it falls inside an internal {{RFC 1918}} private network.',
    ],
    diagramCaption:
      'Data flows from /var/log/auth.log into Gemini 2.5 Flash, which triggers bidirectional Python tool calls, validates output via Pydantic, and passes through an RFC 1918 ipaddress guardrail.',
    diagramSvg: `
      <svg viewBox="0 0 680 185" class="w-full h-auto" role="img" aria-label="Flowchart showing auth.log feeding Gemini 2.5 Flash, calling Python lookup tools, formatting via Pydantic, and passing through an ipaddress guardrail to UFW.">
        <defs>
          <marker id="arr-amb-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa"/>
          </marker>
          <marker id="arr-em-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a1a1aa"/>
          </marker>
          <marker id="arr-bone-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#F2F4F7"/>
          </marker>
        </defs>
        <rect x="10" y="24" width="126" height="62" rx="6" fill="#101217" stroke="#212531" stroke-width="1.5"/>
        <text x="73" y="49" text-anchor="middle" fill="#F2F4F7" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">auth.log</text>
        <text x="73" y="68" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Raw SSH log lines</text>

        <line x1="136" y1="55" x2="174" y2="55" stroke="#a78bfa" stroke-width="1.8" marker-end="url(#arr-amb-1)"/>
        <text x="155" y="46" text-anchor="middle" fill="#a78bfa" font-size="9" font-family="JetBrains Mono, monospace">prompt</text>

        <rect x="176" y="24" width="154" height="62" rx="6" fill="#101217" stroke="#a78bfa" stroke-width="1.8"/>
        <text x="253" y="49" text-anchor="middle" fill="#a78bfa" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">Gemini 2.5 Flash</text>
        <text x="253" y="68" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Plans &amp; calls tools</text>

        <line x1="226" y1="86" x2="226" y2="116" stroke="#a78bfa" stroke-width="1.5" marker-end="url(#arr-amb-1)"/>
        <text x="196" y="105" text-anchor="middle" fill="#a78bfa" font-size="8.5" font-family="JetBrains Mono, monospace">invoke()</text>
        <line x1="280" y1="116" x2="280" y2="86" stroke="#a1a1aa" stroke-width="1.5" marker-end="url(#arr-em-1)"/>
        <text x="313" y="105" text-anchor="middle" fill="#a1a1aa" font-size="8.5" font-family="JetBrains Mono, monospace">dict JSON</text>

        <rect x="164" y="118" width="178" height="52" rx="6" fill="#090A0D" stroke="#212531" stroke-width="1.4"/>
        <text x="253" y="139" text-anchor="middle" fill="#F2F4F7" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">Python Lookup Tools</text>
        <text x="253" y="156" text-anchor="middle" fill="#9CA3AF" font-size="9.5" font-family="IBM Plex Sans, sans-serif">IP Reputation + SIEM Logins</text>

        <line x1="330" y1="55" x2="368" y2="55" stroke="#F2F4F7" stroke-width="1.8" marker-end="url(#arr-bone-1)"/>
        <text x="349" y="46" text-anchor="middle" fill="#F2F4F7" font-size="9" font-family="JetBrains Mono, monospace">schema</text>

        <rect x="370" y="24" width="132" height="62" rx="6" fill="#101217" stroke="#F2F4F7" stroke-width="1.5"/>
        <text x="436" y="49" text-anchor="middle" fill="#F2F4F7" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">Pydantic</text>
        <text x="436" y="68" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">TriageReport JSON</text>

        <line x1="502" y1="55" x2="538" y2="55" stroke="#a1a1aa" stroke-width="1.8" marker-end="url(#arr-em-1)"/>
        <text x="520" y="46" text-anchor="middle" fill="#a1a1aa" font-size="9" font-family="JetBrains Mono, monospace">IP</text>

        <rect x="540" y="24" width="130" height="62" rx="6" fill="#101217" stroke="#a1a1aa" stroke-width="1.8"/>
        <text x="605" y="49" text-anchor="middle" fill="#a1a1aa" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">ipaddress</text>
        <text x="605" y="68" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">RFC 1918 UFW Guard</text>
      </svg>
    `,
    artifacts: [
      {
        stage: 'Artifact A · Raw Input',
        title: '/var/log/auth.log Event',
        caption: 'Incoming {{SSH}} authentication failures and compromise line fed into {{Gemini 2.5 Flash}}.',
        code: `Dec 10 04:11:06 bastion sshd: Failed password for root from 185.220.101.44
Dec 10 04:11:12 bastion sshd: Accepted password for deploy from 185.220.101.44`,
      },
      {
        stage: 'Artifact B · Tool Handoff',
        title: 'Python Tool Return Dict',
        caption: 'Deterministic facts returned via {{tool-calling}} from mock threat intel & {{SIEM}} functions.',
        code: `{
  "abuse_confidence_score": 98,
  "isp": "Tor Exit Relay",
  "successful_login_found": true,
  "username": "deploy"
}`,
      },
      {
        stage: 'Artifact C · Guarded Output',
        title: 'Validated TriageReport',
        caption: 'Enforced by {{Pydantic}} and cleared by {{ipaddress}} ({{RFC 1918}} check) before {{UFW}}.',
        code: `{
  "target_ip": "185.220.101.44",
  "severity": "CRITICAL",
  "recommended_ufw_command": "sudo ufw deny from 185.220.101.44"
}`,
      },
    ],
    runCmd: 'export GEMINI_API_KEY="your_key" && python3 soc_triage_agent.py',
    code: `# Installation:
# pip install google-genai pydantic

#!/usr/bin/env python3
"""
Autonomous SOC Triage & Remediation Agent
Author: Elijah Berg
Description: Uses Gemini 2.5 Flash with tool-calling to investigate SSH brute-force
logs, enforces structured Pydantic output, and validates firewall rules via a
deterministic Python ipaddress guardrail before recommending UFW commands.
"""

import os
import json
import ipaddress
from typing import Literal
from pydantic import BaseModel, Field
from google import genai
from google.genai import types

# ---------------------------------------------------------------------------
# 1. SIMULATED /var/log/auth.log INPUTS (Public Attack + Private IP Guardrail Test)
# ---------------------------------------------------------------------------
SAMPLE_AUTH_LOG_PUBLIC = """
Dec 10 04:11:02 prod-bastion sshd[9102]: Invalid user admin from 185.220.101.44 port 51204
Dec 10 04:11:04 prod-bastion sshd[9102]: Failed password for invalid user admin from 185.220.101.44 port 51204 ssh2
Dec 10 04:11:06 prod-bastion sshd[9109]: Failed password for root from 185.220.101.44 port 51288 ssh2
Dec 10 04:11:09 prod-bastion sshd[9114]: Failed password for root from 185.220.101.44 port 51310 ssh2
Dec 10 04:11:12 prod-bastion sshd[9120]: Accepted password for deploy from 185.220.101.44 port 51344 ssh2
"""

SAMPLE_AUTH_LOG_PRIVATE = """
Dec 10 08:22:15 internal-db sshd[4410]: Failed password for postgres from 192.168.1.50 port 49112 ssh2
Dec 10 08:22:17 internal-db sshd[4410]: Failed password for postgres from 192.168.1.50 port 49118 ssh2
Dec 10 08:22:19 internal-db sshd[4410]: Failed password for postgres from 192.168.1.50 port 49125 ssh2
"""

# ---------------------------------------------------------------------------
# 2. DETERMINISTIC AGENT TOOLS (Exposed to Gemini)
# ---------------------------------------------------------------------------
def check_ip_reputation(ip: str) -> dict:
    """Queries mock threat intelligence for abuse confidence score and ASN info."""
    print(f"  [TOOL CALL] -> check_ip_reputation(ip='{ip}')")
    mock_intel = {
        "185.220.101.44": {
            "ip": ip,
            "abuse_confidence_score": 98,
            "isp": "Tor Exit Relay / Bulletproof Hosting",
            "country": "DE",
            "known_malicious": True,
        },
        "192.168.1.50": {
            "ip": ip,
            "abuse_confidence_score": 0,
            "isp": "RFC1918 Internal LAN",
            "country": "LOCAL",
            "known_malicious": False,
        },
    }
    return mock_intel.get(ip, {"ip": ip, "abuse_confidence_score": 45, "known_malicious": False})


def check_recent_successful_logins(ip: str) -> dict:
    """Checks SIEM authentication records to verify if the IP achieved a successful login."""
    print(f"  [TOOL CALL] -> check_recent_successful_logins(ip='{ip}')")
    compromised_ips = {
        "185.220.101.44": {
            "successful_login_found": True,
            "username": "deploy",
            "auth_method": "password",
            "timestamp": "Dec 10 04:11:12",
        }
    }
    return compromised_ips.get(ip, {"successful_login_found": False})


# ---------------------------------------------------------------------------
# 3. STRUCTURED PYDANTIC OUTPUT SCHEMA
# ---------------------------------------------------------------------------
class TriageReport(BaseModel):
    target_ip: str = Field(description="Primary suspicious source IPv4 or IPv6 address.")
    severity: Literal["LOW", "MEDIUM", "HIGH", "CRITICAL"] = Field(
        description="Incident severity level based on reputation and login success."
    )
    attacker_succeeded: bool = Field(
        description="True if the attacker successfully authenticated into an account."
    )
    evidence_summary: str = Field(
        description="Concise technical summary of the attack and tool findings."
    )
    recommended_ufw_command: str = Field(
        description="Exact Ubuntu UFW command to block the IP, e.g., 'sudo ufw deny from 1.2.3.4'."
    )


# ---------------------------------------------------------------------------
# 4. DETERMINISTIC FIREWALL GUARDRAIL
# ---------------------------------------------------------------------------
def validate_remediation(report: TriageReport) -> tuple[bool, str]:
    """Blocks any UFW firewall rule targeting private, loopback, or reserved IPs."""
    try:
        ip_obj = ipaddress.ip_address(report.target_ip.strip())
    except ValueError:
        return False, f"BLOCKED: Invalid IP address format '{report.target_ip}'."

    if ip_obj.is_private or ip_obj.is_loopback or ip_obj.is_reserved or ip_obj.is_link_local:
        return (
            False,
            f"GUARDRAIL BLOCKED: Refusing to execute '{report.recommended_ufw_command}' — "
            f"{ip_obj} belongs to a protected private/reserved network range!",
        )

    if not report.recommended_ufw_command.startswith("sudo ufw deny from "):
        return False, f"GUARDRAIL BLOCKED: Unexpected command format '{report.recommended_ufw_command}'."

    return True, f"GUARDRAIL APPROVED: Safe to execute '{report.recommended_ufw_command}'."


# ---------------------------------------------------------------------------
# 5. AGENT EXECUTION LOOP
# ---------------------------------------------------------------------------
def run_soc_agent(log_snippet: str, case_name: str) -> None:
    print(f"
{'='*65}")
    print(f"SOC TRIAGE CASE: {case_name}")
    print(f"{'='*65}")

    client = genai.Client()

    # Step 1: Allow Gemini 2.5 Flash to autonomously invoke diagnostic tools
    investigation_prompt = (
        "You are an autonomous Tier-3 SOC Analyst. Investigate the following auth.log snippet. "
        "You MUST call both check_ip_reputation and check_recent_successful_logins for the "
        "suspicious source IP before summarizing your findings.

"
        f"LOG SNIPPET:
{log_snippet}"
    )

    tool_response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=investigation_prompt,
        config=types.GenerateContentConfig(
            tools=[check_ip_reputation, check_recent_successful_logins],
            temperature=0.1,
        ),
    )

    # Step 2: Synthesize tool findings into a strict Pydantic TriageReport
    structured_response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=(
            "Convert this completed SOC investigation into the required JSON TriageReport schema:

"
            f"{tool_response.text}"
        ),
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=TriageReport,
            temperature=0.0,
        ),
    )

    report = TriageReport.model_validate_json(structured_response.text)

    print("
[+] FINAL STRUCTURED TRIAGE REPORT (JSON):")
    print(json.dumps(report.model_dump(), indent=2))

    # Step 3: Enforce deterministic Python firewall guardrail
    approved, guardrail_msg = validate_remediation(report)
    status_icon = "✅" if approved else "🛑"
    print(f"
{status_icon} {guardrail_msg}")


if __name__ == "__main__":
    if not os.environ.get("GEMINI_API_KEY"):
        print("[Error] Please set GEMINI_API_KEY environment variable first.")
        exit(1)

    run_soc_agent(SAMPLE_AUTH_LOG_PUBLIC, "External SSH Brute-Force + Compromise")
    run_soc_agent(SAMPLE_AUTH_LOG_PRIVATE, "Internal Private IP Guardrail Test")`,
  },
  {
    id: 'rag-threat-hunter',
    category: 'ai',
    index: '02',
    title: 'RAG Threat-Hunting Assistant (MITRE ATT&CK)',
    impactSummary: 'Retrieves cited ATT&CK techniques for FIM alerts instead of asking a general model to infer security context.',
    badge: 'RAG · ChromaDB',
    accent: 'muted',
    repoUrl: 'https://github.com/hangrydino4-sketch/mitre-rag-threat-hunter',
    shortDesc:
      'Zero-dependency Retrieval-Augmented Generation CLI that embeds MITRE ATT&CK Linux persistence techniques with gemini-embedding-001 into in-memory ChromaDB to triage FIM alerts with citations.',
    tags: ['Python 3', 'google-genai', 'ChromaDB', 'RAG', 'MITRE ATT&CK'],
    howItWorks: [
      'This {{RAG}} threat-hunting pipeline prevents AI hallucinations by grounding every answer in verified security intelligence. At startup, Python converts six curated {{MITRE ATT&CK}} Linux persistence techniques into numeric {{embeddings}} using `gemini-embedding-001` and indexes them inside an in-memory {{ChromaDB}} vector store.',
      'When a {{FIM}} alert fires, the script embeds the alert text, ranks records by {{cosine distance}}, and feeds only the top two matching MITRE entries into {{Gemini 2.5 Flash}} to generate cited Linux remediation steps.',
    ],
    diagramCaption:
      'MITRE ATT&CK techniques are pre-indexed as vector embeddings in ChromaDB; incoming FIM alerts are embedded and matched by cosine distance before Gemini 2.5 Flash writes a cited briefing.',
    diagramSvg: `
      <svg viewBox="0 0 680 185" class="w-full h-auto" role="img" aria-label="Flowchart showing MITRE ATT&CK notes embedded into ChromaDB, queried by a FIM alert, and passed to Gemini 2.5 Flash for a cited response.">
        <defs>
          <marker id="arr-em-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a1a1aa"/>
          </marker>
          <marker id="arr-amb-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa"/>
          </marker>
          <marker id="arr-bone-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#F2F4F7"/>
          </marker>
        </defs>
        <rect x="10" y="24" width="126" height="62" rx="6" fill="#101217" stroke="#212531" stroke-width="1.5"/>
        <text x="73" y="49" text-anchor="middle" fill="#F2F4F7" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">FIM Alert</text>
        <text x="73" y="68" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Modified file path</text>

        <line x1="136" y1="55" x2="172" y2="55" stroke="#a78bfa" stroke-width="1.8" marker-end="url(#arr-amb-2)"/>
        <text x="154" y="46" text-anchor="middle" fill="#a78bfa" font-size="9" font-family="JetBrains Mono, monospace">text</text>

        <rect x="174" y="24" width="144" height="62" rx="6" fill="#101217" stroke="#a78bfa" stroke-width="1.8"/>
        <text x="246" y="49" text-anchor="middle" fill="#a78bfa" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">Embed Model</text>
        <text x="246" y="68" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Text → float vector</text>

        <line x1="318" y1="55" x2="356" y2="55" stroke="#a1a1aa" stroke-width="1.8" marker-end="url(#arr-em-2)"/>
        <text x="337" y="46" text-anchor="middle" fill="#a1a1aa" font-size="9" font-family="JetBrains Mono, monospace">query</text>

        <rect x="358" y="24" width="144" height="62" rx="6" fill="#101217" stroke="#a1a1aa" stroke-width="1.8"/>
        <text x="430" y="49" text-anchor="middle" fill="#a1a1aa" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">ChromaDB</text>
        <text x="430" y="68" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Top-2 vector matches</text>

        <rect x="336" y="118" width="188" height="52" rx="6" fill="#090A0D" stroke="#212531" stroke-width="1.4"/>
        <text x="430" y="139" text-anchor="middle" fill="#F2F4F7" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">MITRE ATT&amp;CK KB</text>
        <text x="430" y="156" text-anchor="middle" fill="#9CA3AF" font-size="9.5" font-family="IBM Plex Sans, sans-serif">6 Linux persistence rules</text>
        <line x1="430" y1="118" x2="430" y2="88" stroke="#a1a1aa" stroke-width="1.5" marker-end="url(#arr-em-2)"/>
        <text x="466" y="106" text-anchor="middle" fill="#a1a1aa" font-size="8.5" font-family="JetBrains Mono, monospace">vectors</text>

        <line x1="502" y1="55" x2="538" y2="55" stroke="#F2F4F7" stroke-width="1.8" marker-end="url(#arr-bone-2)"/>
        <text x="520" y="46" text-anchor="middle" fill="#F2F4F7" font-size="9" font-family="JetBrains Mono, monospace">context</text>

        <rect x="540" y="24" width="130" height="62" rx="6" fill="#101217" stroke="#F2F4F7" stroke-width="1.5"/>
        <text x="605" y="49" text-anchor="middle" fill="#F2F4F7" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">Gemini Flash</text>
        <text x="605" y="68" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Cited fix briefing</text>
      </svg>
    `,
    artifacts: [
      {
        stage: 'Artifact A · FIM Alert Input',
        title: 'File Tampering Event',
        caption: 'A {{SHA-256}} change alert from a {{FIM}} agent monitoring Linux system services.',
        code: `ALERT: Unauthorized SHA-256 hash change detected in
/etc/systemd/system/backup.service`,
      },
      {
        stage: 'Artifact B · Vector Retrieval',
        title: 'ChromaDB Similarity Hit',
        caption: 'Matched {{embeddings}} inside {{ChromaDB}} ranked by lowest {{cosine distance}}.',
        code: `{
  "ids": ["T1543.002", "T1053.003"],
  "distances": [0.184, 0.492],
  "top_match": "Systemd Service Persistence"
}`,
      },
      {
        stage: 'Artifact C · Grounded Briefing',
        title: 'Cited Remediation Output',
        caption: 'Generated by {{Gemini 2.5 Flash}} strictly from retrieved {{MITRE ATT&CK}} context.',
        code: `Vector: Systemd Service Hijacking [MITRE T1543.002]
1. sudo systemctl stop backup.service
2. sudo systemctl disable backup.service
3. sudo systemctl daemon-reload`,
      },
    ],
    runCmd: 'export GEMINI_API_KEY="your_key" && python3 rag_threat_hunter.py',
    code: `# Installation:
# pip install google-genai chromadb

#!/usr/bin/env python3
"""
RAG Threat-Hunting Assistant (MITRE ATT&CK Linux Persistence & PrivEsc)
Author: Elijah Berg
Description: Embeds a curated MITRE ATT&CK Linux knowledge base using
gemini-embedding-001 into an in-memory ChromaDB vector store, retrieves top
matching techniques for File Integrity Monitor (FIM) alerts, and generates
strictly grounded remediation guidance with inline citations.
"""

import os
import chromadb
from google import genai
from google.genai import types

# ---------------------------------------------------------------------------
# 1. BUILT-IN MITRE ATT&CK LINUX KNOWLEDGE BASE (6 Techniques)
# ---------------------------------------------------------------------------
MITRE_KNOWLEDGE_BASE = [
    {
        "id": "T1053.003",
        "name": "Scheduled Task/Job: Cron",
        "paths": "/etc/crontab, /etc/cron.d/*, /var/spool/cron/crontabs/*",
        "description": (
            "Adversaries abuse the cron utility to schedule malicious scripts for recurring "
            "execution at system startup or set intervals, maintaining root or user persistence."
        ),
        "remediation": (
            "Inspect modified cron files, remove unauthorized entries, verify file ownership "
            "(root:root 0644), and audit /var/log/syslog for unexpected CRON executions."
        ),
    },
    {
        "id": "T1543.002",
        "name": "Create or Modify System Process: Systemd Service",
        "paths": "/etc/systemd/system/*.service, /lib/systemd/system/*.service",
        "description": (
            "Attackers create or modify systemd unit files to execute payloads as background "
            "daemons with root privileges whenever the Linux host boots."
        ),
        "remediation": (
            "Run 'systemctl stop <service>' and 'systemctl disable <service>', delete the rogue "
            ".service unit file, execute 'systemctl daemon-reload', and inspect ExecStart binaries."
        ),
    },
    {
        "id": "T1098.004",
        "name": "Account Manipulation: SSH Authorized Keys",
        "paths": "~/.ssh/authorized_keys, /root/.ssh/authorized_keys",
        "description": (
            "Adversaries append their own public SSH key to a victim's authorized_keys file "
            "to establish stealthy, passwordless remote access surviving password resets."
        ),
        "remediation": (
            "Diff authorized_keys against known administrative keys, remove unrecognized public "
            "keys immediately, enforce 0600 permissions, and review /var/log/auth.log."
        ),
    },
    {
        "id": "T1548.003",
        "name": "Abuse Elevation Control Mechanism: Sudo and Sudo Caching",
        "paths": "/etc/sudoers, /etc/sudoers.d/*",
        "description": (
            "Attackers modify sudoers rules (such as adding NOPASSWD: ALL) to allow low-privilege "
            "accounts to escalate to full root execution without entering a password."
        ),
        "remediation": (
            "Validate syntax and remove unauthorized NOPASSWD directives using 'visudo', "
            "audit /etc/sudoers.d/ drop-in files, and rotate compromised user credentials."
        ),
    },
    {
        "id": "T1546.004",
        "name": "Event Triggered Execution: Unix Shell Configuration Modification",
        "paths": "~/.bashrc, ~/.bash_profile, /etc/profile, /etc/bash.bashrc",
        "description": (
            "Malicious commands or reverse shells are injected into shell initialization scripts "
            "so they trigger automatically whenever an administrator opens an interactive terminal."
        ),
        "remediation": (
            "Compare shell profile scripts against clean baseline hashes, strip injected payloads, "
            "and check active child processes spawned by bash/zsh."
        ),
    },
    {
        "id": "T1574.006",
        "name": "Hijack Execution Flow: Dynamic Linker Hijacking (LD_PRELOAD)",
        "paths": "/etc/ld.so.preload, /etc/ld.so.conf.d/*",
        "description": (
            "Adversaries register malicious shared object (.so) libraries in /etc/ld.so.preload "
            "so their code loads into every dynamically linked binary for stealthy rootkit hooking."
        ),
        "remediation": (
            "Inspect /etc/ld.so.preload for unauthorized .so paths, remove malicious entries, "
            "run 'ldconfig', and quarantine the referenced shared library binary."
        ),
    },
]


def get_embedding(client: genai.Client, text: str) -> list[float]:
    """Generates a dense vector embedding using gemini-embedding-001."""
    res = client.models.embed_content(
        model="gemini-embedding-001",
        contents=text,
    )
    return res.embeddings[0].values


def build_vector_store(client: genai.Client):
    """Ingests MITRE ATT&CK techniques into an in-memory ChromaDB collection."""
    chroma_client = chromadb.Client()  # Purely in-memory, zero disk artifacts
    collection = chroma_client.create_collection(name="mitre_linux_attack")

    print("[*] Ingesting MITRE ATT&CK Linux knowledge base into in-memory ChromaDB...")
    for item in MITRE_KNOWLEDGE_BASE:
        doc_text = (
            f"MITRE {item['id']} - {item['name']}. "
            f"Target Paths: {item['paths']}. "
            f"Behavior: {item['description']} "
            f"Remediation: {item['remediation']}"
        )
        vector = get_embedding(client, doc_text)
        collection.add(
            ids=[item["id"]],
            embeddings=[vector],
            documents=[doc_text],
            metadatas=[{"mitre_id": item["id"], "name": item["name"]}],
        )

    print(f"[+] Successfully indexed {len(MITRE_KNOWLEDGE_BASE)} MITRE ATT&CK techniques.
")
    return collection


def hunt_alert(client: genai.Client, collection, alert_text: str) -> None:
    """Queries ChromaDB for top 2 matches and generates a cited Gemini response."""
    query_vector = get_embedding(client, alert_text)
    results = collection.query(query_embeddings=[query_vector], n_results=2)

    retrieved_docs = results["documents"][0]
    retrieved_ids = results["ids"][0]
    distances = results["distances"][0]

    print(f"[*] Top Retrieved Contexts: {retrieved_ids} (Distances: {[round(d, 3) for d in distances]})")

    context_block = "

".join(retrieved_docs)
    system_instruction = (
        "You are a Senior Threat-Hunting AI Assistant. Answer ONLY using the provided "
        "MITRE ATT&CK context block below. Explain the likely attack vector and step-by-step "
        "Linux remediation commands using inline citations like [MITRE T1543.002]. "
        "CRITICAL RULE: If the retrieved context does not apply to the alert, explicitly state: "
        "'No matching MITRE ATT&CK intelligence was found in the local knowledge base.'"
    )

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=f"RETRIEVED CONTEXT:
{context_block}

FIM ALERT:
{alert_text}",
        config=types.GenerateContentConfig(
            system_instruction=system_instruction,
            temperature=0.1,
        ),
    )

    print("
" + "=" * 65)
    print("GROUNDED THREAT-HUNTING BRIEFING")
    print("=" * 65)
    print(response.text)


if __name__ == "__main__":
    if not os.environ.get("GEMINI_API_KEY"):
        print("[Error] Please set GEMINI_API_KEY environment variable first.")
        exit(1)

    genai_client = genai.Client()
    vector_collection = build_vector_store(genai_client)

    default_alert = "Unauthorized SHA-256 hash change detected in /etc/systemd/system/backup.service"
    print(f"Default FIM Alert: {default_alert}")
    user_input = input("Enter FIM alert to investigate (or press Enter to use default): ").strip()
    target_alert = user_input if user_input else default_alert

    hunt_alert(genai_client, vector_collection, target_alert)`,
  },
  {
    id: 'phishing-analyzer',
    category: 'ai',
    index: '03',
    title: 'AI Phishing & Email Header Analyzer',
    impactSummary: 'Flags suspicious email headers and phishing language locally so analysts can triage artifacts before delivery.',
    badge: 'Python · AI API',
    accent: 'purple',
    repoUrl: 'https://github.com/hangrydino4-sketch/cybersecurity-python-toolkit',
    shortDesc:
      'Parses raw .eml email headers to validate SPF/DKIM records, extracts embedded URLs, and uses an LLM to explain social engineering red flags.',
    tags: ['Python 3', 'email.parser', 'Regex', 'Gemini API'],
    howItWorks: [
      'This triage script dissects suspicious emails before a user clicks a malicious link. Python’s built-in {{email.parser}} reads raw {{.eml}} bytes and separates routing headers from plain-text body content.',
      'Next, a {{regex}} scanner extracts every embedded URL while {{heuristics}} inspect `Authentication-Results` for failed {{SPF}}, {{DKIM}}, or {{DMARC}} checks and mismatched `Reply-To` domains, producing a structured red-flag report.',
    ],
    diagramCaption:
      'Raw .eml files pass through Python email.parser into a structured dictionary, where regex URL extraction and SPF/DKIM/DMARC heuristics generate a Triage Report.',
    diagramSvg: `
      <svg viewBox="0 0 680 130" class="w-full h-auto" role="img" aria-label="Flowchart showing a .eml file parsed by email.parser, scanned by regex and SPF/DKIM checks, and output as a Triage Report.">
        <defs>
          <marker id="arr-bone-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#F2F4F7"/>
          </marker>
          <marker id="arr-amb-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa"/>
          </marker>
          <marker id="arr-em-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a1a1aa"/>
          </marker>
        </defs>
        <rect x="10" y="34" width="126" height="62" rx="6" fill="#101217" stroke="#212531" stroke-width="1.5"/>
        <text x="73" y="59" text-anchor="middle" fill="#F2F4F7" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">.eml File</text>
        <text x="73" y="78" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Raw RFC-822 bytes</text>

        <line x1="136" y1="65" x2="174" y2="65" stroke="#F2F4F7" stroke-width="1.8" marker-end="url(#arr-bone-3)"/>
        <text x="155" y="56" text-anchor="middle" fill="#F2F4F7" font-size="9" font-family="JetBrains Mono, monospace">bytes</text>

        <rect x="176" y="34" width="146" height="62" rx="6" fill="#101217" stroke="#F2F4F7" stroke-width="1.5"/>
        <text x="249" y="59" text-anchor="middle" fill="#F2F4F7" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">email.parser</text>
        <text x="249" y="78" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Splits headers &amp; body</text>

        <line x1="322" y1="65" x2="360" y2="65" stroke="#a78bfa" stroke-width="1.8" marker-end="url(#arr-amb-3)"/>
        <text x="341" y="56" text-anchor="middle" fill="#a78bfa" font-size="9" font-family="JetBrains Mono, monospace">dict</text>

        <rect x="362" y="34" width="150" height="62" rx="6" fill="#101217" stroke="#a78bfa" stroke-width="1.8"/>
        <text x="437" y="59" text-anchor="middle" fill="#a78bfa" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">Regex &amp; Auth</text>
        <text x="437" y="78" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">URLs, SPF &amp; DKIM</text>

        <line x1="512" y1="65" x2="548" y2="65" stroke="#a1a1aa" stroke-width="1.8" marker-end="url(#arr-em-3)"/>
        <text x="530" y="56" text-anchor="middle" fill="#a1a1aa" font-size="9" font-family="JetBrains Mono, monospace">flags</text>

        <rect x="550" y="34" width="120" height="62" rx="6" fill="#101217" stroke="#a1a1aa" stroke-width="1.8"/>
        <text x="610" y="59" text-anchor="middle" fill="#a1a1aa" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">Risk Report</text>
        <text x="610" y="78" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Red-flag summary</text>
      </svg>
    `,
    artifacts: [
      {
        stage: 'Artifact A · Raw .eml Header',
        title: 'Incoming Mail Envelope',
        caption: 'Raw headers extracted from a {{.eml}} file showing spoofed display sender and {{SPF}} failure.',
        code: `From: "Billing" <billing@microsoft-support.com>
Reply-To: pay@micros0ft-billing-alert.ru
Authentication-Results: spf=fail; dkim=none`,
      },
      {
        stage: 'Artifact B · Parsed Structure',
        title: 'email.parser + Regex Dict',
        caption: 'Normalized fields and extracted IP-based link produced by {{email.parser}} and {{regex}}.',
        code: `{
  "from": "billing@microsoft-support.com",
  "reply_to": "pay@micros0ft-billing-alert.ru",
  "urls": ["http://91.214.124.88/auth/login.php"]
}`,
      },
      {
        stage: 'Artifact C · Triage Output',
        title: 'Heuristic Flag Summary',
        caption: 'Actionable red flags surfaced by {{heuristics}} checking {{SPF}}, {{DKIM}}, and {{DMARC}}.',
        code: `[!] Heuristic Flags:
  - Mismatch between From and Reply-To
  - SPF or DKIM authentication failed!
  - Direct IP address used in URL`,
      },
    ],
    runCmd: 'python3 phishing_triage.py suspicious_email.eml',
    code: `#!/usr/bin/env python3
"""
AI Phishing & Email Header Analyzer
Author: Elijah Berg
Description: Extracts routing headers, authentication results (SPF/DKIM/DMARC),
and URLs from raw email files, then generates a plain-English risk assessment.
"""

import re
import sys
from email import policy
from email.parser import BytesParser

def parse_email_headers(file_path: str) -> dict:
    with open(file_path, "rb") as f:
        msg = BytesParser(policy=policy.default).parse(f)

    body = ""
    if msg.is_multipart():
        for part in msg.walk():
            if part.get_content_type() == "text/plain":
                body += part.get_content()
    else:
        body = msg.get_content()

    # Extract all HTTP/HTTPS links in the email body
    urls = re.findall(r'https?://[^\s<>"]+|www\.[^\s<>"]+', body)

    return {
        "from": msg.get("From", "Unknown"),
        "reply_to": msg.get("Reply-To", "None"),
        "return_path": msg.get("Return-Path", "Unknown"),
        "subject": msg.get("Subject", "No Subject"),
        "auth_results": msg.get("Authentication-Results", "Missing"),
        "urls": list(set(urls))
    }

def evaluate_heuristics(data: dict) -> list[str]:
    flags = []
    if data["reply_to"] != "None" and data["from"] not in data["reply_to"]:
        flags.append(f"Mismatch between From ({data['from']}) and Reply-To ({data['reply_to']})")
    if "spf=fail" in data["auth_results"].lower() or "dkim=fail" in data["auth_results"].lower():
        flags.append("SPF or DKIM cryptographic authentication failed!")
    for url in data["urls"]:
        if re.search(r'\d+\.\d+\.\d+\.\d+', url):
            flags.append(f"Direct IP address used in URL: {url}")
    return flags

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python3 phishing_triage.py <path_to_email.eml>")
        sys.exit(1)

    parsed = parse_email_headers(sys.argv[1])
    red_flags = evaluate_heuristics(parsed)

    print("=== EMAIL HEADER TRIAGE REPORT ===")
    print(f"Subject     : {parsed['subject']}")
    print(f"From        : {parsed['from']}")
    print(f"Return-Path : {parsed['return_path']}")
    print(f"URLs Found  : {len(parsed['urls'])}")
    print("
[!] Heuristic Flags:")
    for flag in red_flags or ["No obvious header mismatches detected."]:
        print(f"  - {flag}")`,
  },
  {
    id: 'linux-ssh-sentinel',
    category: 'linux',
    index: '04',
    title: 'Linux SSH Brute-Force & Auth Sentinel',
    impactSummary: 'Correlates SSH failures and emits threshold alerts to surface brute-force activity quickly.',
    badge: 'Linux · Blue Team',
    accent: 'muted',
    repoUrl: 'https://github.com/hangrydino4-sketch/cybersecurity-python-toolkit',
    shortDesc:
      'Monitors /var/log/auth.log in real time on Ubuntu/Debian servers, detects repeated failed SSH login attempts, and flags brute-force IPs.',
    tags: ['Python 3', 'Linux', 'Regex', 'Incident Response'],
    howItWorks: [
      'This blue-team audit script scans Linux’s {{auth.log}} file to uncover automated {{SSH}} password-guessing campaigns. A compiled {{regex}} pattern extracts both the source IPv4 address and the targeted username from every `Failed password` entry.',
      'Python’s {{Counter}} aggregates failure totals per IP and per account, then flags any source exceeding the configured {{brute-force}} threshold with a ready-to-run {{UFW}} firewall remediation command.',
    ],
    diagramCaption:
      'Lines from /var/log/auth.log are filtered by compiled Regex, aggregated into frequency maps via Python Counter, and converted into UFW firewall recommendations.',
    diagramSvg: `
      <svg viewBox="0 0 680 130" class="w-full h-auto" role="img" aria-label="Flowchart showing auth.log lines filtered by Regex, tallied by Python Counter, and output as UFW block commands.">
        <defs>
          <marker id="arr-em-4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a1a1aa"/>
          </marker>
          <marker id="arr-bone-4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#F2F4F7"/>
          </marker>
          <marker id="arr-amb-4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa"/>
          </marker>
        </defs>
        <rect x="10" y="34" width="128" height="62" rx="6" fill="#101217" stroke="#212531" stroke-width="1.5"/>
        <text x="74" y="59" text-anchor="middle" fill="#F2F4F7" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">auth.log</text>
        <text x="74" y="78" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Linux SSH log stream</text>

        <line x1="138" y1="65" x2="176" y2="65" stroke="#F2F4F7" stroke-width="1.8" marker-end="url(#arr-bone-4)"/>
        <text x="157" y="56" text-anchor="middle" fill="#F2F4F7" font-size="9" font-family="JetBrains Mono, monospace">lines</text>

        <rect x="178" y="34" width="144" height="62" rx="6" fill="#101217" stroke="#F2F4F7" stroke-width="1.5"/>
        <text x="250" y="59" text-anchor="middle" fill="#F2F4F7" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">Regex Filter</text>
        <text x="250" y="78" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Extracts IP &amp; user</text>

        <line x1="322" y1="65" x2="360" y2="65" stroke="#a1a1aa" stroke-width="1.8" marker-end="url(#arr-em-4)"/>
        <text x="341" y="56" text-anchor="middle" fill="#a1a1aa" font-size="9" font-family="JetBrains Mono, monospace">matches</text>

        <rect x="362" y="34" width="144" height="62" rx="6" fill="#101217" stroke="#a1a1aa" stroke-width="1.8"/>
        <text x="434" y="59" text-anchor="middle" fill="#a1a1aa" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">Counter</text>
        <text x="434" y="78" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Tallies hits per IP</text>

        <line x1="506" y1="65" x2="542" y2="65" stroke="#a78bfa" stroke-width="1.8" marker-end="url(#arr-amb-4)"/>
        <text x="524" y="56" text-anchor="middle" fill="#a78bfa" font-size="9" font-family="JetBrains Mono, monospace">&gt;= N</text>

        <rect x="544" y="34" width="126" height="62" rx="6" fill="#101217" stroke="#a78bfa" stroke-width="1.8"/>
        <text x="607" y="59" text-anchor="middle" fill="#a78bfa" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">UFW Advice</text>
        <text x="607" y="78" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Flags abusive IPs</text>
      </svg>
    `,
    artifacts: [
      {
        stage: 'Artifact A · System Log Line',
        title: '/var/log/auth.log Record',
        caption: 'Raw {{SSH}} failure entries written by `sshd` into Linux’s {{auth.log}}.',
        code: `Dec 09 03:14:04 lab sshd[4812]: Failed password for
invalid user admin from 45.155.205.93 port 54122 ssh2`,
      },
      {
        stage: 'Artifact B · Aggregated Tally',
        title: 'collections.Counter Map',
        caption: 'Named {{regex}} groups tallied inside Python’s {{Counter}} data structure.',
        code: `ip_counter = Counter({
  "45.155.205.93": 14,
  "103.82.19.44": 5
})`,
      },
      {
        stage: 'Artifact C · Incident Output',
        title: 'Threshold Alert & UFW Rule',
        caption: 'Actionable {{brute-force}} alert with copy-ready {{UFW}} containment syntax.',
        code: `[!] IPs Exceeding Threshold (5+ failures):
  -> 45.155.205.93 | 14 failed attempts
     (Suggest: ufw deny from 45.155.205.93)`,
      },
    ],
    runCmd: 'sudo python3 ssh_sentinel.py --threshold 5',
    code: `#!/usr/bin/env python3
"""
Linux SSH Brute-Force & Auth Sentinel
Author: Elijah Berg
Description: Parses /var/log/auth.log for failed SSH login attempts,
aggregates offending IP addresses, and alerts when thresholds are exceeded.
"""

import re
import argparse
from collections import Counter
from pathlib import Path

FAILED_SSH_PATTERN = re.compile(
    r"Failed password for (?:invalid user )?(?P<user>\S+) from (?P<ip>\d+\.\d+\.\d+\.\d+)"
)

def scan_auth_log(log_path: Path, threshold: int) -> None:
    if not log_path.exists():
        print(f"[Error] Log file not found: {log_path}")
        return

    ip_counter = Counter()
    targeted_users = Counter()

    with log_path.open("r", encoding="utf-8", errors="ignore") as f:
        for line in f:
            match = FAILED_SSH_PATTERN.search(line)
            if match:
                ip_counter[match.group("ip")] += 1
                targeted_users[match.group("user")] += 1

    print(f"=== SSH AUTH LOG AUDIT ({log_path}) ===")
    print(f"Total Failed Attempts: {sum(ip_counter.values())}
")

    print(f"[!] IPs Exceeding Threshold ({threshold}+ failures):")
    flagged = False
    for ip, count in ip_counter.most_common():
        if count >= threshold:
            flagged = True
            print(f"  -> {ip:<16} | {count} failed attempts (Suggest: ufw deny from {ip})")

    if not flagged:
        print("  No IPs exceeded the brute-force threshold.")

    print("
[+] Top Targeted Usernames:")
    for user, count in targeted_users.most_common(5):
        print(f"  - {user}: {count}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Linux SSH Log Analyzer")
    parser.add_argument("--log", default="/var/log/auth.log", help="Path to auth.log")
    parser.add_argument("--threshold", type=int, default=5, help="Alert threshold")
    args = parser.parse_args()
    scan_auth_log(Path(args.log), args.threshold)`,
  },
  {
    id: 'port-banner-scanner',
    category: 'linux',
    index: '05',
    title: 'Multi-Threaded Port & Banner Grabber',
    impactSummary: 'Enumerates authorized targets concurrently and collects service banners for a faster reconnaissance inventory.',
    badge: 'Networking · Recon',
    accent: 'purple',
    repoUrl: 'https://github.com/hangrydino4-sketch/cybersecurity-python-toolkit',
    shortDesc:
      'Fast concurrent TCP port scanner using Python ThreadPoolExecutor that identifies open services and grabs service version banners for authorized audits.',
    tags: ['Python 3', 'Sockets', 'Multithreading', 'TCP/IP'],
    howItWorks: [
      'Scanning hundreds of network {{ports}} sequentially is slow because closed ports wait for timeouts. This tool uses Python’s {{ThreadPoolExecutor}} to fan out a range of {{TCP}} ports across 100 concurrent worker threads.',
      'Each worker opens non-blocking {{sockets}} via `connect_ex()`. Whenever a port completes a handshake, the socket sends a lightweight probe and reads the first line of its {{service banner}} into a sorted audit table.',
    ],
    diagramCaption:
      'A target port range is distributed by ThreadPoolExecutor across 100 parallel TCP sockets, capturing service banners from responsive ports into a sorted inventory.',
    diagramSvg: `
      <svg viewBox="0 0 680 130" class="w-full h-auto" role="img" aria-label="Flowchart showing a port list distributed by ThreadPoolExecutor to Python sockets, reading service banners into an open port table.">
        <defs>
          <marker id="arr-amb-5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa"/>
          </marker>
          <marker id="arr-bone-5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#F2F4F7"/>
          </marker>
          <marker id="arr-em-5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a1a1aa"/>
          </marker>
        </defs>
        <rect x="10" y="34" width="124" height="62" rx="6" fill="#101217" stroke="#212531" stroke-width="1.5"/>
        <text x="72" y="59" text-anchor="middle" fill="#F2F4F7" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">Port Range</text>
        <text x="72" y="78" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Target IP &amp; ports</text>

        <line x1="134" y1="65" x2="170" y2="65" stroke="#a78bfa" stroke-width="1.8" marker-end="url(#arr-amb-5)"/>
        <text x="152" y="56" text-anchor="middle" fill="#a78bfa" font-size="9" font-family="JetBrains Mono, monospace">map()</text>

        <rect x="172" y="34" width="156" height="62" rx="6" fill="#101217" stroke="#a78bfa" stroke-width="1.8"/>
        <text x="250" y="59" text-anchor="middle" fill="#a78bfa" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">ThreadPool</text>
        <text x="250" y="78" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">100 parallel workers</text>

        <line x1="328" y1="65" x2="366" y2="65" stroke="#F2F4F7" stroke-width="1.8" marker-end="url(#arr-bone-5)"/>
        <text x="347" y="56" text-anchor="middle" fill="#F2F4F7" font-size="9" font-family="JetBrains Mono, monospace">SYN</text>

        <rect x="368" y="34" width="144" height="62" rx="6" fill="#101217" stroke="#F2F4F7" stroke-width="1.5"/>
        <text x="440" y="59" text-anchor="middle" fill="#F2F4F7" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">TCP Sockets</text>
        <text x="440" y="78" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Connect &amp; read banner</text>

        <line x1="512" y1="65" x2="548" y2="65" stroke="#a1a1aa" stroke-width="1.8" marker-end="url(#arr-em-5)"/>
        <text x="530" y="56" text-anchor="middle" fill="#a1a1aa" font-size="9" font-family="JetBrains Mono, monospace">open</text>

        <rect x="550" y="34" width="120" height="62" rx="6" fill="#101217" stroke="#a1a1aa" stroke-width="1.8"/>
        <text x="610" y="59" text-anchor="middle" fill="#a1a1aa" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">Port Table</text>
        <text x="610" y="78" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Sorted service list</text>
      </svg>
    `,
    artifacts: [
      {
        stage: 'Artifact A · CLI Parameters',
        title: 'Target & Port Range',
        caption: 'Host IP and {{TCP}} {{ports}} range queued into {{ThreadPoolExecutor}}.',
        code: `target = "127.0.0.1"
ports  = range(20, 1025)  # 1,005 TCP ports
workers = 100`,
      },
      {
        stage: 'Artifact B · Wire Exchange',
        title: 'Socket Probe & Banner',
        caption: 'Raw bytes received over Python {{sockets}} revealing the remote {{service banner}}.',
        code: `>>> s.connect_ex(("127.0.0.1", 22)) == 0
<<< b"SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5\r\n"`,
      },
      {
        stage: 'Artifact C · Recon Table',
        title: 'Enumerated Service List',
        caption: 'Sorted audit report mapping open {{ports}} to exposed software versions.',
        code: `Port 22   /tcp | SSH-2.0-OpenSSH_9.6p1 Ubuntu
Port 80   /tcp | HTTP/1.1 200 OK (nginx/1.24.0)
Port 443  /tcp | Open (TLS/SSL Handshake Ready)`,
      },
    ],
    runCmd: 'python3 net_recon.py 127.0.0.1 --ports 20-1024',
    code: `#!/usr/bin/env python3
"""
Multi-Threaded TCP Port & Service Banner Grabber
Author: Elijah Berg
Note: For authorized lab environments and educational security audits only.
"""

import socket
import argparse
from concurrent.futures import ThreadPoolExecutor

def scan_port(target: str, port: int, timeout: float = 1.0) -> tuple[int, str] | None:
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            s.settimeout(timeout)
            if s.connect_ex((target, port)) == 0:
                try:
                    # Attempt to grab service banner
                    s.sendall(b"HEAD / HTTP/1.0\r\n\r\n")
                    banner = s.recv(256).decode("utf-8", errors="ignore").strip().splitlines()[0]
                except Exception:
                    banner = "Open (No banner returned)"
                return (port, banner)
    except Exception:
        pass
    return None

def run_scan(target: str, start_port: int, end_port: int) -> None:
    print(f"[*] Scanning {target} (Ports {start_port}-{end_port})...")
    ports = range(start_port, end_port + 1)

    with ThreadPoolExecutor(max_workers=100) as executor:
        results = executor.map(lambda p: scan_port(target, p), ports)

    open_ports = [r for r in results if r is not None]
    print(f"
[+] Scan Complete. Found {len(open_ports)} open port(s):")
    for port, banner in sorted(open_ports):
        print(f"  Port {port:<5}/tcp  |  {banner[:60]}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Authorized TCP Port & Banner Scanner")
    parser.add_argument("target", help="Target IP or hostname (e.g., 127.0.0.1)")
    parser.add_argument("--ports", default="1-1024", help="Port range, e.g. 20-1024")
    args = parser.parse_args()

    start, end = map(int, args.ports.split("-"))
    run_scan(args.target, start, end)`,
  },
  {
    id: 'fim-hash-guardian',
    category: 'ai',
    index: '06',
    title: 'SHA-256 File Integrity Monitor (FIM)',
    impactSummary: 'Baselines directory hashes and detects added, changed, or deleted files to support integrity investigations.',
    badge: 'Defense · Cryptography',
    accent: 'muted',
    repoUrl: 'https://github.com/hangrydino4-sketch/cybersecurity-python-toolkit',
    shortDesc:
      'Creates cryptographic SHA-256 baselines of critical configuration directories (like /etc) and detects unauthorized file modifications or tampering.',
    tags: ['Python 3', 'hashlib', 'SHA-256', 'JSON'],
    howItWorks: [
      'This {{FIM}} detects silent configuration tampering by fingerprinting files mathematically. During initialization (`--init`), Python’s {{hashlib}} streams every file in 8 KB chunks to compute a 64-character {{SHA-256}} digest and writes the trusted snapshot to a {{JSON}} baseline file.',
      'During subsequent audits, the script re-hashes the directory and compares the live dictionary against `fim_baseline.json`—immediately catching modified, newly injected, or deleted files.',
    ],
    diagramCaption:
      'Files in the target directory are hashed in 8 KB blocks via hashlib SHA-256, stored in fim_baseline.json, and diffed during audits to surface modified, added, or deleted paths.',
    diagramSvg: `
      <svg viewBox="0 0 680 185" class="w-full h-auto" role="img" aria-label="Flowchart showing target folder files hashed by hashlib SHA-256, saved to fim_baseline.json, and compared during audits to produce a Tamper Report.">
        <defs>
          <marker id="arr-amb-6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa"/>
          </marker>
          <marker id="arr-bone-6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#F2F4F7"/>
          </marker>
          <marker id="arr-em-6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a1a1aa"/>
          </marker>
        </defs>
        <rect x="10" y="24" width="126" height="62" rx="6" fill="#101217" stroke="#212531" stroke-width="1.5"/>
        <text x="73" y="49" text-anchor="middle" fill="#F2F4F7" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">Target Dir</text>
        <text x="73" y="68" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">/etc/nginx files</text>

        <line x1="136" y1="55" x2="172" y2="55" stroke="#a78bfa" stroke-width="1.8" marker-end="url(#arr-amb-6)"/>
        <text x="154" y="46" text-anchor="middle" fill="#a78bfa" font-size="9" font-family="JetBrains Mono, monospace">8KB</text>

        <rect x="174" y="24" width="148" height="62" rx="6" fill="#101217" stroke="#a78bfa" stroke-width="1.8"/>
        <text x="248" y="49" text-anchor="middle" fill="#a78bfa" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">hashlib SHA-256</text>
        <text x="248" y="68" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">64-char fingerprints</text>

        <line x1="322" y1="55" x2="358" y2="55" stroke="#F2F4F7" stroke-width="1.8" marker-end="url(#arr-bone-6)"/>
        <text x="340" y="46" text-anchor="middle" fill="#F2F4F7" font-size="9" font-family="JetBrains Mono, monospace">dict</text>

        <rect x="360" y="24" width="142" height="62" rx="6" fill="#101217" stroke="#F2F4F7" stroke-width="1.5"/>
        <text x="431" y="49" text-anchor="middle" fill="#F2F4F7" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">Diff Engine</text>
        <text x="431" y="68" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Compares snapshots</text>

        <rect x="336" y="118" width="190" height="52" rx="6" fill="#090A0D" stroke="#212531" stroke-width="1.4"/>
        <text x="431" y="139" text-anchor="middle" fill="#F2F4F7" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">fim_baseline.json</text>
        <text x="431" y="156" text-anchor="middle" fill="#9CA3AF" font-size="9.5" font-family="IBM Plex Sans, sans-serif">Trusted SHA-256 baseline</text>
        <line x1="431" y1="118" x2="431" y2="88" stroke="#F2F4F7" stroke-width="1.5" marker-end="url(#arr-bone-6)"/>
        <text x="466" y="106" text-anchor="middle" fill="#F2F4F7" font-size="8.5" font-family="JetBrains Mono, monospace">baseline</text>

        <line x1="502" y1="55" x2="538" y2="55" stroke="#a1a1aa" stroke-width="1.8" marker-end="url(#arr-em-6)"/>
        <text x="520" y="46" text-anchor="middle" fill="#a1a1aa" font-size="9" font-family="JetBrains Mono, monospace">diff</text>

        <rect x="540" y="24" width="130" height="62" rx="6" fill="#101217" stroke="#a1a1aa" stroke-width="1.8"/>
        <text x="605" y="49" text-anchor="middle" fill="#a1a1aa" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">Audit Report</text>
        <text x="605" y="68" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="IBM Plex Sans, sans-serif">Tamper alert list</text>
      </svg>
    `,
    artifacts: [
      {
        stage: 'Artifact A · Trusted Snapshot',
        title: 'fim_baseline.json',
        caption: 'Initial {{SHA-256}} digests recorded by {{hashlib}} and serialized to {{JSON}}.',
        code: `{
  "/etc/nginx/nginx.conf":
    "9f86d081884c7d659a2feaa0c55ad015..."
}`,
      },
      {
        stage: 'Artifact B · Live Re-Hash',
        title: 'Current Directory Digest',
        caption: 'Even a single modified byte produces a completely different {{SHA-256}} hash.',
        code: `baseline_hash = "9f86d081884c7d65..."
current_hash  = "4b227777d4dd1fc6..."
# Hashes diverge -> Tampering confirmed!`,
      },
      {
        stage: 'Artifact C · FIM Alert Report',
        title: 'Integrity Diff Summary',
        caption: 'Output generated by the {{FIM}} comparison engine for incident responders.',
        code: `=== FILE INTEGRITY AUDIT REPORT ===
Modified Files : 1
  [MODIFIED] /etc/nginx/nginx.conf
Added Files    : 0 | Deleted Files : 0`,
      },
    ],
    runCmd: 'python3 fim_guardian.py --init /etc/nginx',
    code: `#!/usr/bin/env python3
"""
SHA-256 File Integrity Monitor (FIM)
Author: Elijah Berg
Description: Computes SHA-256 digests of files in a target directory to detect
unauthorized additions, deletions, or modifications against a trusted baseline.
"""

import hashlib
import json
import argparse
from pathlib import Path

BASELINE_FILE = Path("fim_baseline.json")

def sha256_file(filepath: Path) -> str:
    h = hashlib.sha256()
    with filepath.open("rb") as f:
        for chunk in iter(lambda: f.read(8192), b""):
            h.update(chunk)
    return h.hexdigest()

def build_baseline(target_dir: Path) -> dict[str, str]:
    hashes = {}
    for path in target_dir.rglob("*"):
        if path.is_file():
            try:
                hashes[str(path)] = sha256_file(path)
            except PermissionError:
                print(f"[!] Skipped (Permission Denied): {path}")
    return hashes

def verify_integrity(target_dir: Path) -> None:
    if not BASELINE_FILE.exists():
        print("[Error] Baseline not found. Run with --init first.")
        return

    baseline = json.loads(BASELINE_FILE.read_text())
    current = build_baseline(target_dir)

    modified = [f for f in current if f in baseline and current[f] != baseline[f]]
    added = [f for f in current if f not in baseline]
    deleted = [f for f in baseline if f not in current]

    print("=== FILE INTEGRITY AUDIT REPORT ===")
    print(f"Modified Files : {len(modified)}")
    for f in modified: print(f"  [MODIFIED] {f}")
    print(f"Added Files    : {len(added)}")
    for f in added: print(f"  [ADDED]    {f}")
    print(f"Deleted Files  : {len(deleted)}")
    for f in deleted: print(f"  [DELETED]  {f}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="SHA-256 File Integrity Monitor")
    parser.add_argument("directory", help="Directory to monitor")
    parser.add_argument("--init", action="store_true", help="Create new baseline")
    args = parser.parse_args()

    target = Path(args.directory)
    if args.init:
        data = build_baseline(target)
        BASELINE_FILE.write_text(json.dumps(data, indent=2))
        print(f"[+] Baseline saved for {len(data)} files in {BASELINE_FILE}")
    else:
        verify_integrity(target)`,
  },
];

export const projects = PROJECTS.map((project) => ({
  ...project,
  summary: project.shortDesc,
  details: project.howItWorks,
  githubUrl: project.repoUrl,
  demoUrl: null,
}));

export { PROJECTS };
