/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { OnboardingFormData } from '../types';
import { ShieldCheck, Lock, Send, Loader2, MessageSquare, AlertCircle, CheckCircle2 } from 'lucide-react';

interface OnboardingFormProps {
  onShowToast: (message: string) => void;
}

export const OnboardingForm: React.FC<OnboardingFormProps> = ({ onShowToast }) => {
  const [formData, setFormData] = useState<OnboardingFormData>({
    fullName: '',
    corporateEmail: '',
    companyName: '',
    activeUsersRange: '50,000 - 500,000',
    integrationType: 'Enterprise OAuth / OIDC ZK-Bridge',
    phoneWhatsapp: '',
    zkRequirements: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Corporate email validation logic
  const validateCorporateEmail = (email: string): string | null => {
    if (!email.trim()) return 'Corporate email is required.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 'Please enter a valid email address.';

    const freemailDomains = [
      'gmail.com',
      'yahoo.com',
      'hotmail.com',
      'outlook.com',
      'aol.com',
      'icloud.com',
      'mail.com',
      'protonmail.com',
      'zoho.com'
    ];
    const domain = email.split('@')[1]?.toLowerCase();
    if (domain && freemailDomains.includes(domain)) {
      return 'Please use your corporate work email (personal email domains like @gmail.com or @yahoo.com are restricted for enterprise onboarding).';
    }
    return null;
  };

  const handleChange = (field: keyof OnboardingFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear field error on edit
    if (errors[field]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required.';
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required.';

    const emailError = validateCorporateEmail(formData.corporateEmail);
    if (emailError) newErrors.corporateEmail = emailError;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Submit animation with encryption simulation
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      onShowToast("Integration Audit Request Logged! A SecOps Engineer will review your architecture within 2 hours.");
    }, 2400);
  };

  return (
    <section id="onboarding-form" className="py-16 px-4 sm:px-6 bg-[#E2E8F0]">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Section Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold text-slate-700 bg-[#F1F5F9] border border-slate-300">
            <Lock className="w-3.5 h-3.5 text-cyan-600" />
            <span>ENTERPRISE IAM INTEGRATION CONSULTATION</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Encrypted Enterprise Architecture Onboarding
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Schedule a confidential zero-knowledge threat assessment and receive customized Circom/SnarkJS identity circuits for your infrastructure.
          </p>
        </div>

        {/* Form Container */}
        <div className="neu-flat p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl relative overflow-hidden">
          
          {submitted ? (
            <div className="py-12 text-center space-y-4 animate-in fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Audit Request Cryptographically Sealed
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <strong>{formData.fullName}</strong>. Your enterprise inquiry has been encrypted with our SecOps public key and routed to the lead identity architect.
              </p>
              <div className="pt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-mono font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50"
                >
                  Submit Another Consultation
                </button>
                <a
                  href="https://wa.me/2349032486346?text=I%20am%20interested%20in%20Decentralized%20Identity%20Security%20Portal%20Onboarding"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl text-xs font-mono font-bold text-white bg-emerald-600 hover:bg-emerald-500 flex items-center gap-1.5 shadow-md"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Direct WhatsApp Channel</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label htmlFor="onboarding-full-name" className="text-xs font-mono font-bold text-slate-700 uppercase">
                    Full Name *
                  </label>
                  <input
                    id="onboarding-full-name"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="e.g. Dr. Alex Vance"
                    className={`w-full p-3 bg-white rounded-xl text-xs font-mono border ${
                      errors.fullName 
                        ? 'border-red-500 ring-1 ring-red-500' 
                        : 'border-slate-300 focus:ring-2 focus:ring-cyan-400'
                    } text-slate-900 shadow-inner focus:outline-none`}
                  />
                  {errors.fullName && (
                    <div className="text-[11px] text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.fullName}</span>
                    </div>
                  )}
                </div>

                {/* Company Name */}
                <div className="space-y-1.5">
                  <label htmlFor="onboarding-company-name" className="text-xs font-mono font-bold text-slate-700 uppercase">
                    Company / Protocol Name *
                  </label>
                  <input
                    id="onboarding-company-name"
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => handleChange('companyName', e.target.value)}
                    placeholder="e.g. Aetheria Financial Labs"
                    className={`w-full p-3 bg-white rounded-xl text-xs font-mono border ${
                      errors.companyName 
                        ? 'border-red-500 ring-1 ring-red-500' 
                        : 'border-slate-300 focus:ring-2 focus:ring-cyan-400'
                    } text-slate-900 shadow-inner focus:outline-none`}
                  />
                  {errors.companyName && (
                    <div className="text-[11px] text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.companyName}</span>
                    </div>
                  )}
                </div>

                {/* Corporate Email */}
                <div className="space-y-1.5 sm:col-span-2">
                  <div className="flex items-center justify-between">
                    <label htmlFor="onboarding-corporate-email" className="text-xs font-mono font-bold text-slate-700 uppercase">
                      Corporate Work Email * (Personal domains restricted)
                    </label>
                    <span className="text-[10px] text-slate-500 font-mono">No @gmail.com or @yahoo.com</span>
                  </div>
                  <input
                    id="onboarding-corporate-email"
                    type="email"
                    value={formData.corporateEmail}
                    onChange={(e) => handleChange('corporateEmail', e.target.value)}
                    placeholder="e.g. alex.vance@aetheria.io"
                    className={`w-full p-3 bg-white rounded-xl text-xs font-mono border ${
                      errors.corporateEmail 
                        ? 'border-red-500 ring-1 ring-red-500' 
                        : 'border-slate-300 focus:ring-2 focus:ring-cyan-400'
                    } text-slate-900 shadow-inner focus:outline-none`}
                  />
                  {errors.corporateEmail && (
                    <div className="text-[11px] text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.corporateEmail}</span>
                    </div>
                  )}
                </div>

                {/* Expected Active Users */}
                <div className="space-y-1.5">
                  <label htmlFor="onboarding-active-users" className="text-xs font-mono font-bold text-slate-700 uppercase">
                    Expected Active Users Range
                  </label>
                  <select
                    id="onboarding-active-users"
                    value={formData.activeUsersRange}
                    onChange={(e) => handleChange('activeUsersRange', e.target.value)}
                    className="w-full p-3 bg-white rounded-xl text-xs font-mono border border-slate-300 text-slate-800 shadow-inner focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <option value="1,000 - 50,000">1,000 - 50,000 Users</option>
                    <option value="50,000 - 500,000">50,000 - 500,000 Users</option>
                    <option value="500,000 - 5,000,000">500,000 - 5,000,000 Users</option>
                    <option value="5,000,000+">5,000,000+ (Tier-1 Global Scale)</option>
                  </select>
                </div>

                {/* Integration Type */}
                <div className="space-y-1.5">
                  <label htmlFor="onboarding-integration-type" className="text-xs font-mono font-bold text-slate-700 uppercase">
                    Primary Integration Type
                  </label>
                  <select
                    id="onboarding-integration-type"
                    value={formData.integrationType}
                    onChange={(e) => handleChange('integrationType', e.target.value)}
                    className="w-full p-3 bg-white rounded-xl text-xs font-mono border border-slate-300 text-slate-800 shadow-inner focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <option value="Enterprise OAuth / OIDC ZK-Bridge">Enterprise OAuth / OIDC ZK-Bridge</option>
                    <option value="Web3 DeFi Protocol (Sybil Resistance)">Web3 DeFi Protocol (Sybil Resistance)</option>
                    <option value="Neo-Bank / FIDO2 Hardware Passkeys">Neo-Bank / FIDO2 Hardware Passkeys</option>
                    <option value="Healthcare HIPAA Zero-Knowledge">Healthcare HIPAA Zero-Knowledge</option>
                    <option value="Government Digital ID Federation">Government Digital ID Federation</option>
                  </select>
                </div>

                {/* WhatsApp / Phone (Direct channel) */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="onboarding-phone-whatsapp" className="text-xs font-mono font-bold text-slate-700 uppercase">
                    WhatsApp or Direct Phone (Optional for instant SecOps routing)
                  </label>
                  <input
                    id="onboarding-phone-whatsapp"
                    type="tel"
                    value={formData.phoneWhatsapp}
                    onChange={(e) => handleChange('phoneWhatsapp', e.target.value)}
                    placeholder="e.g. +1 (555) 234-5678"
                    className="w-full p-3 bg-white rounded-xl text-xs font-mono border border-slate-300 text-slate-900 shadow-inner focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>

                {/* Requirements / Textarea */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="onboarding-zk-requirements" className="text-xs font-mono font-bold text-slate-700 uppercase">
                    Specific Cryptographic or Regulatory Requirements
                  </label>
                  <textarea
                    id="onboarding-zk-requirements"
                    rows={3}
                    value={formData.zkRequirements}
                    onChange={(e) => handleChange('zkRequirements', e.target.value)}
                    placeholder="Specify target chains, current identity provider (Okta, Auth0, Keycloak), or compliance goals..."
                    className="w-full p-3 bg-white rounded-xl text-xs font-mono border border-slate-300 text-slate-900 shadow-inner focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>

              </div>

              {/* Submit Button & Direct WhatsApp Link */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200">
                <a
                  href="https://wa.me/2349032486346?text=I%20am%20interested%20in%20Decentralized%20Identity%20Security%20Portal%20Onboarding"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-emerald-700 hover:text-emerald-800 flex items-center gap-1.5 order-2 sm:order-1"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                  <span>Prefer live chat? Message SecOps on WhatsApp</span>
                </a>

                <button
                  type="submit"
                  id="onboarding-submit-btn"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto neu-flat-interactive px-8 py-3.5 rounded-2xl font-bold text-xs font-mono text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 flex items-center justify-center gap-2 shadow-[0_0_18px_rgba(0,240,255,0.3)] disabled:opacity-75 order-1 sm:order-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>ENCRYPTING REQUEST & GENERATING ZK-KEY...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Encrypted Request</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
