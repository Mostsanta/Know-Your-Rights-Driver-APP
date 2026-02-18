
import React, { useState } from 'react';
import Layout from './components/Layout';
import SearchPanel from './components/SearchPanel';
import ResultDisplay from './components/ResultDisplay';
import { SearchParams, LegalRightsData } from './types';
import { fetchLegalRights } from './services/geminiService';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LegalRightsData | null>(null);
  const [currentParams, setCurrentParams] = useState<SearchParams | null>(null);

  const handleSearch = async (params: SearchParams) => {
    setLoading(true);
    setError(null);
    setCurrentParams(params);
    try {
      const data = await fetchLegalRights(params);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch legal information. Please try again or check your connectivity.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
        {/* Intro Section */}
        <section className="text-center space-y-4">
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Know Your <span className="text-amber-500 underline decoration-slate-900 underline-offset-8">Rights</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Instant legal reference for US drivers. Understand the specific powers and obligations 
            of police, sheriffs, marshals, and tribal officers across all jurisdictions.
          </p>
        </section>

        {/* Main Interface */}
        <SearchPanel onSearch={handleSearch} isLoading={loading} />

        {/* Results / Empty State */}
        <div className="relative">
          {loading && (
            <div className="flex flex-col items-center justify-center py-20 space-y-4 text-slate-400">
              <i className="fas fa-circle-notch fa-spin text-4xl text-amber-500"></i>
              <p className="font-medium animate-pulse">Consulting legal databases and constitutional codes...</p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl flex items-center space-x-4">
              <i className="fas fa-exclamation-triangle text-2xl"></i>
              <p>{error}</p>
            </div>
          )}

          {!loading && result && currentParams && (
            <ResultDisplay data={result} params={currentParams} />
          )}

          {!loading && !result && !error && (
            <div className="text-center py-16 opacity-40">
              <i className="fas fa-map-marked-alt text-6xl mb-4 text-slate-300"></i>
              <p className="text-slate-500 font-medium">Select a location and agency to begin</p>
            </div>
          )}
        </div>

        {/* Educational Cards */}
        {!result && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <i className="fas fa-gavel text-amber-500 text-2xl mb-4"></i>
              <h5 className="font-bold text-slate-800 mb-2">4th Amendment</h5>
              <p className="text-xs text-slate-500">Protection against unreasonable searches and seizures. Know when an officer needs a warrant or probable cause.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <i className="fas fa-microphone-slash text-amber-500 text-2xl mb-4"></i>
              <h5 className="font-bold text-slate-800 mb-2">5th Amendment</h5>
              <p className="text-xs text-slate-500">Your right to remain silent. Most states require providing identification, but you do not have to answer interrogative questions.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <i className="fas fa-road text-amber-500 text-2xl mb-4"></i>
              <h5 className="font-bold text-slate-800 mb-2">DOT Regulations</h5>
              <p className="text-xs text-slate-500">Commercial drivers face unique inspection rules. We help you distinguish between a standard stop and a regulatory inspection.</p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default App;
