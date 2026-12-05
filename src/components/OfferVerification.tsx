import React, { useState } from 'react';
import {
  AlertCircle,
  Building2,
  Calendar,
  CheckCircle2,
  FileText,
  Loader2,
  Mail,
  Phone,
  Search,
  ShieldCheck,
} from 'lucide-react';

const API_BASE_URL = 'https://offer-letter-app.onrender.com';
const DEFAULT_COMPANY_ID = '6b13e7d678a4e1427d94bdf5';

export interface OfferCompany {
  _id?: string;
  name: string;
  email?: string;
  phone?: string;
}

export interface OfferFile {
  url: string;
  originalName?: string;
  size?: number;
  format?: string;
}

export interface OfferRecord {
  _id: string;
  reference: string;
  status: 'Approved' | 'Sent' | 'Draft' | string;
  company: OfferCompany;
  file?: OfferFile;
  notes?: string;
  createdAt: string;
}

interface OfferApiResponse {
  success: boolean;
  message?: string;
  data?: OfferRecord;
  errors?: unknown[];
}

function getDocumentKind(url?: string, format?: string): 'pdf' | 'image' | 'unknown' {
  const normalizedFormat = (format ?? '').trim().toLowerCase();
  const cleanPath = (url ?? '').split('?')[0].split('#')[0].toLowerCase();

  if (normalizedFormat === 'pdf' || cleanPath.endsWith('.pdf')) {
    return 'pdf';
  }

  if (
    ['png', 'jpg', 'jpeg', 'webp'].includes(normalizedFormat) ||
    /\.(png|jpg|jpeg|webp)$/i.test(cleanPath)
  ) {
    return 'image';
  }

  return 'unknown';
}

