/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EnterpriseCaseStudy, FaqItem, SecurityAuditItem } from '../types';

export const PROTOCOL_MARQUEE = [
  { name: 'W3C Verifiable Credentials', tag: 'Standard v2.0', status: 'Active' },
  { name: 'DID:ION (Bitcoin Anchored)', tag: 'Sidetree Protocol', status: 'Operational' },
  { name: 'DID:ETH (Ethereum Attestation)', tag: 'ERC-1056', status: 'Operational' },
  { name: 'Ethereum Attestation Service (EAS)', tag: 'On-chain & Off-chain', status: 'Synced' },
  { name: 'Polygon ID (Zero-Knowledge)', tag: 'Iden3 zk-SNARKs', status: 'Active' },
  { name: 'Circom / SnarkJS Circuits', tag: 'Groth16 & PlonK', status: 'Optimized' },
  { name: 'OAuth 2.0 / OIDC ZK Bridge', tag: 'Enterprise Interop', status: 'Verified' },
  { name: 'Shamir 3-of-5 Distributed Key', tag: 'Threshold Cryptography', status: 'Hardened' }
];

export const SECURITY_AUDITS: SecurityAuditItem[] = [
  {
    id: 'audit-1',
    auditor: 'CertiK Cryptographic Audit',
    badge: 'Formal Verification A+',
    status: 'Zero Critical Vulnerabilities',
    certHash: '0x8f19c4d92e10a28f...b712',
    scope: 'zk-SNARK Verification Circuits & Smart Contracts',
    date: 'February 2026',
    reportUrl: 'https://certik.com/reports/cipherdid-zk'
  },
  {
    id: 'audit-2',
    auditor: 'Trail of Bits',
    badge: 'Hardware & ZK Proof Rigor',
    status: 'Mathematical Soundness Validated',
    certHash: '0x32a1e0b9432f816c...99a0',
    scope: 'Client-side Biometric Mesh Hashing & Shamir Recovery',
    date: 'January 2026',
    reportUrl: 'https://trailofbits.com/reports/cipherdid'
  },
  {
    id: 'audit-3',
    auditor: 'SOC 2 Type II Certified',
    badge: 'AICPA Trust Principles',
    status: '100% Security & Availability Criteria',
    certHash: 'SOC2-TYPE-II-2025-Q4-CID',
    scope: 'Zero-Knowledge Multi-Tenant Infrastructure',
    date: 'December 2025',
    reportUrl: 'https://aicpa.org/soc'
  },
  {
    id: 'audit-4',
    auditor: 'ISO / IEC 27701 & 27001',
    badge: 'Privacy Information Management',
    status: 'Global Privacy Compliance',
    certHash: 'ISO-27701-CERT-9021',
    scope: 'Decentralized PII Non-Retention Architecture',
    date: 'November 2025',
    reportUrl: 'https://iso.org'
  },
  {
    id: 'audit-5',
    auditor: 'GDPR Article 25 & 32 Verified',
    badge: 'Privacy By Design & Default',
    status: 'Zero Cloud Storage of Biometrics',
    certHash: 'EU-GDPR-ZKP-VERIFIED-2026',
    scope: 'Mathematical Non-Reconstructible Vectors',
    date: 'January 2026',
    reportUrl: 'https://gdpr.eu'
  }
];

