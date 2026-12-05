import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { RuhLogo } from './RuhLogo';
import { Magnetic } from './MotionPrimitives';
import { CONTACT_INFO } from '../data/content';

const PRIMARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Care', to: '/care' },
  { label: 'Impact', to: '/impact' },
  { label: 'Stories', to: '/stories' },
  { label: 'Get Involved', to: '/get-involved' },
  { label: 'Careers', to: '/careers' },
];

const OVERLAY_INDEX = [
  { num: '01', label: 'Home', to: '/', note: 'The Future of Care Is Built Together' },
  { num: '02', label: 'About', to: '/about', note: 'Established 1983 · Saskatoon Timeline' },
  { num: '03', label: 'Areas of Care', to: '/care', note: '01 Cardiology — 09 Support Services' },
  { num: '04', label: 'Our Impact', to: '/impact', note: '$210M+ Invested Across Saskatchewan' },
  { num: '05', label: 'Stories', to: '/stories', note: 'Editorial Journal & Medical Breakthroughs' },
  { num: '06', label: 'Get Involved', to: '/get-involved', note: 'Volunteers, Fundraisers & Community' },
  { num: '07', label: 'Events', to: '/events', note: 'Signature Posters & Benefit Gatherings' },
  { num: '08', label: 'Ways to Donate', to: '/donate', note: 'Monthly, Major, Legacy & Tribute Giving' },
  { num: '09', label: 'Careers', to: '/careers', note: 'Open Roles & Offer Letter Verification' },
  { num: '10', label: 'Contact', to: '/contact', note: '103 Hospital Drive · Main Mall, RUH' },
];

