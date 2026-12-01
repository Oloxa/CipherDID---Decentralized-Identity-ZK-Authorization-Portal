/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ThreatLogItem, ThreatStatus } from '../types';
import { getInitialThreatLogs, generateHexHash, formatUtcTimestamp } from '../utils/cryptoSim';
import { 
  Activity, 
  ShieldAlert, 
  Search, 
  Filter, 
  Download, 
  AlertOctagon, 
  RefreshCcw, 
  CheckCircle, 
  Clock, 
  Globe, 
  Radio, 
  Flame,
  Zap
} from 'lucide-react';

interface ThreatMatrixProps {
  threatLogs: ThreatLogItem[];
  onInjectThreat: (type: 'sybil' | 'replay' | 'brute') => void;
  threatCounter: number;
}

export const ThreatMatrix: React.FC<ThreatMatrixProps> = ({
  threatLogs,
  onInjectThreat,
  threatCounter
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | ThreatStatus>('ALL');
  const [riskFilter, setRiskFilter] = useState<'ALL' | 'LOW' | 'MED' | 'HIGH'>('ALL');

  // Filter logic
  const filteredLogs = threatLogs.filter(log => {
    // Search filter
    const matchesSearch = 
      log.didOrigin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.method.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.ipHash.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!matchesSearch) return false;

    // Status filter
    if (statusFilter !== 'ALL' && log.status !== statusFilter) return false;

    // Risk score filter
    if (riskFilter === 'LOW' && log.threatIndex >= 25) return false;
    if (riskFilter === 'MED' && (log.threatIndex < 25 || log.threatIndex > 75)) return false;
    if (riskFilter === 'HIGH' && log.threatIndex <= 75) return false;

    return true;
  });

  const exportLogsAsJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(threatLogs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `cipherdid-threat-matrix-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <section id="threat-matrix" className="py-16 px-4 sm:px-6 bg-[#E2E8F0] scroll-mt-20">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-300 pb-5">
          <div>
            <div className="flex items-center gap-2 text-red-600 font-mono text-xs font-bold uppercase tracking-wider mb-1">
              <Activity className="w-4 h-4 animate-pulse" />
              <span>REAL-TIME AUDIT DISPATCH & ZERO-TRUST WORKSPACE</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight flex items-center gap-3">
              Security Threat Logging Matrix
              {threatCounter > 0 && (
                <span className="bg-red-500 text-white text-xs font-mono px-2.5 py-0.5 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.4)]">
                  {threatCounter} Threats Intercepted
                </span>
              )}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-1 max-w-2xl">
              High-density, tamper-proof cryptographic audit log recording simulated global access requests, zero-knowledge verification proofs, and automated defense interceptions.
            </p>
          </div>

          {/* Threat Injection Control Suite */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-bold text-slate-500 mr-1 hidden sm:inline-block">INJECT ATTACK:</span>
            
            <button
              id="threat-btn-sybil"
              onClick={() => onInjectThreat('sybil')}
              className="neu-flat-interactive px-3 py-2 rounded-xl text-xs font-mono font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-300 flex items-center gap-1.5 active:scale-95"
            >
              <Flame className="w-3.5 h-3.5 text-red-600" />
              <span>Simulate Sybil Attack</span>
            </button>

            <button
              id="threat-btn-replay"
              onClick={() => onInjectThreat('replay')}
              className="neu-flat-interactive px-3 py-2 rounded-xl text-xs font-mono font-bold text-amber-600 bg-amber-50 hover:bg-amber-100 border border-amber-300 flex items-center gap-1.5 active:scale-95"
            >
              <RefreshCcw className="w-3.5 h-3.5 text-amber-600" />
              <span>Simulate Replay Attempt</span>
            </button>

            <button
              id="threat-btn-brute"
              onClick={() => onInjectThreat('brute')}
              className="neu-flat-interactive px-3 py-2 rounded-xl text-xs font-mono font-bold text-purple-600 bg-purple-50 hover:bg-purple-100 border border-purple-300 flex items-center gap-1.5 active:scale-95"
            >
              <AlertOctagon className="w-3.5 h-3.5 text-purple-600" />
              <span>Simulate Key Stuffing</span>
            </button>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="neu-flat p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="threat-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search DID origin, IP, location..."
              className="w-full pl-10 pr-4 py-2 bg-white rounded-xl text-xs font-mono border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-inner"
            />
          </div>

          {/* Filter Dropdowns & Export */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
            
            {/* Status Filter */}
            <select
              id="threat-status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="px-3 py-2 bg-white rounded-xl text-xs font-mono border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm"
            >
              <option value="ALL">Status: All Access</option>
              <option value="Passed">Passed (Valid ZK)</option>
              <option value="Challenge Requested">Challenge Requested</option>
              <option value="Blocked">Blocked (Threat)</option>
            </select>

            {/* Risk Filter */}
            <select
              id="threat-risk-filter"
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value as any)}
              className="px-3 py-2 bg-white rounded-xl text-xs font-mono border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm"
            >
              <option value="ALL">Risk: All Indices</option>
              <option value="LOW">Low (&lt; 25%)</option>
              <option value="MED">Medium (25 - 75%)</option>
              <option value="HIGH">High Critical (&gt; 75%)</option>
            </select>

            {/* Export JSON button */}
            <button
              id="threat-export-btn"
              onClick={exportLogsAsJson}
              title="Export Log Audit Trail"
              className="neu-flat-interactive px-3 py-2 rounded-xl text-xs font-mono font-semibold text-slate-800 bg-white border border-slate-200 flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-cyan-600" />
              <span>Export Audit</span>
            </button>
          </div>
        </div>

        {/* High-Density Real-Time Audit Table */}
        <div className="neu-flat rounded-2xl overflow-hidden border border-slate-300 shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-[#0F172A] text-slate-300 border-b border-slate-700 uppercase text-[10px] tracking-wider select-none">
                <tr>
                  <th className="py-3 px-4">TIMESTAMP</th>
                  <th className="py-3 px-4">DID ORIGIN SUBJECT</th>
                  <th className="py-3 px-4">VERIFICATION METHOD</th>
                  <th className="py-3 px-4">IP HASH</th>
                  <th className="py-3 px-4">GEO LOCATION</th>
                  <th className="py-3 px-4">THREAT INDEX</th>
                  <th className="py-3 px-4">VERIFICATION STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white/70">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-500 font-sans">
                      No security audit events match the active search or risk filters.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => {
                    const isBlocked = log.status === 'Blocked';
                    const isChallenge = log.status === 'Challenge Requested';
                    return (
                      <tr 
                        key={log.id} 
                        className={`transition-colors hover:bg-slate-50 ${
                          log.isSimulated 
                            ? 'bg-red-50/80 font-semibold border-l-4 border-l-red-500' 
                            : ''
                        }`}
                      >
                        {/* Timestamp */}
                        <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-400" />
                            {log.timestamp}
                          </span>
                        </td>

                        {/* DID Origin */}
                        <td className="py-3 px-4 font-bold text-slate-900 whitespace-nowrap">
                          <span className="bg-slate-100 px-2 py-0.5 rounded border border-slate-300 text-slate-800">
                            {log.didOrigin}
                          </span>
                        </td>

                        {/* Method */}
                        <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
                          {log.method}
                        </td>

                        {/* IP Hash */}
                        <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                          {log.ipHash}
                        </td>

                        {/* Location */}
                        <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
                          <span className="flex items-center gap-1">
                            <Globe className="w-3 h-3 text-cyan-600" />
                            {log.location}
                          </span>
                        </td>

                        {/* Threat Index */}
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span className={`font-bold ${
                              log.threatIndex > 70 ? 'text-red-600' :
                              log.threatIndex > 25 ? 'text-amber-600' : 'text-emerald-600'
                            }`}>
                              {log.threatIndex}%
                            </span>
                            <div className="w-16 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                              <div 
                                className={`h-full ${
                                  log.threatIndex > 70 ? 'bg-red-500' :
                                  log.threatIndex > 25 ? 'bg-amber-500' : 'bg-emerald-500'
                                }`}
                                style={{ width: `${log.threatIndex}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* Status */}
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            isBlocked ? 'bg-red-100 text-red-800 border border-red-300' :
                            isChallenge ? 'bg-amber-100 text-amber-800 border border-amber-300' :
                            'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          }`}>
                            {isBlocked ? <AlertOctagon className="w-3 h-3 text-red-600" /> :
                             isChallenge ? <ShieldAlert className="w-3 h-3 text-amber-600" /> :
                             <CheckCircle className="w-3 h-3 text-emerald-600" />}
                            <span>{log.status}</span>
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Real-time Ticker Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
          <div className="neu-flat p-3 rounded-xl flex items-center justify-between">
            <span className="text-slate-500">INGRESS REQUESTS:</span>
            <span className="font-bold text-slate-900">4,120 / min</span>
          </div>
          <div className="neu-flat p-3 rounded-xl flex items-center justify-between">
            <span className="text-slate-500">NULLIFIER REJECTION:</span>
            <span className="font-bold text-emerald-600">100% Rate</span>
          </div>
          <div className="neu-flat p-3 rounded-xl flex items-center justify-between">
            <span className="text-slate-500">ZK-CIRCUIT LOAD:</span>
            <span className="font-bold text-cyan-700">14.2%</span>
          </div>
          <div className="neu-flat p-3 rounded-xl flex items-center justify-between">
            <span className="text-slate-500">TAMPER DEFENSE:</span>
            <span className="font-bold text-slate-900">ACTIVE</span>
          </div>
        </div>

      </div>
    </section>
  );
};
