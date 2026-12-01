/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Zap, CheckCircle2, Copy, Check, Lock, Terminal, RefreshCw, Key } from 'lucide-react';
import { createVerifiableJwt, generateRandomDid } from '../utils/cryptoSim';

interface QuickAuthDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  connectedDid: string | null;
  onShowToast: (msg: string) => void;
}

export const QuickAuthDrawer: React.FC<QuickAuthDrawerProps> = ({
  isOpen,
  onClose,
  connectedDid,
  onShowToast
}) => {
  const [did] = useState(connectedDid || 'did:key:z6Mku7Xb9Vf2Lp89Q1aNzBv5C4mK3j81p');
  const [tokenData, setTokenData] = useState(() => createVerifiableJwt(did, 'quick_auth'));
  const [copied, setCopied] = useState(false);
  const [authenticating, setAuthenticating] = useState(false);

  if (!isOpen) return null;

  const handleQuickVerify = () => {
    setAuthenticating(true);
    setTimeout(() => {
      const freshDid = generateRandomDid('key');
      const fresh = createVerifiableJwt(freshDid, 'quick_auth');
      setTokenData(fresh);
      setAuthenticating(false);
      onShowToast('Quick ZK-Proof evaluated and verified in 14ms!');
    }, 800);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(tokenData.rawToken);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-[#E2E8F0] h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-250 border-l border-slate-300">
        
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-300 pb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-cyan-500 text-slate-950 flex items-center justify-center font-bold shadow-md">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">Quick-Auth Drawer</h3>
                <p className="text-[10px] font-mono text-slate-500">Sub-20ms Ephemeral ZK Attestation</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-1.5 rounded-xl hover:bg-slate-300 text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Info */}
          <div className="p-4 neu-flat rounded-2xl space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-500">SUBJECT IDENTIFIER:</span>
              <span className="text-emerald-700 font-bold">READY</span>
            </div>
            <div className="text-xs font-mono font-bold text-slate-900 break-all bg-white p-2 rounded-xl border border-slate-200">
              {tokenData.payload.sub}
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={handleQuickVerify}
            disabled={authenticating}
            className="w-full neu-flat-interactive py-3 px-4 rounded-2xl font-bold text-xs font-mono text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${authenticating ? 'animate-spin' : ''}`} />
            <span>{authenticating ? 'Computing Edge ZK Proof...' : 'Generate New Quick ZK Proof'}</span>
          </button>

          {/* Fast Token Terminal Preview */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-600 font-bold flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5 text-cyan-600" />
                GENERATED BEARER JWT:
              </span>
              <button
                onClick={handleCopy}
                className="text-cyan-700 font-bold flex items-center gap-1 hover:underline"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="obsidian-panel p-3 rounded-2xl text-[11px] font-mono text-slate-300 break-all max-h-48 overflow-y-auto leading-relaxed">
              <span className="text-red-400">{tokenData.rawToken.split('.')[0]}</span>
              <span className="text-slate-500">.</span>
              <span className="text-purple-400">{tokenData.rawToken.split('.')[1]}</span>
              <span className="text-slate-500">.</span>
              <span className="text-emerald-400">{tokenData.rawToken.split('.')[2]}</span>
            </div>
          </div>

          <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
            <div className="font-bold text-slate-800 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              RFC 7519 Enterprise Ready
            </div>
            <p className="text-[11px]">
              Can be passed directly into HTTP headers as <code className="bg-slate-100 px-1 py-0.5 rounded text-cyan-700">Authorization: Bearer &lt;token&gt;</code> to any downstream microservice.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-300 flex justify-between items-center text-xs font-mono text-slate-500">
          <span>CipherDID Gateway v2.8</span>
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 text-white font-bold rounded-xl"
          >
            Close Drawer
          </button>
        </div>

      </div>
    </div>
  );
};
