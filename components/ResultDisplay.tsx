
import React from 'react';
import { LegalRightsData, SearchParams } from '../types';

interface ResultDisplayProps {
  data: LegalRightsData;
  params: SearchParams;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ data, params }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl border-b-4 border-amber-500">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-3xl font-extrabold mb-1">{params.jurisdiction}</h3>
            <p className="text-amber-400 font-semibold tracking-wide">
              {params.city}, {params.state}
            </p>
          </div>
          {params.isCommercialDriver && (
            <span className="bg-amber-500 text-slate-900 text-xs font-black px-3 py-1 rounded-full uppercase">
              Commercial Focus
            </span>
          )}
        </div>
        <p className="mt-4 text-slate-300 leading-relaxed italic border-l-2 border-slate-700 pl-4">
          "{data.summary}"
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Police Obligations */}
        <section className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 h-full">
          <h4 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <i className="fas fa-id-badge text-blue-500 mr-2"></i>
            Officer Obligations
          </h4>
          <ul className="space-y-3">
            {data.policeObligations.map((item, idx) => (
              <li key={idx} className="flex items-start">
                <i className="fas fa-check-circle text-blue-400 mt-1 mr-3 text-sm"></i>
                <span className="text-slate-700 text-sm leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Driver Rights */}
        <section className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 h-full">
          <h4 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <i className="fas fa-shield-alt text-green-500 mr-2"></i>
            Your Fundamental Rights
          </h4>
          <ul className="space-y-3">
            {data.driverRights.map((item, idx) => (
              <li key={idx} className="flex items-start">
                <i className="fas fa-shield text-green-400 mt-1 mr-3 text-sm"></i>
                <span className="text-slate-700 text-sm leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Constitutional & Legal Basis */}
      <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
        <h4 className="text-lg font-bold text-amber-800 mb-4 flex items-center">
          <i className="fas fa-scroll mr-2"></i>
          Constitutional & Statutory Basis
        </h4>
        <div className="flex flex-wrap gap-2 mb-4">
          {data.constitutionalReferences.map((ref, idx) => (
            <span key={idx} className="bg-white border border-amber-200 text-amber-700 text-xs font-bold px-3 py-1 rounded-lg">
              {ref}
            </span>
          ))}
        </div>
        <div className="space-y-2">
          {data.specificLaws?.map((law, idx) => (
            <p key={idx} className="text-sm text-amber-900 opacity-80 flex items-center">
              <i className="fas fa-book-open mr-2 text-xs"></i>
              {law}
            </p>
          ))}
        </div>
      </div>

      {/* Commercial Nuances (Sticky/Banner style) */}
      {params.isCommercialDriver && data.commercialDriverNotes && (
        <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
          <h4 className="text-lg font-bold text-blue-800 mb-3 flex items-center">
            <i className="fas fa-truck-loading mr-2"></i>
            Special DOT/Commercial Notice
          </h4>
          <p className="text-blue-900 text-sm leading-relaxed">
            {data.commercialDriverNotes}
          </p>
        </div>
      )}

      {/* Jurisdiction Nuances */}
      <div className="bg-slate-100 rounded-2xl p-6 border border-slate-200">
        <h4 className="text-lg font-bold text-slate-700 mb-3 flex items-center">
          <i className="fas fa-info-circle mr-2"></i>
          Local Authority Specifics
        </h4>
        <p className="text-slate-600 text-sm leading-relaxed">
          {data.jurisdictionNuances}
        </p>
      </div>
    </div>
  );
};

export default ResultDisplay;
