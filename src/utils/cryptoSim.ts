/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DecodedJwtHeader, DecodedJwtPayload, GeneratedTokenData, ThreatLogItem } from '../types';

// Simple Base64URL encoder/decoder
export function toBase64Url(str: string): string {
  return btoa(unescape(encodeURIComponent(str)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

export function fromBase64Url(str: string): string {
  let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) {
    base64 += '=';
  }
  try {
    return decodeURIComponent(escape(atob(base64)));
  } catch {
    return atob(base64);
  }
}

// Generate realistic DID strings
export function generateRandomDid(method: 'key' | 'ion' | 'ethr' = 'key'): string {
  const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  let rand = '';
  for (let i = 0; i < 32; i++) {
    rand += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  if (method === 'ion') {
    return `did:ion:Ei${rand.substring(0, 24)}...`;
  }
  if (method === 'ethr') {
    return `did:ethr:0x${rand.substring(0, 16).toLowerCase()}...`;
  }
  return `did:key:z6Mk${rand.substring(0, 22)}`;
}

// Generate Hex hash of arbitrary length
export function generateHexHash(len: number = 32): string {
  const hex = '0123456789abcdef';
  let res = '';
  for (let i = 0; i < len; i++) {
    res += hex.charAt(Math.floor(Math.random() * hex.length));
  }
  return res;
}

// Deterministic signature simulation
export function computeSimulatedSignature(headerB64: string, payloadB64: string): string {
  const combined = headerB64 + '.' + payloadB64 + 'CIPHER_DID_MASTER_SECURE_SECRET_2026';
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    hash = (hash << 5) - hash + combined.charCodeAt(i);
    hash |= 0;
  }
  const hexPart = Math.abs(hash).toString(16).padStart(8, '0');
  return toBase64Url(`sig_ed25519_zk_${hexPart}_` + generateHexHash(24));
}

// Build standard verifiable JWT
export function createVerifiableJwt(did: string, authMethod: string): GeneratedTokenData {
  const now = Math.floor(Date.now() / 1000);
  const exp = now + 3600; // 1 hr validity

  const header: DecodedJwtHeader = {
    alg: 'RS256',
    typ: 'JWT',
    kid: `${did}#key-1`,
    zkEngine: 'Groth16-zkSNARK-v2.4'
  };

  const payload: DecodedJwtPayload = {
    iss: 'https://auth.cipherdid.network/v1',
    sub: did,
    aud: 'https://api.enterprise-gateway.internal',
    iat: now,
    nbf: now,
    exp: exp,
    jti: `urn:uuid:${generateHexHash(8)}-${generateHexHash(4)}-4${generateHexHash(3)}-a${generateHexHash(3)}-${generateHexHash(12)}`,
    scope: [
      'did:auth:read',
      'did:claims:zk-verify',
      'biometric:non-storage-proof',
      'revocation:status-fresh'
    ],
    zkProof: {
      proofSystem: 'zk-SNARK/PlonK-Arithmetized',
      merkleRoot: `0x${generateHexHash(40)}`,
      nullifierHash: `0x${generateHexHash(32)}`,
      verificationKeyId: 'vk_poseidon_circuit_4096',
      biometricZeroStorage: true
    },
    didDocument: {
      id: did,
      verificationMethod: authMethod === 'biometric_mesh' ? 'FacialCoordinateVectorProof' : 'Ed25519VerificationKey2020',
      attestationLevel: 'NIST-SP-800-63-3-AAL3'
    }
  };

  const headerB64 = toBase64Url(JSON.stringify(header));
  const payloadB64 = toBase64Url(JSON.stringify(payload));
  const signature = computeSimulatedSignature(headerB64, payloadB64);
  const rawToken = `${headerB64}.${payloadB64}.${signature}`;

  return {
    rawToken,
    header,
    payload,
    signature,
    isValidSignature: true,
    generatedAt: new Date().toISOString()
  };
}

// Format date nicely
export function formatUtcTimestamp(): string {
  const now = new Date();
  return now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
}

// Mock initial threat events
export function getInitialThreatLogs(): ThreatLogItem[] {
  return [
    {
      id: 'log-1',
      timestamp: '16:30:42 UTC',
      didOrigin: 'did:key:z6Mku7Xb9Vf2...k81p',
      method: 'Biometric Vector ZK',
      ipHash: '194.26.***.112 (Frankfurt)',
      location: 'Frankfurt, DE',
      threatIndex: 3,
      status: 'Passed'
    },
    {
      id: 'log-2',
      timestamp: '16:30:19 UTC',
      didOrigin: 'did:ion:EiB7a0X...qM92',
      method: 'Web3 MetaMask DID',
      ipHash: '82.102.***.45 (Tokyo)',
      location: 'Tokyo, JP',
      threatIndex: 9,
      status: 'Passed'
    },
    {
      id: 'log-3',
      timestamp: '16:29:55 UTC',
      didOrigin: 'did:ethr:0x4d98...c210',
      method: 'Hardware Passkey',
      ipHash: '104.28.***.89 (Ashburn)',
      location: 'Ashburn, US',
      threatIndex: 12,
      status: 'Passed'
    },
    {
      id: 'log-4',
      timestamp: '16:28:34 UTC',
      didOrigin: 'did:key:z6Mkp22...00fa',
      method: 'ZK Merkle Claim',
      ipHash: '185.220.***.7 (Tor Exit Node)',
      location: 'Amsterdam, NL',
      threatIndex: 78,
      status: 'Challenge Requested'
    },
    {
      id: 'log-5',
      timestamp: '16:27:02 UTC',
      didOrigin: 'did:key:z6Mk888...evil',
      method: 'Simulated Replay Attack',
      ipHash: '45.154.***.21 (Seychelles)',
      location: 'Victoria, SC',
      threatIndex: 96,
      status: 'Blocked',
      attackType: 'Replay Signature Mismatch'
    }
  ];
}
