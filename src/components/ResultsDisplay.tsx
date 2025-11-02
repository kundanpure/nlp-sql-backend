import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Database, Code, Activity, Download, Brain } from 'lucide-react';

interface QueryResponse {
  message: string;
  tables_inspected: string[];
  sql_query: string;
  reasoning: string;
  results: Array<Record<string, any>>;
}

interface ResultsDisplayProps {
  response: QueryResponse;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ response }) => {
  // Convert JSON results to CSV and trigger download
  const handleDownloadCSV = () => {
    if (!response.results || response.results.length === 0) return;
    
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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Success Message */}
      <motion.div
        className="border-l-4 border-emerald-400 bg-emerald-400/10 rounded-xl p-6 backdrop-blur-xl"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <div className="flex items-start gap-3">
          <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h3 className="font-semibold text-emerald-300 mb-1">Success</h3>
            <p className="text-gray-300 text-sm">{response.message}</p>
          </div>
        </div>
      </motion.div>

      {/* Tables Inspected */}
      {response.tables_inspected && response.tables_inspected.length > 0 && (
        <motion.div
          className="border border-white/10 bg-gradient-to-br from-white/5 to-white/0 rounded-xl p-6 backdrop-blur-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Database className="w-5 h-5 text-blue-400" />
            Tables Inspected
          </h3>
          <div className="flex flex-wrap gap-2">
            {response.tables_inspected.map((table, idx) => (
              <motion.span
                key={idx}
                className="px-3 py-1.5 rounded-lg bg-blue-500/20 border border-blue-400/30 text-sm"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
              >
                {table}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}

      {/* SQL Query */}
      {response.sql_query && (
        <motion.div
          className="border border-white/10 bg-gradient-to-br from-white/5 to-white/0 rounded-xl p-6 backdrop-blur-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Code className="w-5 h-5 text-purple-400" />
            Generated SQL
          </h3>
          <pre className="bg-slate-900/50 p-4 rounded-xl overflow-x-auto text-sm border border-white/5">
            <code className="text-green-400">{response.sql_query}</code>
          </pre>
        </motion.div>
      )}

      {/* Reasoning */}
      {response.reasoning && (
        <motion.div
          className="border border-white/10 bg-gradient-to-br from-white/5 to-white/0 rounded-xl p-6 backdrop-blur-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <h3 className="font-semibold mb-2 flex items-center gap-2">
            <Brain className="w-5 h-5 text-yellow-400" />
            AI Reasoning
          </h3>
          <p className="text-gray-300 text-sm">{response.reasoning}</p>
        </motion.div>
      )}

      {/* Data Results Table */}
      {response.results && response.results.length > 0 && (
        <motion.div
          className="border border-white/10 bg-gradient-to-br from-white/5 to-white/0 rounded-xl p-6 backdrop-blur-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-400" />
              Results ({response.results.length} rows)
            </h3>
            <motion.button
              onClick={handleDownloadCSV}
              className="px-4 py-2 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-sm font-medium flex items-center gap-2 hover:bg-emerald-500/30 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="w-4 h-4" />
              Download CSV
            </motion.button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  {Object.keys(response.results[0]).map((header, idx) => (
                    <th key={idx} className="text-left px-4 py-3 font-medium text-blue-300">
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
                    {Object.values(row).map((cell, cellIdx) => (
                      <td key={cellIdx} className="px-4 py-3 text-gray-300">
                        {cell !== null && cell !== undefined ? String(cell) : '—'}
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </table>
            {response.results.length > 100 && (
              <p className="text-center text-gray-400 text-xs mt-4">
                Showing first 100 of {response.results.length} rows
              </p>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ResultsDisplay;