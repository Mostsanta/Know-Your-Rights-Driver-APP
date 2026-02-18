
import React, { useState } from 'react';
import { US_STATES, JURISDICTIONS } from '../constants';
import { SearchParams, JurisdictionType } from '../types';

interface SearchPanelProps {
  onSearch: (params: SearchParams) => void;
  isLoading: boolean;
}

const SearchPanel: React.FC<SearchPanelProps> = ({ onSearch, isLoading }) => {
  const [state, setState] = useState('Texas');
  const [city, setCity] = useState('');
  const [jurisdiction, setJurisdiction] = useState<JurisdictionType>(JurisdictionType.STATE_TROOPER);
  const [isCommercialDriver, setIsCommercialDriver] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ state, city: city || 'General', jurisdiction, isCommercialDriver });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-slate-200">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
        <i className="fas fa-search-location mr-3 text-amber-500"></i>
        Query Jurisdiction Laws
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">US State</label>
            <select 
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full rounded-lg border-slate-300 shadow-sm focus:ring-amber-500 focus:border-amber-500 text-slate-800 bg-slate-50 px-4 py-2 border"
            >
              {US_STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">City / Reservation / Base Name</label>
            <input 
              type="text"
              placeholder="e.g. Dallas, Ft. Hood, Navajo Nation"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-lg border-slate-300 shadow-sm focus:ring-amber-500 focus:border-amber-500 text-slate-800 bg-slate-50 px-4 py-2 border"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Law Enforcement Agency</label>
            <select 
              value={jurisdiction}
              onChange={(e) => setJurisdiction(e.target.value as JurisdictionType)}
              className="w-full rounded-lg border-slate-300 shadow-sm focus:ring-amber-500 focus:border-amber-500 text-slate-800 bg-slate-50 px-4 py-2 border"
            >
              {JURISDICTIONS.map(j => <option key={j} value={j}>{j}</option>)}
            </select>
          </div>

          <div className="flex items-center space-x-3 pt-8">
            <input 
              type="checkbox"
              id="commercial"
              checked={isCommercialDriver}
              onChange={(e) => setIsCommercialDriver(e.target.checked)}
              className="h-5 w-5 text-amber-500 rounded border-slate-300 focus:ring-amber-500"
            />
            <label htmlFor="commercial" className="text-sm font-medium text-slate-700 flex items-center">
              <i className="fas fa-truck text-slate-400 mr-2"></i>
              I am a Commercial Truck Driver
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-6 rounded-xl transition duration-200 flex items-center justify-center space-x-2 shadow-lg disabled:opacity-50"
        >
          {isLoading ? (
            <i className="fas fa-circle-notch fa-spin"></i>
          ) : (
            <i className="fas fa-balance-scale"></i>
          )}
          <span>{isLoading ? 'Verifying Legal Codes...' : 'Fetch Rights & Obligations'}</span>
        </button>
      </form>
    </div>
  );
};

export default SearchPanel;
