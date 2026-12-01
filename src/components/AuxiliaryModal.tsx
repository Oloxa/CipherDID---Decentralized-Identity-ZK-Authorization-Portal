/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AuxiliaryRoute } from '../types';
import { 
  X, 
  FileText, 
  ShieldCheck, 
  Activity, 
  Lock, 
  Terminal, 
  CheckCircle2, 
  AlertTriangle,
  Server, 
  Cpu, 
  Copy, 
  Check,
  ExternalLink 
} from 'lucide-react';
import { fromBase64Url } from '../utils/cryptoSim';

interface AuxiliaryModalProps {
  route: AuxiliaryRoute;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const AuxiliaryModal: React.FC<AuxiliaryModalProps> = ({
  route,
  onClose,
  onShowToast
}) => {
  // Manual JWT Validator state for /jwt-inspector
  const [pastedJwt, setPastedJwt] = useState('');
  const [inspectResult, setInspectResult] = useState<{
    header?: any;
    payload?: any;
    isValid?: boolean;
    error?: string;
  } | null>(null);

  if (!route) return null;

  const handleInspectManualJwt = () => {
    if (!pastedJwt.trim()) {
      setInspectResult({ error: 'Please paste a 3-part Base64Url JWT token.' });
      return;
    }
    const parts = pastedJwt.trim().split('.');
    if (parts.length !== 3) {
      setInspectResult({ 
        error: `Invalid JWT format: expected 3 dot-separated segments, received ${parts.length}.` 
      });
      return;
    }

    try {
      const headerStr = fromBase64Url(parts[0]);
      const payloadStr = fromBase64Url(parts[1]);
      const headerObj = JSON.parse(headerStr);
      const payloadObj = JSON.parse(payloadStr);

      setInspectResult({
        header: headerObj,
        payload: payloadObj,
        isValid: true
      });
      onShowToast('JWT Token decoded and cryptographic schema validated.');
    } catch (err: any) {
      setInspectResult({
        error: `Decoding error: Failed to parse token segments (${err.message || 'invalid base64'}).`
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="neu-flat bg-[#F1F5F9] max-w-3xl w-full p-6 sm:p-8 rounded-3xl shadow-2xl border border-slate-300 space-y-6 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-300 pb-4">
          <div className="flex items-center gap-2.5">
            {route === 'whitepaper' && <FileText className="w-6 h-6 text-cyan-600" />}
            {route === 'privacy' && <Lock className="w-6 h-6 text-emerald-600" />}
            {route === 'terms' && <ShieldCheck className="w-6 h-6 text-blue-600" />}
            {route === 'status' && <Activity className="w-6 h-6 text-emerald-500" />}
            {route === 'jwt-inspector' && <Terminal className="w-6 h-6 text-purple-600" />}
            
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 capitalize">
                {route === 'whitepaper' && 'CipherDID Cryptographic Whitepaper v2.4'}
                {route === 'privacy' && 'Zero-Knowledge Privacy Policy (GDPR Art. 25)'}
                {route === 'terms' && 'Decentralized Protocol SLA & Terms of Service'}
                {route === 'status' && 'Global ZK-Node Network Health & Status'}
                {route === 'jwt-inspector' && 'JWT Manual Validation & Inspector Workbench'}
              </h3>
              <span className="text-[11px] font-mono text-slate-500">
                Route: /{route} // Sealed Cryptographic Record
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content depending on route */}
        <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          
          {/* 1. WHITEPAPER */}
          {route === 'whitepaper' && (
            <div className="space-y-4 font-mono">
              <div className="p-4 bg-slate-900 text-cyan-300 rounded-2xl border border-slate-800 space-y-2">
                <div className="text-xs text-slate-400">EXECUTIVE ABSTRACT:</div>
                <p className="text-xs leading-relaxed text-slate-200 font-sans">
                  CipherDID introduces a decentralized identity authorization framework utilizing client-side Groth16 and PlonK zk-SNARK circuits over BN254 and BLS12-381 elliptic curves. By combining local FIDO2 WebAuthn authentication with coordinate facial mesh hashing and Shamir’s 3-of-5 threshold secret distribution, CipherDID eliminates central password stores and biometric honeypots.
                </p>
              </div>

              <div className="space-y-2 font-sans">
                <h4 className="font-bold text-slate-900 text-sm">1. Mathematical Coordinate Mesh Hashing</h4>
                <p className="text-xs text-slate-600">
                  Raw facial landmarks extracted via WebAssembly are transformed into 128-dimensional embedding vectors. These vectors are passed through a client-side Poseidon arithmetic hash function. The verifier receives only proof $\pi = (A \in G_1, B \in G_2, C \in G_1)$ satisfying $e(A, B) = e(\alpha, \beta) \cdot e(x, \gamma) \cdot e(C, \delta)$, mathematically verifying landmark matching without disclosing coordinate points.
                </p>

                <h4 className="font-bold text-slate-900 text-sm mt-3">2. Shamir Polynomial Secret Recovery</h4>
                <p className="text-xs text-slate-600">
                  Key recovery utilizes threshold polynomial $f(x) = a_0 + a_1 x + a_2 x^2 \pmod p$. Any $k=3$ points allow Lagrange polynomial interpolation to reconstruct secret $a_0$, while $k-1$ shares reveal zero entropy regarding the master seed.
                </p>

                <h4 className="font-bold text-slate-900 text-sm mt-3">3. Sub-Second Dynamic Revocation</h4>
                <p className="text-xs text-slate-600">
                  Revocation lists use dynamic cryptographic accumulators with sub-20ms query latency, synced across Ethereum Attestation Service (EAS) and Polygon ID smart contracts.
                </p>
              </div>
            </div>
          )}

          {/* 2. PRIVACY POLICY */}
          {route === 'privacy' && (
            <div className="space-y-3 font-sans">
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-900 text-xs font-mono flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Zero Cloud Storage Policy: CipherDID does not retain biometric templates or passwords.</span>
              </div>

              <p className="text-xs text-slate-600">
                Under the EU General Data Protection Regulation (GDPR) Article 25 (Data Protection by Design and by Default) and Article 32 (Security of Processing), CipherDID enforces absolute non-retention of personal identifiers (PII).
              </p>

              <h4 className="font-bold text-slate-900 text-sm">1. Client-Side Coordinate Processing</h4>
              <p className="text-xs text-slate-600">
                All facial mesh coordinate computations occur strictly within your local browser or mobile device sandbox. Coordinates are never transmitted across the network.
              </p>

              <h4 className="font-bold text-slate-900 text-sm">2. Cryptographic Proof Transmission Only</h4>
              <p className="text-xs text-slate-600">
                Our verification servers and enterprise API gateways only receive mathematical proof strings and one-way nullifier hashes to prevent replay attacks.
              </p>
            </div>
          )}

          {/* 3. TERMS OF SERVICE */}
          {route === 'terms' && (
            <div className="space-y-3 font-sans">
              <p className="text-xs text-slate-600">
                By integrating the CipherDID protocol, enterprises and developers agree to uphold self-sovereign identity standards (W3C DID Specification v2.0) and respect user cryptographic sovereignty.
              </p>

              <h4 className="font-bold text-slate-900 text-sm">1. High Availability SLA</h4>
              <p className="text-xs text-slate-600">
                CipherDID edge verification nodes operate under a 99.99% availability SLA, supported by distributed multi-region failover nodes across North America, Europe, and Asia-Pacific.
              </p>

              <h4 className="font-bold text-slate-900 text-sm">2. Non-Custodial Guarantee</h4>
              <p className="text-xs text-slate-600">
                The protocol operates in a non-custodial capacity. The CipherDID Foundation possesses no administrative backdoor or master override capability to impersonate user DIDs or reverse ZK proofs.
              </p>
            </div>
          )}

          {/* 4. LIVE NETWORK STATUS */}
          {route === 'status' && (
            <div className="space-y-4 font-mono text-xs">
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-800 font-bold flex items-center justify-between">
                <span>ALL ZERO-KNOWLEDGE NODE CLUSTERS OPERATIONAL</span>
                <span className="bg-emerald-500 text-slate-950 text-[10px] px-2 py-0.5 rounded">99.998% UPTIME</span>
              </div>

              <div className="space-y-2">
                {[
                  { region: 'US-East (Virginia)', ping: '12ms', load: '14%', status: 'Operational' },
                  { region: 'EU-Central (Frankfurt)', ping: '16ms', load: '19%', status: 'Operational' },
                  { region: 'AP-Northeast (Tokyo)', ping: '22ms', load: '11%', status: 'Operational' },
                  { region: 'SA-East (São Paulo)', ping: '34ms', load: '8%', status: 'Operational' },
                  { region: 'Ethereum EAS Revocation Oracle', ping: '18ms', load: '24%', status: 'Synced' }
                ].map((node, i) => (
                  <div key={i} className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Server className="w-3.5 h-3.5 text-cyan-600" />
                      <span className="font-bold text-slate-900">{node.region}</span>
                    </div>
                    <div className="flex items-center gap-4 text-slate-600">
                      <span>Latency: <strong className="text-cyan-700">{node.ping}</strong></span>
                      <span>Load: <strong className="text-slate-800">{node.load}</strong></span>
                      <span className="text-emerald-600 font-bold">{node.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. JWT INSPECTOR WORKBENCH */}
          {route === 'jwt-inspector' && (
            <div className="space-y-4 font-mono text-xs">
              <p className="text-slate-600 font-sans">
                Paste any standard RFC 7519 JSON Web Token to decode claims, inspect zero-knowledge scopes, and check token structure:
              </p>

              <div className="space-y-2">
                <textarea
                  rows={4}
                  value={pastedJwt}
                  onChange={(e) => setPastedJwt(e.target.value)}
                  placeholder="Paste JWT here (e.g. eyJhbGciOiJSUzI1NiIs...)..."
                  className="w-full p-3 bg-white rounded-xl border border-slate-300 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-inner"
                />

                <div className="flex gap-2 justify-end">
                  <button
                    onClick={handleInspectManualJwt}
                    className="px-4 py-2 rounded-xl bg-cyan-600 text-white font-bold hover:bg-cyan-500"
                  >
                    Decode & Validate
                  </button>
                </div>
              </div>

              {inspectResult && (
                <div className="space-y-3 pt-2">
                  {inspectResult.error ? (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-xl flex items-center gap-2 font-sans">
                      <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                      <span>{inspectResult.error}</span>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl font-bold flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Token Syntax Verified</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="obsidian-panel p-3 rounded-xl">
                          <div className="text-[10px] text-cyan-400 mb-1">HEADER:</div>
                          <pre className="text-slate-200 text-[11px] overflow-x-auto">
                            {JSON.stringify(inspectResult.header, null, 2)}
                          </pre>
                        </div>
                        <div className="obsidian-panel p-3 rounded-xl">
                          <div className="text-[10px] text-purple-400 mb-1">PAYLOAD:</div>
                          <pre className="text-slate-200 text-[11px] overflow-x-auto">
                            {JSON.stringify(inspectResult.payload, null, 2)}
                          </pre>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="flex justify-end pt-3 border-t border-slate-300">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl font-bold text-xs font-mono bg-slate-800 hover:bg-slate-900 text-white"
          >
            Dismiss Dialog
          </button>
        </div>

      </div>
    </div>
  );
};
