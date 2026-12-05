import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { RuhLogo } from './RuhLogo';
import { CONTACT_INFO } from '../data/content';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#171717] text-[#F1EFE8] border-t border-[#F1EFE8]/15">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#F1EFE8]/15">
          {/* Identity & Statement */}
          <div className="md:col-span-5 flex flex-col justify-between gap-8">
            <Link to="/" className="inline-block w-fit">
              <RuhLogo variant="full" tone="light" showTagline />
            </Link>
            <p className="font-editorial italic text-2xl sm:text-3xl text-[#F1EFE8]/90 max-w-md leading-snug">
              Advancing life-saving technology, clinical research, and compassionate patient care at Royal University Hospital since 1983.
            </p>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#B9B8B3]">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm font-sans">
              <li>
                <Link to="/about" className="hover:text-[#D5F36A] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/care" className="hover:text-[#D5F36A] transition-colors">
                  Areas of Care
                </Link>
              </li>
              <li>
                <Link to="/impact" className="hover:text-[#D5F36A] transition-colors">
                  Our Impact
                </Link>
              </li>
              <li>
                <Link to="/stories" className="hover:text-[#D5F36A] transition-colors">
                  Editorial Stories
                </Link>
              </li>
            </ul>
          </div>

          {/* Participate Links */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#B9B8B3]">
              Participate
            </h2>
            <ul className="space-y-2.5 text-sm font-sans">
              <li>
                <Link to="/donate" className="hover:text-[#D5F36A] transition-colors">
                  Ways to Donate
                </Link>
              </li>
              <li>
                <Link to="/get-involved" className="hover:text-[#D5F36A] transition-colors">
                  Get Involved
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-[#D5F36A] transition-colors">
                  Community Events
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-[#D5F36A] transition-colors">
                  Careers & Offer Verification
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D5F36A] transition-colors">
                  Contact & Visit
                </Link>
              </li>
            </ul>
          </div>

          {/* Saskatoon Coordinates */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#B9B8B3]">
              Main Mall Office
            </h2>
            <address className="not-italic text-sm text-[#F1EFE8]/85 space-y-1.5 font-sans">
              <p>{CONTACT_INFO.addressLine1}</p>
              <p>{CONTACT_INFO.addressLine2}</p>
              <p className="pt-2 tabular-nums">
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-[#D5F36A] transition-colors">
                  {CONTACT_INFO.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-[#D5F36A] transition-colors">
                  {CONTACT_INFO.email}
                </a>
              </p>
            </address>
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#D5F36A] text-[#171717] font-heading text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#4039DB] hover:text-[#F1EFE8] transition-colors"
            >
              <span>Make a Gift</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B9B8B3] font-sans">
          <p>
            © {new Date().getFullYear()} Royal University Hospital Foundation · Charitable Reg.{' '}
            <span className="tabular-nums">{CONTACT_INFO.charitableNumber}</span>
          </p>
          <p className="tabular-nums">Saskatoon, Saskatchewan · {CONTACT_INFO.coordinates}</p>
        </div>
      </div>
    </footer>
  );
};
