import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { AREAS_OF_CARE, CONTACT_INFO, GIVING_METHODS } from '../data/content';
import { Magnetic } from '../components/MotionPrimitives';

const PRESET_AMOUNTS = [50, 150, 500, 1200, 5000];

export const DonatePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialMethod = searchParams.get('method') || 'monthly';
  const initialArea = searchParams.get('area') || 'greatest-need';

  const [selectedMethodId, setSelectedMethodId] = useState<string>(
    GIVING_METHODS.some((m) => m.id === initialMethod) ? initialMethod : 'monthly'
  );
  const [frequency, setFrequency] = useState<'monthly' | 'once'>(
    initialMethod === 'monthly' ? 'monthly' : 'once'
  );
  const [amount, setAmount] = useState<number>(150);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [designation, setDesignation] = useState<string>(initialArea);
  const [tributeHonouree, setTributeHonouree] = useState<string>('');
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [confirmed, setConfirmed] = useState<boolean>(false);

  useEffect(() => {
    const methodObj = GIVING_METHODS.find((m) => m.id === selectedMethodId);
    if (methodObj) {
      setFrequency(methodObj.frequency);
      setAmount(methodObj.suggestedAmount);
      setCustomAmount('');
    }
  }, [selectedMethodId]);

  const activeMethod =
    GIVING_METHODS.find((m) => m.id === selectedMethodId) ?? GIVING_METHODS[0];

  const effectiveAmount =
    customAmount.trim() !== '' && Number(customAmount) > 0
      ? Number(customAmount)
      : amount;

  const designatedLabel =
    designation === 'greatest-need'
      ? 'Greatest Urgent Hospital Priority'
      : AREAS_OF_CARE.find((a) => a.slug === designation)?.name ??
        'Greatest Urgent Hospital Priority';

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !donorEmail.trim() || effectiveAmount <= 0) return;
    setConfirmed(true);
  };

  return (
    <div className="min-h-screen bg-[#D5F36A] text-[#171717] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Bold Typographic Masthead */}
        <header className="border-b-2 border-[#171717] pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.22em]">
              Ways to Donate · Charitable Reg. {CONTACT_INFO.charitableNumber}
            </p>
            <h1 className="mt-4 font-display text-[clamp(3rem,8.5vw,7.4rem)] leading-[0.87] tracking-[-0.045em] text-balance">
              YOUR GENEROSITY. THEIR NEXT CHANCE.
            </h1>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="font-heading text-xs uppercase tracking-[0.18em] text-[#171717]/70">
              Live Gift Summary
            </p>
            <div className="mt-2 font-display text-5xl sm:text-7xl tracking-[-0.05em] leading-none tabular-nums">
              ${effectiveAmount.toLocaleString()}
              <span className="font-heading text-lg font-bold tracking-normal ml-1.5">
                {frequency === 'monthly' ? '/mo' : 'CAD'}
              </span>
            </div>
            <p className="mt-2 font-editorial italic text-xl">
              {designatedLabel}
            </p>
          </div>
        </header>

        {/* Interactive Typographic Method Strip */}
        <section className="mt-10">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] mb-4">
            Step 01 · Select Giving Pathway
          </p>
          <div
            role="tablist"
            aria-label="Giving methods"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#171717]"
          >
            {GIVING_METHODS.map((method) => {
              const active = method.id === selectedMethodId;
              return (
                <button
                  key={method.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedMethodId(method.id);
                    setConfirmed(false);
                  }}
                  className={`p-5 border-r border-b border-[#171717] text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#171717] text-[#F1EFE8]'
                      : 'bg-[#D5F36A] text-[#171717] hover:bg-[#171717]/10'
                  }`}
                >
                  <span
                    className={`font-heading text-xs font-bold tabular-nums ${
                      active ? 'text-[#D5F36A]' : 'text-[#171717]/65'
                    }`}
                  >
                    {method.index}
                  </span>
                  <p className="mt-2 font-display text-xl leading-tight">
                    {method.name}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Main Split Donation Architecture */}
        <section className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Typographic Configurator */}
          <div className="lg:col-span-7 bg-[#F1EFE8] border-2 border-[#171717] p-8 sm:p-12 shadow-[10px_10px_0px_#171717]">
            {confirmed ? (
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#4039DB] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.18em]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Gift Pledge Recorded</span>
                </div>
                <h2 className="font-display text-4xl sm:text-5xl leading-[0.94] tracking-[-0.03em]">
                  THANK YOU, {donorName.toUpperCase()}.
                </h2>
                <p className="font-editorial italic text-2xl sm:text-3xl text-[#171717]/80 leading-snug">
                  Your {frequency === 'monthly' ? 'monthly' : 'one-time'} {activeMethod.name.toLowerCase()} pledge of{' '}
                  <strong className="font-sans not-italic text-[#4039DB] tabular-nums">
                    ${effectiveAmount.toLocaleString()} CAD
                  </strong>{' '}
                  has been directed to {designatedLabel}.
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-[#171717]/20 py-6 text-sm">
                  <div>
                    <dt className="font-heading text-xs uppercase tracking-[0.16em] text-[#171717]/60">
                      Donor Confirmation Email
                    </dt>
                    <dd className="mt-1 font-medium">{donorEmail}</dd>
                  </div>
                  <div>
                    <dt className="font-heading text-xs uppercase tracking-[0.16em] text-[#171717]/60">
                      Charitable Receipt Eligibility
                    </dt>
                    <dd className="mt-1 font-medium tabular-nums">
                      Reg. {CONTACT_INFO.charitableNumber}
                    </dd>
                  </div>
                  {tributeHonouree && (
                    <div className="sm:col-span-2">
                      <dt className="font-heading text-xs uppercase tracking-[0.16em] text-[#171717]/60">
                        Tribute Honouree
                      </dt>
                      <dd className="mt-1 font-editorial italic text-xl">
                        In honour / memory of {tributeHonouree}
                      </dd>
                    </div>
                  )}
                </dl>

                <p className="text-xs text-[#171717]/65 leading-relaxed">
                  Interactive pledge preview — to finalize payment or arrange securities/estate documentation with an RUH Foundation advisor, call {CONTACT_INFO.phone} or email {CONTACT_INFO.email}.
                </p>

                <button
                  type="button"
                  onClick={() => setConfirmed(false)}
                  className="px-6 py-3 bg-[#171717] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#4039DB] transition-colors cursor-pointer"
                >
                  Adjust Gift Details
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirm} className="space-y-9">
                {/* Frequency Toggle */}
                <div>
                  <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#4039DB] mb-3">
                    Step 02 · Cadence & Contribution
                  </p>
                  <div className="inline-flex border border-[#171717]">
                    <button
                      type="button"
                      onClick={() => setFrequency('monthly')}
                      className={`px-6 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                        frequency === 'monthly'
                          ? 'bg-[#171717] text-[#D5F36A]'
                          : 'bg-transparent text-[#171717] hover:bg-[#171717]/10'
                      }`}
                    >
                      Monthly
                    </button>
                    <button
                      type="button"
                      onClick={() => setFrequency('once')}
                      className={`px-6 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                        frequency === 'once'
                          ? 'bg-[#171717] text-[#D5F36A]'
                          : 'bg-transparent text-[#171717] hover:bg-[#171717]/10'
                      }`}
                    >
                      One-Time
                    </button>
                  </div>
                </div>

                {/* Preset Typographic Amount Selector */}
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                  {PRESET_AMOUNTS.map((val) => {
                    const selected = customAmount === '' && amount === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => {
                          setAmount(val);
                          setCustomAmount('');
                        }}
                        className={`py-4 border font-display text-lg sm:text-xl tabular-nums transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#4039DB] text-[#F1EFE8] border-[#4039DB]'
                            : 'bg-transparent text-[#171717] border-[#171717]/30 hover:border-[#171717]'
                        }`}
                      >
                        ${val.toLocaleString()}
                      </button>
                    );
                  })}
                </div>

                {/* Custom Amount Input */}
                <div>
                  <label
                    htmlFor="custom-amount"
                    className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717]/70 mb-2"
                  >
                    Or Enter Custom Amount (CAD)
                  </label>
                  <input
                    id="custom-amount"
                    type="number"
                    min={5}
                    step={1}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="e.g. 250"
                    className="w-full px-4 py-3.5 bg-transparent border border-[#171717] font-display text-2xl tabular-nums focus:outline-none focus:border-[#4039DB]"
                  />
                </div>

                {/* Area of Care Designation */}
                <div>
                  <label
                    htmlFor="area-designation"
                    className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#4039DB] mb-2"
                  >
                    Step 03 · Direct Your Gift
                  </label>
                  <select
                    id="area-designation"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    className="w-full px-4 py-3.5 bg-[#F1EFE8] border border-[#171717] font-heading text-sm font-semibold focus:outline-none focus:border-[#4039DB]"
                  >
                    <option value="greatest-need">
                      00 — Greatest Urgent Hospital Priority
                    </option>
                    {AREAS_OF_CARE.map((area) => (
                      <option key={area.slug} value={area.slug}>
                        {area.number} — {area.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Optional Tribute Field */}
                {selectedMethodId === 'tribute' && (
                  <div>
                    <label
                      htmlFor="tribute-honouree"
                      className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717]/70 mb-2"
                    >
                      In Honour or Memory Of
                    </label>
                    <input
                      id="tribute-honouree"
                      type="text"
                      value={tributeHonouree}
                      onChange={(e) => setTributeHonouree(e.target.value)}
                      placeholder="Name of loved one, nurse, or physician"
                      className="w-full px-4 py-3 bg-transparent border border-[#171717] font-sans focus:outline-none focus:border-[#4039DB]"
                    />
                  </div>
                )}

                {/* Donor Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#171717]/20">
                  <div>
                    <label
                      htmlFor="donor-name"
                      className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717]/70 mb-2"
                    >
                      Your Full Name
                    </label>
                    <input
                      id="donor-name"
                      type="text"
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full px-4 py-3 bg-transparent border border-[#171717] focus:outline-none focus:border-[#4039DB]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="donor-email"
                      className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717]/70 mb-2"
                    >
                      Tax Receipt Email
                    </label>
                    <input
                      id="donor-email"
                      type="email"
                      required
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="alex@example.ca"
                      className="w-full px-4 py-3 bg-transparent border border-[#171717] focus:outline-none focus:border-[#4039DB]"
                    />
                  </div>
                </div>

                <Magnetic cursorLabel="PLEDGE" strength={0.18}>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-[#171717] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#4039DB] transition-colors cursor-pointer"
                  >
                    <span>
                      Confirm ${effectiveAmount.toLocaleString()}{' '}
                      {frequency === 'monthly' ? 'Monthly' : ''} Gift Pledge
                    </span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </Magnetic>
              </form>
            )}
          </div>

          {/* Right Editorial Context Column */}
          <aside className="lg:col-span-5 space-y-8">
            <div className="bg-[#171717] text-[#F1EFE8] p-8 sm:p-10">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#D5F36A]">
                {activeMethod.index} · {activeMethod.name}
              </p>
              <p className="mt-3 font-editorial italic text-3xl leading-snug">
                {activeMethod.summary}
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#B9B8B3] leading-relaxed">
                {activeMethod.detail}
              </p>
            </div>

            <div className="border-t-2 border-[#171717] pt-6 space-y-4">
              <h2 className="font-heading text-xs font-bold uppercase tracking-[0.2em]">
                Direct Philanthropy Advisory
              </h2>
              <p className="text-sm sm:text-base text-[#171717]/85 leading-relaxed">
                Planning a major capital gift, transfer of publicly traded securities, or estate bequest? Speak directly with our Saskatoon donor relations team.
              </p>
              <p className="font-display text-2xl tabular-nums">
                {CONTACT_INFO.phone}
              </p>
              <p className="text-sm font-heading font-semibold uppercase tracking-[0.14em]">
                {CONTACT_INFO.email} · {CONTACT_INFO.addressLine1}
              </p>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
};
