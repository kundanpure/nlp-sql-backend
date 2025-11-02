import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Settings, X, Database, Zap, CheckCircle, AlertCircle, Download, Code, Activity, Sparkles, Brain } from 'lucide-react';

// TYPE DEFINITIONS
interface FloatingCardProps {
  delay: number;
  color: string;
}

interface QueryResponse {
  message: string;
  tables_inspected: string[];
  sql_query: string;
  reasoning: string;
  results: Array<Record<string, any>>;
}

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/30 rounded-full blur-3xl"
        animate={{ y: [-50, 50, -50], x: [20, -20, 20] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl"
        animate={{ y: [50, -50, 50], x: [-20, 20, -20] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950/20 to-slate-950" />
    </div>
  );
};

const FloatingCard = ({ delay, color }: FloatingCardProps) => {
  return (
    <motion.div
      className={`absolute w-32 h-32 rounded-2xl bg-gradient-to-br ${color} opacity-10 backdrop-blur-xl`}
      animate={{ 
        y: [0, -30, 0],
        rotate: [0, 5, 0]
      }}
      transition={{ 
        duration: 6 + delay, 
        repeat: Infinity, 
        ease: 'easeInOut',
        delay 
      }}
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`
      }}
    />
  );
};

const NLPSQLApp = () => {
  const [query, setQuery] = useState('Which hostels have students and what are their names?');
  const [backendUrl, setBackendUrl] = useState('http://127.0.0.1:8000');
  const [customerId, setCustomerId] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<QueryResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    setError(null);
    setResponse(null);
    
    try {
      const res = await fetch(`${backendUrl}/process-query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: query.trim(),
          customer_id: customerId || undefined,
        }),
      });
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();
      console.log('Backend response:', data); // For debugging
      setResponse(data);
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred');
      }
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const downloadCSV = () => {
    if (!response?.results || response.results.length === 0) return;
    
    // Convert JSON results to CSV
    const headers = Object.keys(response.results[0]);
    const rows = response.results.map(row => 
      headers.map(header => {
        const value = row[header];
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value ?? '';
      }).join(',')
    );
    
    const csv = [headers.join(','), ...rows].join('\n');
    
    // Download
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'query_results.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-950 text-white">
      <AnimatedBackground />
      {[...Array(5)].map((_, i) => (
        <FloatingCard key={i} delay={i * 0.5} color={['from-blue-600 to-cyan-400', 'from-purple-600 to-pink-400', 'from-indigo-600 to-blue-400'][i % 3]} />
      ))}
      
      {/* HEADER */}
      <motion.header 
        className="relative z-20 border-b border-white/5 backdrop-blur-xl bg-slate-950/40"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 60 }}
      >
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center gap-4"
              whileHover={{ scale: 1.03 }}
            >
              <motion.div 
                className="relative"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-400 to-emerald-400 flex items-center justify-center relative overflow-hidden">
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                    animate={{ x: [-40, 40] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <Brain className="w-8 h-8 text-white relative z-10" />
                </div>
              </motion.div>
              <div>
                <motion.h1 
                  className="text-4xl font-black tracking-tight"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                    SQL
                  </span>
                  <span className="text-white mx-2">→</span>
                  <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    AI
                  </span>
                </motion.h1>
                <p className="text-xs text-gray-400 mt-1 font-medium">Natural Language to SQL Queries</p>
              </div>
            </motion.div>
            
            <div className="flex items-center gap-3">
              <motion.div 
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/50 bg-emerald-500/10"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div 
                  className="w-2 h-2 rounded-full bg-emerald-400"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-sm text-emerald-300 font-medium">Live</span>
              </motion.div>
              
              <motion.button
                onClick={() => setShowSettings(!showSettings)}
                className="w-11 h-11 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <Settings className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* SETTINGS MODAL */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowSettings(false)} />
            
            <motion.div
              className="relative border border-white/20 bg-gradient-to-br from-slate-900/90 to-slate-950/90 rounded-3xl p-8 max-w-md w-full backdrop-blur-2xl"
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 30 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-3xl pointer-events-none" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-cyan-400" />
                    Settings
                  </h3>
                  <motion.button
                    onClick={() => setShowSettings(false)}
                    className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center"
                    whileHover={{ rotate: 90 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-300 mb-2 font-semibold">Backend URL</label>
                    <input
                      type="text"
                      value={backendUrl}
                      onChange={(e) => setBackendUrl(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 focus:bg-white/10 focus:border-cyan-400 outline-none transition-all"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm text-gray-300 mb-2 font-semibold">Customer ID (Optional)</label>
                    <input
                      type="text"
                      value={customerId}
                      onChange={(e) => setCustomerId(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 focus:bg-white/10 focus:border-cyan-400 outline-none transition-all"
                      placeholder="Leave empty if not needed"
                    />
                  </div>
                  
                  <motion.button
                    className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 transition-all mt-6"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowSettings(false)}
                  >
                    Save & Close
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT */}
      <main className="relative z-10 container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          {/* QUERY INPUT */}
          <motion.div 
            className="mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
              
              <div className="relative border border-white/10 bg-gradient-to-br from-white/5 to-white/0 rounded-2xl p-8 backdrop-blur-xl">
                <label className="block text-sm font-bold text-white mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  Ask Anything About Your Data
                </label>
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  rows={3}
                  className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 focus:bg-white/10 focus:border-cyan-400 outline-none transition-all text-white placeholder-gray-500 text-base resize-none"
                  placeholder="Example: Show me the top 10 customers by revenue in the last quarter..."
                  disabled={loading}
                />
                
                <div className="flex gap-3 mt-6">
                  <motion.button
                    onClick={handleSubmit}
                    disabled={loading || !query.trim()}
                    className="flex-1 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 hover:from-blue-600 hover:via-cyan-500 hover:to-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group/btn transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {loading ? (
                        <>
                          <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                            <Zap className="w-5 h-5" />
                          </motion.div>
                          Processing...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Execute Query
                        </>
                      )}
                    </span>
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* LOADING STATE */}
          {loading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative mb-12"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-20" />
              <div className="relative border border-white/10 bg-gradient-to-br from-white/5 to-white/0 rounded-2xl p-16 backdrop-blur-xl text-center">
                <motion.div
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full blur-xl opacity-50" />
                </motion.div>
                <p className="text-xl font-bold text-white mb-2">🧠 AI is analyzing your query...</p>
                <p className="text-gray-400">Generating optimized SQL...</p>
              </div>
            </motion.div>
          )}

          {/* ERROR STATE */}
          {error && (
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-12 border-l-4 border-red-500 bg-red-500/10 rounded-xl p-6 backdrop-blur-xl"
            >
              <div className="flex gap-3">
                <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-red-400 mb-1">Error</h3>
                  <p className="text-gray-300 text-sm">{error}</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* RESULTS */}
          <div ref={resultsRef}>
            <AnimatePresence>
              {response && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* Success Card */}
                  <motion.div
                    className="border-l-4 border-emerald-400 bg-emerald-400/10 rounded-xl p-6 backdrop-blur-xl"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <div className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                      <div>
                        <h3 className="font-bold text-emerald-300 mb-1">Success</h3>
                        <p className="text-gray-300">{response.message}</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Tables Card */}
                  {response.tables_inspected && response.tables_inspected.length > 0 && (
                    <motion.div
                      className="border border-white/10 bg-gradient-to-br from-white/5 to-white/0 rounded-xl p-6 backdrop-blur-xl"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                        <Database className="w-5 h-5 text-blue-400" />
                        Tables Analyzed
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        {response.tables_inspected.map((table, idx) => (
                          <motion.span
                            key={idx}
                            className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500/30 to-cyan-400/30 border border-blue-400/50 text-sm font-medium text-blue-200"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                          >
                            📊 {table}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* SQL Card */}
                  {response.sql_query && (
                    <motion.div
                      className="border border-white/10 bg-gradient-to-br from-white/5 to-white/0 rounded-xl p-6 backdrop-blur-xl"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                        <Code className="w-5 h-5 text-purple-400" />
                        Generated SQL
                      </h3>
                      <div className="bg-slate-900/50 rounded-lg p-4 overflow-x-auto border border-white/5">
                        <code className="text-green-400 font-mono text-sm whitespace-pre-wrap">{response.sql_query}</code>
                      </div>
                    </motion.div>
                  )}

                  {/* Reasoning Card */}
                  {response.reasoning && (
                    <motion.div
                      className="border border-white/10 bg-gradient-to-br from-white/5 to-white/0 rounded-xl p-6 backdrop-blur-xl"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 }}
                    >
                      <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                        <Brain className="w-5 h-5 text-yellow-400" />
                        AI Reasoning
                      </h3>
                      <p className="text-gray-300 text-sm">{response.reasoning}</p>
                    </motion.div>
                  )}

                  {/* Results Table */}
                  {response.results && response.results.length > 0 && (
                    <motion.div
                      className="border border-white/10 bg-gradient-to-br from-white/5 to-white/0 rounded-xl p-6 backdrop-blur-xl"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-white flex items-center gap-2">
                          <Activity className="w-5 h-5 text-emerald-400" />
                          Results ({response.results.length} rows)
                        </h3>
                        <motion.button
                          onClick={downloadCSV}
                          className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500/30 to-cyan-400/30 border border-blue-400/50 text-sm font-medium text-blue-200 hover:from-blue-500/50 hover:to-cyan-400/50 transition-all flex items-center gap-2"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Download className="w-4 h-4" />
                          Export CSV
                        </motion.button>
                      </div>
                      <div className="overflow-x-auto">
                        {(() => {
                          const headers = Object.keys(response.results[0]);
                          return (
                            <table className="w-full text-sm">
                              <thead>
                                <tr className="border-b border-white/10">
                                  {headers.map((header, idx) => (
                                    <th key={idx} className="text-left px-4 py-3 font-semibold text-cyan-300">
                                      {header}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {response.results.slice(0, 100).map((row, rowIdx) => (
                                  <motion.tr
                                    key={rowIdx}
                                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: rowIdx * 0.02 }}
                                  >
                                    {headers.map((header, cellIdx) => (
                                      <td key={cellIdx} className="px-4 py-3 text-gray-300">
                                        {row[header] !== null && row[header] !== undefined ? String(row[header]) : '—'}
                                      </td>
                                    ))}
                                  </motion.tr>
                                ))}
                              </tbody>
                            </table>
                          );
                        })()}
                        {response.results.length > 100 && (
                          <p className="text-center text-gray-400 text-xs mt-4">
                            Showing first 100 of {response.results.length} rows
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <motion.footer
        className="relative z-10 mt-20 py-8 border-t border-white/5 backdrop-blur-xl bg-slate-950/40 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <p className="text-sm text-gray-400">
          ✨ Powered by Gemini AI • Built with React & Framer Motion
        </p>
      </motion.footer>
    </div>
  );
};

export default NLPSQLApp;