/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AuthMethod = 
  | 'web3_did'
  | 'passkey'
  | 'biometric_mesh'
  | 'zk_claim';

export type ScanStep = 'IDLE' | 'SCANNING' | 'COMPUTING_ZK' | 'VERIFIED';

export interface DecodedJwtHeader {
  alg: string;
  typ: string;
  kid: string;
  zkEngine: string;
}

export interface DecodedJwtPayload {
  iss: string;
  sub: string;
  aud: string;
  exp: number;
  nbf: number;
  iat: number;
  jti: string;
  scope: string[];
  zkProof: {
    proofSystem: string;
    merkleRoot: string;
    nullifierHash: string;
    verificationKeyId: string;
    biometricZeroStorage: boolean;
  };
  didDocument: {
    id: string;
    verificationMethod: string;
    attestationLevel: string;
  };
}

export interface GeneratedTokenData {
  rawToken: string;
  header: DecodedJwtHeader;
  payload: DecodedJwtPayload;
  signature: string;
  isValidSignature: boolean;
  generatedAt: string;
}

export type ThreatStatus = 'Passed' | 'Challenge Requested' | 'Blocked';

export interface ThreatLogItem {
  id: string;
  timestamp: string;
  didOrigin: string;
  method: string;
  ipHash: string;
  location: string;
  threatIndex: number; // 0 - 100%
  status: ThreatStatus;
  attackType?: string;
  isSimulated?: boolean;
}

export interface BentoCardData {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
}

export interface EnterpriseCaseStudy {
  id: string;
  category: string;
  title: string;
  client: string;
  metricLabel: string;
  metricValue: string;
  description: string;
  architectureHighlight: string;
  technologies: string[];
}

export interface SecurityAuditItem {
  id: string;
  auditor: string;
  badge: string;
  status: string;
  certHash: string;
  scope: string;
  date: string;
  reportUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface OnboardingFormData {
  fullName: string;
  corporateEmail: string;
  companyName: string;
  activeUsersRange: string;
  integrationType: string;
  phoneWhatsapp: string;
  zkRequirements: string;
}

export type AuxiliaryRoute = 
  | 'portal'
  | 'scanner'
  | 'threat-matrix'
  | 'jwt-inspector'
  | 'bento'
  | 'pricing'
  | 'privacy'
  | 'terms'
  | 'whitepaper'
  | 'audits'
  | 'status'
  | null;
