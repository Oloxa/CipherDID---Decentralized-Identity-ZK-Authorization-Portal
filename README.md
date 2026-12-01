# CipherDID: Decentralized Identity & Zero-Knowledge Authorization Portal

CipherDID is a next-generation self-sovereign identity (SSI) and zero-knowledge proof (ZKP) authorization platform built for Chief Information Security Officers (CISOs), SecOps teams, Web3 protocol architects, and enterprise IAM administrators.

CipherDID enables applications to authenticate users cryptographically without central password stores, credential stuffing honeypots, or biometric data exposure.

---

## 🛡️ Core Capabilities

### 1. 3-Stage Interactive Zero-Knowledge Auth Portal
- **Method Selection:** Support for Web3 DID (`did:ethr`, `did:key`, `did:ion`), FIDO2 / WebAuthn Hardware Passkeys, and Local Biometric Face Mesh.
- **Biometric Scanner Simulation:** 4-state state machine (`idle`, `scanning`, `evaluating_proof`, `verified`). Laser vector ring animations, raw coordinate telemetry generation, and Poseidon hash conversion.
- **RFC 7519 JSON Web Token Inspector:** Color-coded 3-segment token breakdown (Red Header, Purple Payload with standard W3C claims, Emerald Signature). Copy raw token, download token payload, and inspect cryptographic scopes.

### 2. Live Security Threat Logging Matrix
- Interactive threat telemetry monitoring ingress authentications with status tags (`Verified`, `Flagged`, `Blocked`).
- **Simulated Attack Injectors:**
  - *Sybil Attack Defense:* Simulates synthesized node flood blocked via nullifier collision checks.
  - *Replay Attack Ingress:* Simulates expired nonce re-broadcasting blocked outside validity window.
  - *Key Stuffing Filter:* Simulates dump enumeration blocked at curve boundary.
- Real-time Threat Level Bar in dual-tier header with responsive active counter.

### 3. Asset Bento Block System (Asymmetric 4-Card Suite)
- **Subsystem 01 (Sharded Key Architecture):** Interactive Shamir's Secret Sharing (SSS) key reconstruction diagram. Supports 3-of-5 and 2-of-3 threshold schemes with clickable shard selectors.
- **Subsystem 02 (Zero-Biometric Storage):** Real-time transformation of client coordinates to non-reversible Poseidon hashes.
- **Subsystem 03 (On-Chain Revocation Registry):** Real-time Merkle accumulator tree query with latency test.
- **Subsystem 04 (Cross-Chain Attestation):** Multi-chain credential porting across Ethereum, Arbitrum, Solana, and Cosmos.

### 4. Problem vs. Solution Architectural Comparison
- Side-by-side contrast of Legacy Centralized IAM (honeypots, $4.88M average breach cost, SMS OTP hijacking) versus CipherDID ZK Vaults (zero stored secrets, client-side proof generation).

### 5. ZK-Proof Gas & Latency ROI Calculator
- Interactive sliders for Daily Active Authentications (1,000 to 10,000,000) and Identity Claim Complexity.
- Outputs live annual dollar savings ($/yr) and authentication latency reduction (ms).
- Preset benchmarks for quick comparison.
- Three transparent enterprise pricing tiers (Developer Sandbox, Growth Protocol, Enterprise Dedicated).

### 6. Verified Security Audits & Compliance Grid
- Independent formal verification badges from CertiK, Trail of Bits, SOC2 Type II, ISO 27701, and GDPR Article 25.
- Modal inspector to view cryptographic certificate hashes, verification dates, and report links.
- Immunefi-managed $2.5M continuous pen-testing bounty pool callout.

### 7. Production Enterprise Case Studies Gallery
- Tabbed production deployments across DeFi Protocols (Aetheria Prime), Regulated Neo-Banks (Helios Capital), Healthcare Portals (OmniHealth), and Sovereign Government IDs (Nordic Baltic Federation).

### 8. Interactive Security FAQ
- Neumorphic accordion answering queries on key recovery, biometric privacy guarantees, passkey fallbacks, and JWT revocation logic.

### 9. Encrypted Enterprise Onboarding Consultation Form
- Form with strict corporate email domain validation (blocks generic freemail domains like `@gmail.com` and `@yahoo.com`).
- Simulates request encryption and ZK-key generation with active progress spinner and floating toast notification.
- Direct WhatsApp instant connection link.

### 10. Auxiliary Modal Dialogs
- `/whitepaper`: Technical Architecture Whitepaper v2.4 (Groth16/PlonK zk-SNARK specs, BN254/BLS12-381 curves).
- `/privacy`: Zero-Knowledge Data Retain Policy under GDPR Article 25.
- `/terms`: Decentralized Protocol SLA & Terms of Service.
- `/status`: Global node cluster telemetry and ping monitor.
- `/jwt-inspector`: Standalone manual JWT paste & decode tool.

---

## 🎨 Design System

- **Style:** Cyberpunk Neumorphic & High-Tech Titanium Slate Hybrid.
- **Palette:** 
  - Ice Titanium Slate (`#E2E8F0`, `#F1F5F9`)
  - Obsidian Core (`#0F172A`, `#0B1120`)
  - Laser Cyan (`#00F0FF`, `#06B6D4`)
  - Cobalt Pulse (`#2563EB`, `#3B82F6`)
  - Neon Emerald (`#10B981`)
  - Threat Crimson (`#EF4444`)
- **Typography:** `Space Grotesk` for headlines, `JetBrains Mono` for cryptographic streams and code blocks, `Plus Jakarta Sans` for body text.
- **Shadows:** High-tactile dual-light extruded neumorphic shadows and obsidian inset code panels.

---

## 🚀 Running the Project

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```
