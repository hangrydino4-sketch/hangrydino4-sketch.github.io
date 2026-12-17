export const TERM_GLOSSARY = {
  SOC: 'Security Operations Center: a team and automated pipeline that monitors a network around the clock to spot and stop cyberattacks.',
  'Gemini 2.5 Flash':
    'A fast Google AI language model that reads logs, reasons about threats, and decides which Python helper functions to run.',
  'tool-calling':
    'A feature that lets an AI model pause and ask Python to execute real lookup functions before writing its conclusion.',
  SIEM: 'Security Information and Event Management: a central system that collects and searches login and security records across servers.',
  ASN: 'Autonomous System Number: a unique identifier assigned to each internet network operator or hosting provider.',
  Pydantic:
    'A Python validation library that forces AI output into a strict, predictable JSON schema so downstream automation never breaks.',
  ipaddress:
    'A built-in Python module used to inspect IP addresses and verify whether they belong to private or public network blocks.',
  'RFC 1918':
    'The standard set of private IPv4 address ranges (10.x.x.x, 172.16–31.x.x, 192.168.x.x) reserved for internal local networks.',
  UFW: 'Uncomplicated Firewall: a Linux command-line firewall tool used to block or allow network traffic by IP address or port.',
  RAG: 'Retrieval-Augmented Generation: a pattern that retrieves verified reference documents first so the AI cites facts instead of guessing.',
  embeddings:
    'High-dimensional numeric vectors created by an AI model that capture the semantic meaning of text for similarity search.',
  ChromaDB:
    'An in-memory vector database that stores numeric embeddings and finds the closest matching threat records in milliseconds.',
  'cosine distance':
    'A mathematical score measuring how close two embedding vectors are in meaning—lower numbers mean a stronger match.',
  FIM: 'File Integrity Monitor: a defensive tool that tracks cryptographic hashes of critical files and alerts on unauthorized edits.',
  'MITRE ATT&CK':
    'A globally recognized knowledge base of real-world attacker tactics and techniques used by defenders to classify threats.',
  '.eml':
    'The standard file format for saving a raw email message including all hidden routing headers, MIME boundaries, and body text.',
  'email.parser':
    'A built-in Python module that parses raw email bytes into structured headers (From, Reply-To, Auth-Results) and body parts.',
  SPF: 'Sender Policy Framework: a DNS record specifying which mail servers are authorized to send email on behalf of a domain.',
  DKIM: 'DomainKeys Identified Mail: a cryptographic signature attached to an email proving the message was not altered in transit.',
  DMARC:
    'Domain-based Message Authentication, Reporting & Conformance: a policy telling mail servers how to handle emails that fail SPF or DKIM.',
  heuristics:
    'Rule-based detection checks (such as mismatched Reply-To domains or raw IP links) used to flag suspicious patterns fast.',
  regex:
    'Regular expressions: compact pattern-matching syntax used to extract structured tokens like IPv4 addresses or URLs from raw text.',
  SSH: 'Secure Shell: an encrypted network protocol administrators use to log into and manage Linux servers remotely.',
  'auth.log':
    'The Linux authentication log (/var/log/auth.log) recording every SSH login attempt, password failure, and sudo event.',
  Counter:
    'A specialized Python dictionary from the collections module that automatically counts occurrences of items like offending IPs.',
  'brute-force':
    'An automated attack that rapidly guesses thousands of username and password combinations to break into an account.',
  TCP: 'Transmission Control Protocol: the core internet transport protocol that establishes reliable connections via a three-way handshake.',
  ports:
    'Numbered network endpoints on a host (such as port 22 for SSH or port 80 for HTTP) where specific services listen.',
  sockets:
    'Low-level Python networking endpoints used to open direct TCP connections to a target IP address and port.',
  ThreadPoolExecutor:
    'A Python concurrency utility that runs many I/O tasks in parallel across worker threads instead of waiting sequentially.',
  'service banner':
    'An initial greeting string returned by a network service upon connection, often revealing software name and version.',
  'SHA-256':
    'A one-way cryptographic hash function that converts any file into a unique 64-character hexadecimal digital fingerprint.',
  hashlib:
    'A built-in Python cryptography library used to compute secure digests such as SHA-256 across file byte chunks.',
  JSON: 'JavaScript Object Notation: a lightweight, structured key-value text format used to store baselines and exchange API data.',
};