export const FloatingNav: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<string>('01');
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const activeNote =
    OVERLAY_INDEX.find((item) => item.num === hoveredIdx)?.note ??
    'Royal University Hospital Foundation';

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
        <div className="max-w-[1440px] mx-auto flex justify-center">
          <div className="pointer-events-auto w-full lg:w-auto flex items-center justify-between gap-6 lg:gap-8 px-4 sm:px-5 h-13 bg-[#F1EFE8]/92 backdrop-blur-md border border-[#171717] shadow-[4px_4px_0px_#171717]">
            {/* Zone 1: Compact Official Identity */}
            <Link
              to="/"
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4039DB]"
              aria-label="RUH Foundation Home"
            >
              <RuhLogo variant="compact" tone="dark" />
            </Link>

            {/* Zone 2: Single-line primary navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden xl:flex items-center gap-6"
            >
              {PRIMARY_LINKS.map((link) => {
                const isActive =
                  link.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`relative text-xs font-heading font-semibold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4039DB] ${
                      isActive
                        ? 'text-[#4039DB]'
                        : 'text-[#171717] hover:text-[#4039DB]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#4039DB]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Zone 3: Primary Donate Action + Experimental Menu Trigger */}
            <div className="flex items-center gap-2.5 shrink-0">
              <Magnetic cursorLabel="GIVE" strength={0.18}>
                <Link
                  to="/donate"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#D5F36A] text-[#171717] border border-[#171717] font-heading text-xs font-bold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 hover:bg-[#4039DB] hover:text-[#F1EFE8] hover:border-[#4039DB] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4039DB]"
                >
                  <span>Donate</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </Magnetic>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="experimental-nav-overlay"
                aria-label={menuOpen ? 'Close navigation index' : 'Open navigation index'}
                className="inline-flex items-center gap-2 px-3 py-2 bg-[#171717] text-[#F1EFE8] font-heading text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 hover:bg-[#4039DB] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4039DB]"
              >
                {menuOpen ? (
                  <>
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Close</span>
                  </>
                ) : (
                  <>
                    <Menu className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Index</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Experimental Swiss Full-Screen Index Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="experimental-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation index"
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#171717] text-[#F1EFE8] overflow-y-auto"
          >
            <div className="min-h-screen max-w-[1440px] mx-auto px-6 sm:px-10 py-8 flex flex-col justify-between">
              {/* Overlay Header */}
              <div className="flex items-center justify-between border-b border-[#F1EFE8]/15 pb-6">
                <Link to="/" onClick={() => setMenuOpen(false)}>
                  <RuhLogo variant="compact" tone="light" />
                </Link>
                <div className="flex items-center gap-4">
                  <span className="hidden md:inline text-xs font-heading uppercase tracking-[0.18em] text-[#B9B8B3]">
                    Saskatoon · Est. 1983
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#D5F36A] text-[#171717] font-heading text-xs font-bold uppercase tracking-[0.14em] cursor-pointer hover:bg-[#F1EFE8] transition-colors"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                    <span>Close</span>
                  </button>
                </div>
              </div>

              {/* Asymmetric Split Index */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-10 flex-1 items-center">
                <nav
                  aria-label="Full site index"
                  className="lg:col-span-8 flex flex-col divide-y divide-[#F1EFE8]/12"
                >
                  {OVERLAY_INDEX.map((item, idx) => {
                    const isActive =
                      item.to === '/'
                        ? location.pathname === '/'
                        : location.pathname.startsWith(item.to);
                    return (
                      <motion.div
                        key={item.to}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 * idx, duration: 0.35 }}
                      >
                        <Link
                          to={item.to}
                          onMouseEnter={() => setHoveredIdx(item.num)}
                          onFocus={() => setHoveredIdx(item.num)}
                          onClick={() => setMenuOpen(false)}
                          className="group flex items-baseline justify-between py-3 sm:py-3.5 transition-colors"
                        >
                          <div className="flex items-baseline gap-4 sm:gap-6">
                            <span className="font-heading text-xs sm:text-sm tabular-nums text-[#D5F36A]">
                              {item.num}
                            </span>
                            <span
                              className={`font-display text-2xl sm:text-4xl lg:text-5xl tracking-tight transition-transform duration-200 group-hover:translate-x-3 ${
                                isActive
                                  ? 'text-[#D5F36A]'
                                  : 'text-[#F1EFE8] group-hover:text-[#D5F36A]'
                              }`}
                            >
                              {item.label}
                            </span>
                          </div>
                          <ArrowUpRight
                            className="w-5 h-5 text-[#B9B8B3] group-hover:text-[#D5F36A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                            aria-hidden="true"
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                {/* Live Editorial Sidebar */}
                <aside className="lg:col-span-4 flex flex-col justify-between gap-8 lg:pl-8 lg:border-l lg:border-[#F1EFE8]/15">
                  <div>
                    <p className="text-xs font-heading uppercase tracking-[0.2em] text-[#B9B8B3]">
                      Selected Section
                    </p>
                    <p className="mt-3 font-editorial italic text-3xl sm:text-4xl text-[#F1EFE8] leading-snug">
                      {activeNote}
                    </p>
                  </div>

                  <div className="p-6 bg-[#4039DB] text-[#F1EFE8]">
                    <p className="font-heading text-xs uppercase tracking-[0.18em] text-[#D5F36A]">
                      Direct Action
                    </p>
                    <p className="mt-2 font-display text-2xl leading-tight">
                      THE FUTURE OF CARE IS BUILT TOGETHER.
                    </p>
                    <Link
                      to="/donate"
                      onClick={() => setMenuOpen(false)}
                      className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-[#D5F36A] text-[#171717] font-heading text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#F1EFE8] transition-colors"
                    >
                      <span>Donate Now</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="text-xs text-[#B9B8B3] space-y-1.5 font-sans">
                    <p className="text-[#F1EFE8] font-medium">{CONTACT_INFO.addressLine1}</p>
                    <p>{CONTACT_INFO.addressLine2}</p>
                    <p className="pt-1 tabular-nums">
                      {CONTACT_INFO.phone} · {CONTACT_INFO.email}
                    </p>
                  </div>
                </aside>
              </div>

              {/* Overlay Footer */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F1EFE8]/15 pt-5 text-xs text-[#B9B8B3]">
                <span>Charitable Reg. {CONTACT_INFO.charitableNumber}</span>
                <span>Royal University Hospital Foundation · Saskatoon, Saskatchewan</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
