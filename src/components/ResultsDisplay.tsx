import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Database, Code, Activity, Download } from 'lucide-react';
import { QueryResponse } from '../types/api';

interface ResultsDisplayProps {
  response: QueryResponse;
  onDownloadCSV: () => void;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ response, onDownloadCSV }) => {
  const getTables = (): string[] => {
    const tables = response?.tables || response?.tables_inspected || [];
    if (Array.isArray(tables) && tables.length > 0) {
      if (typeof tables[0] === 'string') {
        return tables as string[];
      } else {
        return (tables as string[][]).flat();
      }
    }
    return [];
  };

  const parseCSV = (csv: string): { headers: string[]; rows: string[][] } => {
    if (!csv || !csv.trim()) return { headers: [], rows: [] };
    const lines = csv.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    const rows = lines.slice(1).map(line => 
      line.split(',').map(cell => cell.trim())
    );
    return { headers, rows };
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Success Message */}
      <motion.div
        className="glass rounded-2xl p-6 border-l-4 border-green-500"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <div className="flex items-start gap-3">
          <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h3 className="font-semibold text-green-400 mb-1">Success</h3>
            <p className="text-gray-300 text-sm">
              {response.message || response.answer || 'Query executed successfully'}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Tables Inspected */}
      {getTables().length > 0 && (
        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Database className="w-5 h-5 text-neon-purple" />
            Tables Inspected
          </h3>
          <div className="flex flex-wrap gap-2">
            {getTables().map((table, idx) => (
              <motion.span
                key={idx}
                className="px-3 py-1.5 rounded-lg bg-neon-purple/20 border border-neon-purple/30 text-sm"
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
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Code className="w-5 h-5 text-neon-blue" />
            Generated SQL
          </h3>
          <pre className="bg-slate-900/50 p-4 rounded-xl overflow-x-auto text-sm border border-white/5">
            <code className="text-green-400">{response.sql_query}</code>
          </pre>
        </motion.div>
      )}

      {/* Data Results */}
      {(response.csv || response.csv_result) && (
        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Activity className="w-5 h-5 text-neon-green" />
              Results
            </h3>
            <motion.button
              onClick={onDownloadCSV}
              className="px-4 py-2 rounded-lg bg-neon-green/20 border border-neon-green/30 text-sm font-medium flex items-center gap-2 hover:bg-neon-green/30 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="w-4 h-4" />
              Download CSV
            </motion.button>
          </div>
          
          {(() => {
            const csvData = response.csv || response.csv_result || '';
            const { headers, rows } = parseCSV(csvData);
            
            if (rows.length === 0) {
              return <p className="text-gray-400 text-center py-8">No data rows returned</p>;
            }
            
            return (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      {headers.map((header, idx) => (
                        <th key={idx} className="text-left px-4 py-3 font-medium text-neon-blue">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.slice(0, 100).map((row, rowIdx) => (
                      <motion.tr
                        key={rowIdx}
                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: rowIdx * 0.02 }}
                      >
                        {row.map((cell, cellIdx) => (
                          <td key={cellIdx} className="px-4 py-3 text-gray-300">
                            {cell}
                          </td>
                        ))}
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
                {rows.length > 100 && (
                  <p className="text-center text-gray-400 text-xs mt-4">
                    Showing first 100 of {rows.length} rows
                  </p>
                )}
              </div>
            );
          })()}
        </motion.div>
      )}
    </motion.div>
  );
};

export default ResultsDisplay;