export const CASE_STUDIES: EnterpriseCaseStudy[] = [
  {
    id: 'defi',
    category: 'Web3 DeFi Protocol',
    client: 'Aetheria Prime Liquidity Pool ($1.8B TVL)',
    title: 'Eliminating Sybil Attacks without KYC PII Leakage',
    metricLabel: 'Sybil Resistance Rate',
    metricValue: '99.98%',
    description: 'Aetheria integrated CipherDID to verify genuine institutional liquidity providers through zero-knowledge financial credentials without storing passports or tax IDs.',
    architectureHighlight: 'Polygon ID Merkle tree verification via Circom circuits with sub-second gas verification on Arbitrum and Ethereum mainnet.',
    technologies: ['zk-SNARKs', 'Polygon ID', 'Arbitrum L2', 'W3C Verifiable Credentials']
  },
  {
    id: 'neobank',
    category: 'Fintech Neo-Bank',
    client: 'Helios Capital Digital Bank (Zurich)',
    title: 'Replacing SMS OTP and Passwords with Hardware ZK Attestation',
    metricLabel: 'Credential Takeover Reduction',
    metricValue: '100.0%',
    description: 'Helios upgraded 450,000 active mobile banking accounts to CipherDID biometric vector authentication, dropping account takeover fraud to zero while speeding login times by 68%.',
    architectureHighlight: 'FIDO2 / WebAuthn coupled with client-side biometric coordinate hashing with offline Shamir secret recovery shards.',
    technologies: ['WebAuthn / Passkeys', 'Shamir Threshold Keys', 'RS256 JWT Bridge', 'iOS Secure Enclave']
  },
  {
    id: 'healthcare',
    category: 'Healthcare & HIPAA Portal',
    client: 'OmniHealth Genomics Network',
    title: 'Zero-Knowledge Patient Identity & Consent Authorization',
    metricLabel: 'Data Breach Liability',
    metricValue: '0 Central PII',
    description: 'Allows 1.2M oncology patients to selectively disclose clinical trial eligibility to pharmaceutical sponsors without revealing their name, medical record number, or genomic data.',
    architectureHighlight: 'Selective Disclosure Credentials (BBS+ Signatures) with revocable cryptographic accumulator trees on EAS.',
    technologies: ['BBS+ Signatures', 'EAS Attestation', 'HIPAA Zero-Knowledge', 'OAuth 2.0 Bridge']
  },
  {
    id: 'gov',
    category: 'Government Digital ID',
    client: 'Nordic Baltic Cross-Border Identity Federation',
    title: 'High-Throughput Sovereign Citizen Sign-On Gateway',
    metricLabel: 'Average Login Latency',
    metricValue: '18ms',
    description: 'Cross-border digital passport authorization across 4 nations, enabling citizens to access tax portals and municipal utilities using decentralized cryptographic keys.',
    architectureHighlight: 'DID:ION and DID:ETH federated resolution with micro-caching nodes across 12 EU edge data centers.',
    technologies: ['DID:ION', 'DID:ETH', 'Edge Node Mesh', 'NIST AAL3']
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Cryptographic Security',
    question: 'How does Zero-Knowledge authorization prove identity without revealing passwords or biometrics?',
    answer: 'Zero-knowledge proofs (specifically zk-SNARKs and PlonK circuits) allow a user to mathematically demonstrate that they possess a valid private key, valid KYC credential, or matching facial coordinate hash without sending the underlying biometric vector or secret to the server. The verifier only receives a cryptographic proof string (e.g., 256-bit elliptic curve point) that mathematically could only have been produced if the statement is true.'
  },
  {
    id: 'faq-2',
    category: 'Biometric Non-Storage',
    question: 'Is my facial coordinate mesh ever saved on CipherDID servers or third-party clouds?',
    answer: 'Never. The biometric vector scanner executes entirely client-side using WebAssembly-accelerated coordinate extraction within your local browser or mobile Secure Enclave. The raw coordinates are transformed into a non-reversible mathematical hash vector and signed with your device private key. Even if an attacker gains full access to CipherDID nodes, there are zero biometric images or coordinate templates to extract.'
  },
  {
    id: 'faq-3',
    category: 'Key Recovery & Shamir Sharding',
    question: 'What happens if a user loses their hardware key or mobile device?',
    answer: 'CipherDID incorporates Shamir\'s Secret Sharing (3-of-5 threshold scheme). When initializing your identity vault, your recovery secret is mathematically divided into 5 encrypted polynomial shares: 1 stored in your encrypted cloud backup, 1 with your designated institutional guardian, 1 on an offline paper QR backup, and 2 with chosen social peers. Any 3 shares can reconstruct the private DID key, while 2 shares reveal zero bits of information.'
  },
  {
    id: 'faq-4',
    category: 'JWT & Enterprise Interoperability',
    question: 'Can CipherDID connect directly to existing OAuth 2.0 / OpenID Connect enterprise gateways?',
    answer: 'Yes. CipherDID includes an automated RFC 7519 compliant JSON Web Token (JWT) converter. Once a zero-knowledge proof is cryptographically validated by our edge nodes, a standard RS256 or EdDSA signed JWT is issued with standard subject (`sub: did:key:...`) and custom ZK scope claims. This allows instant drop-in compatibility with Okta, Auth0, AWS Cognito, Keycloak, and internal microservice reverse proxies.'
  },
  {
    id: 'faq-5',
    category: 'Revocation & Real-Time Invalidation',
    question: 'How does revocation work if credentials are decentralized and stored on the user\'s device?',
    answer: 'CipherDID utilizes high-performance cryptographic Dynamic Accumulator Trees synced across on-chain registries (EAS and Polygon ID) and ultra-fast edge Bloom filter caches. When an organization revokes a role or credential, the accumulator root updates in less than 400 milliseconds. Every authentication check queries this root without disclosing who is logging in.'
  }
];

export const PROBLEM_SOLUTION_COMPARISON = {
  legacy: [
    { title: 'Centralized Password & PII Honeypots', desc: 'Central SQL/MongoDB databases store hashed credentials and PII, creating prime targets for breach and ransomware attacks.' },
    { title: 'Credential Stuffing & Replay Vulnerability', desc: 'Stolen credentials from unrelated third-party breaches are used in automated bots against your enterprise endpoints.' },
    { title: 'High Compliance & GDPR/CCPA Liability', desc: 'Storing customer biometric templates and identity data incurs mandatory breach notifications and multimillion-dollar regulatory fines.' },
    { title: 'Slow Manual Verification & SMS OTP Interception', desc: 'SMS authentication is vulnerable to SIM-swapping, SS7 telecom interception, and adds 15-45 seconds of friction.' }
  ],
  cipher: [
    { title: 'Zero Central Passwords or Biometric Storage', desc: 'Users authenticate via decentralized DID keys and client-side zero-knowledge cryptographic proofs. Nothing to leak.' },
    { title: 'Mathematically Immune to Replay Attacks', desc: 'Every ZK-proof uses a single-use Poseidon hash nullifier, ephemeral nonces, and timestamped elliptic curve signatures.' },
    { title: 'Instant W3C & GDPR Privacy-by-Design Compliance', desc: 'Zero cloud PII retention. Mathematical proofs fulfill KYC/AML criteria while freeing you from data privacy liabilities.' },
    { title: 'Sub-20 Millisecond Verification at Global Edge', desc: 'Hardware-accelerated cryptographic validation executed across distributed edge nodes for near-instantaneous sign-in.' }
  ]
};