function formatIssueDate(isoDate?: string): string {
  if (!isoDate) return '—';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

function getStatusStyles(status: string): string {
  switch (status.toLowerCase()) {
    case 'approved':
      return 'bg-emerald-600 text-white border-[#171717]';
    case 'sent':
      return 'bg-[#4039DB] text-[#F1EFE8] border-[#171717]';
    case 'draft':
      return 'bg-[#D5F36A] text-[#171717] border-[#171717]';
    default:
      return 'bg-[#171717] text-[#F1EFE8] border-[#171717]';
  }
}

export const OfferVerification: React.FC = () => {
  const [referenceInput, setReferenceInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [offer, setOffer] = useState<OfferRecord | null>(null);
  const [imageLoadError, setImageLoadError] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setReferenceInput(e.target.value.toUpperCase());
    if (error) setError(null);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedReference = referenceInput.trim().toUpperCase();
    setReferenceInput(normalizedReference);

    if (!normalizedReference) {
      setOffer(null);
      setError('Please enter your offer letter reference number.');
      return;
    }

    setLoading(true);
    setError(null);
    setOffer(null);
    setImageLoadError(false);

    try {
      const endpoint = `${API_BASE_URL}/api/v1/public/offers?companyId=${encodeURIComponent(
        DEFAULT_COMPANY_ID
      )}&reference=${encodeURIComponent(normalizedReference)}`;

      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
      });

      let payload: OfferApiResponse | null = null;
      try {
        payload = (await response.json()) as OfferApiResponse;
      } catch {
        payload = null;
      }

      if (!response.ok || !payload?.success || !payload.data) {
        const message =
          payload?.message ||
          (response.status === 404
            ? 'Offer not found. Please check your reference number and try again.'
            : 'Unable to verify this reference number right now.');
        setError(message);
        return;
      }

      setOffer(payload.data);
    } catch {
      setError(
        'Unable to reach the verification registry. Please check your connection and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const docKind = getDocumentKind(offer?.file?.url, offer?.file?.format);

  return (
    <div className="w-full">
      {/* Centered Executive Search Box */}
      <div className="max-w-3xl mx-auto border-2 border-[#171717] bg-[#F1EFE8] p-6 sm:p-8 shadow-[6px_6px_0px_#171717]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#171717]/15">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#4039DB]" aria-hidden="true" />
            <span className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#4039DB]">
              Document Verification Portal
            </span>
          </div>
          <span className="font-heading text-[11px] uppercase tracking-[0.16em] text-[#171717]/60">
            Official Public Registry
          </span>
        </div>

        <form onSubmit={handleVerify} className="mt-6" noValidate>
          <label
            htmlFor="offer-reference-input"
            className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717]/75 mb-2.5"
          >
            Offer Letter Reference Number
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#171717]/50 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="offer-reference-input"
                type="text"
                value={referenceInput}
                onChange={handleInputChange}
                placeholder="Enter offer letter reference number"
                autoComplete="off"
                spellCheck={false}
                className="w-full pl-11 pr-4 py-3.5 bg-white border-2 border-[#171717] font-heading text-sm sm:text-base font-semibold uppercase tracking-[0.08em] text-[#171717] placeholder:normal-case placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-[#171717]/45 focus:outline-none focus:border-[#4039DB]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#171717] text-[#F1EFE8] border-2 border-[#171717] font-heading text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#4039DB] hover:border-[#4039DB] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>Verify Reference</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Loading Feedback */}
        {loading && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 p-5 border border-[#171717] bg-white flex items-center gap-3 text-sm text-[#171717]/80"
          >
            <Loader2 className="w-5 h-5 animate-spin text-[#4039DB] shrink-0" aria-hidden="true" />
            <span className="font-sans">
              Checking official registry and retrieving document record...
            </span>
          </div>
        )}

        {/* Error Alert Banner */}
        {!loading && error && (
          <div
            role="alert"
            className="mt-6 p-5 border-2 border-[#171717] bg-red-50 text-[#171717] flex items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-red-700">
                Verification Failed
              </p>
              <p className="mt-1 text-sm text-[#171717]/85 font-sans">{error}</p>
            </div>
          </div>
        )}
      </div>

      {/* Verified Offer Result Card */}
      {!loading && offer && (
        <div className="mt-10 border-2 border-[#171717] bg-white shadow-[6px_6px_0px_#171717]">
          {/* Executive Verified Header */}
          <div className="bg-[#171717] text-[#F1EFE8] p-6 sm:p-8 border-b-2 border-[#171717]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/15 border border-emerald-400/50 text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                  <span className="font-heading text-[11px] font-bold uppercase tracking-[0.18em]">
                    Verified Official Record
                  </span>
                </div>
                <div>
                  <p className="font-heading text-[11px] uppercase tracking-[0.18em] text-[#B9B8B3]">
                    Reference Number
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-4xl tracking-[-0.02em] tabular-nums text-[#F1EFE8]">
                    {offer.reference}
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 lg:justify-end">
                <div className="text-left lg:text-right">
                  <p className="font-heading text-[11px] uppercase tracking-[0.18em] text-[#B9B8B3] flex items-center lg:justify-end gap-1.5">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Issue Date</span>
                  </p>
                  <p className="mt-1 font-heading text-sm font-semibold text-[#F1EFE8] tabular-nums">
                    {formatIssueDate(offer.createdAt)}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center px-4 py-2 border text-xs font-heading font-bold uppercase tracking-[0.16em] ${getStatusStyles(
                    offer.status
                  )}`}
                >
                  {offer.status}
                </span>
              </div>
            </div>
          </div>

          {/* Issuing Organization & Record Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#171717]/15 border-b-2 border-[#171717] bg-[#F1EFE8]/60">
            <div className="p-6">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#4039DB] flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Issuing Organization</span>
              </p>
              <p className="mt-2 font-heading text-lg font-bold text-[#171717]">
                {offer.company?.name || '—'}
              </p>
            </div>

            <div className="p-6 space-y-2">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#4039DB]">
                Contact Information
              </p>
              {offer.company?.email && (
                <p className="text-sm text-[#171717]/85 flex items-center gap-2 break-all">
                  <Mail className="w-4 h-4 text-[#171717]/55 shrink-0" aria-hidden="true" />
                  <span>{offer.company.email}</span>
                </p>
              )}
              {offer.company?.phone && (
                <p className="text-sm text-[#171717]/85 flex items-center gap-2 tabular-nums">
                  <Phone className="w-4 h-4 text-[#171717]/55 shrink-0" aria-hidden="true" />
                  <span>{offer.company.phone}</span>
                </p>
              )}
              {!offer.company?.email && !offer.company?.phone && (
                <p className="text-sm text-[#171717]/60">No contact details listed.</p>
              )}
            </div>

            <div className="p-6">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#4039DB] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Verification Notes</span>
              </p>
              <p className="mt-2 text-sm text-[#171717]/80 leading-relaxed font-sans">
                {offer.notes || 'Authenticated digital offer record.'}
              </p>
            </div>
          </div>

          {/* Embedded Document Preview (PDF / Image) */}
          {offer.file?.url ? (
            <div className="p-6 sm:p-8 bg-white">
              <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#171717]/15">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#4039DB]" aria-hidden="true" />
                  <h4 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#171717]">
                    Official Document Preview
                  </h4>
                </div>
                <span className="font-heading text-[11px] uppercase tracking-[0.16em] text-[#171717]/55">
                  {docKind === 'pdf'
                    ? 'PDF Document'
                    : docKind === 'image'
                    ? 'Image Document'
                    : 'Embedded Document'}
                </span>
              </div>

              {docKind === 'image' && !imageLoadError ? (
                <div className="bg-[#F1EFE8] border border-[#171717] p-4 sm:p-6">
                  <img
                    src={offer.file.url}
                    alt="Offer Document"
                    onError={() => setImageLoadError(true)}
                    className="max-h-[600px] w-auto object-contain mx-auto border border-[#171717]/20 bg-white shadow-sm"
                  />
                </div>
              ) : (
                <iframe
                  src={offer.file.url}
                  title="Official Offer Letter Document"
                  className="w-full h-[600px] border border-[#171717] bg-[#F1EFE8]"
                />
              )}
            </div>
          ) : (
            <div className="p-8 text-center text-sm text-[#171717]/70">
              This verified record does not have an attached preview document.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
