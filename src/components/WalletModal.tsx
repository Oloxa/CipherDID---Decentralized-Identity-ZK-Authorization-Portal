/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Lock, CheckCircle2, Key, Loader2, ArrowRight, Shield } from 'lucide-react';
import { generateRandomDid } from '../utils/cryptoSim';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  connectedDid: string | null;
  onConnect: (did: string) => void;
  onDisconnect: () => void;
}

export const WalletModal: React.FC<WalletModalProps> = ({
  isOpen,
  onClose,
  connectedDid,
  onConnect,
  onDisconnect
}) => {
  const [connectingWallet, setConnectingWallet] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSelectWallet = (walletId: string, method: 'ethr' | 'key' | 'ion') => {
    setConnectingWallet(walletId);
    setTimeout(() => {
      const freshDid = generateRandomDid(method);
      onConnect(freshDid);
      setConnectingWallet(null);
      onClose();
    }, 1200);
  };

  const walletOptions = [
    { id: 'metamask', name: 'MetaMask / Web3 DID', icon: '🦊', method: 'ethr' as const, sub: 'Ethereum, Arbitrum, Polygon' },
    { id: 'phantom', name: 'Phantom / Solana DID', icon: '👻', method: 'key' as const, sub: 'Ed25519 Curve25519' },
    { id: 'ledger', name: 'Ledger / Hardware Security Key', icon: '🛡️', method: 'key' as const, sub: 'FIDO2 / WebAuthn AAL3' },
    { id: 'ion', name: 'Identity Overlay Network (ION)', icon: '⚡', method: 'ion' as const, sub: 'Bitcoin Sidetree DID' },
    { id: 'walletconnect', name: 'WalletConnect v2.0', icon: '🔗', method: 'ethr' as const, sub: 'Multi-chain protocol relay' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="neu-flat bg-white max-w-md w-full p-6 rounded-3xl shadow-2xl border border-slate-200 space-y-5 animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-cyan-600" />
            <h3 className="font-bold text-slate-900 text-base">Connect Decentralized Wallet</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {connectedDid ? (
          <div className="space-y-4 py-2">
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-900 space-y-1">
              <div className="text-xs font-mono font-bold text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ACTIVE DID SESSION CONNECTED
              </div>
              <div className="font-mono text-xs font-bold break-all text-emerald-950 pt-1">
                {connectedDid}
              </div>
            </div>

            <div className="text-xs text-slate-600">
              Your wallet signature powers zero-knowledge authorization claims across all CipherDID protected gateways.
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => {
                  onDisconnect();
                  onClose();
                }}
                className="flex-1 py-2.5 rounded-xl text-xs font-mono font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200"
              >
                Disconnect Session
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl text-xs font-mono font-bold text-white bg-slate-800 hover:bg-slate-900"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs text-slate-600">
              Select your Web3 wallet or hardware key to derive your self-sovereign DID subject identifier:
            </p>

            <div className="space-y-2">
              {walletOptions.map((opt) => (
                <button
                  key={opt.id}
                  disabled={connectingWallet !== null}
                  onClick={() => handleSelectWallet(opt.id, opt.method)}
                  className="w-full p-3 rounded-2xl text-left border border-slate-200 hover:border-cyan-400 hover:bg-slate-50 transition-all flex items-center justify-between group disabled:opacity-50"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{opt.icon}</span>
                    <div>
                      <div className="text-xs font-bold text-slate-900 group-hover:text-cyan-700">
                        {opt.name}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono">
                        {opt.sub}
                      </div>
                    </div>
                  </div>

                  {connectingWallet === opt.id ? (
                    <Loader2 className="w-4 h-4 animate-spin text-cyan-600" />
                  ) : (
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 group-hover:translate-x-0.5 transition-all" />
                  )}
                </button>
              ))}
            </div>

            <div className="pt-2 text-[11px] font-mono text-slate-500 text-center flex items-center justify-center gap-1">
              <Shield className="w-3.5 h-3.5 text-cyan-600" />
              <span>Non-custodial: Private keys never leave your secure client device.</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
