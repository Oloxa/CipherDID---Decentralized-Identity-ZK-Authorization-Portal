/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CheckCircle2, X, ShieldAlert, Zap } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  if (!message) return null;

  const isAlert = message.toLowerCase().includes('sybil') || 
                  message.toLowerCase().includes('attack') || 
                  message.toLowerCase().includes('tamper') || 
                  message.toLowerCase().includes('threat');

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full animate-in slide-in-from-bottom-5 duration-300 pointer-events-auto">
      <div className={`p-4 rounded-2xl shadow-2xl border flex items-start gap-3 ${
        isAlert
          ? 'bg-red-950/90 text-white border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)] backdrop-blur-md'
          : 'neu-flat bg-white text-slate-900 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.25)]'
      }`}>
        <div className="shrink-0 mt-0.5">
          {isAlert ? (
            <ShieldAlert className="w-5 h-5 text-red-400" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          )}
        </div>

        <div className="flex-1 text-xs font-mono leading-relaxed">
          <div className="font-bold uppercase tracking-wider mb-0.5 text-[10px] text-slate-400">
            {isAlert ? 'DEFENSE PROTOCOL TRIGGERED' : 'CRYPTOGRAPHIC DISPATCH'}
          </div>
          <div>{message}</div>
        </div>

        <button
          onClick={onClose}
          className="p-1 rounded-lg hover:bg-slate-200/50 text-slate-400 hover:text-slate-600"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
