import React from 'react';
import { motion } from 'framer-motion';
import { Send, Zap, Loader } from 'lucide-react';

interface QueryInputProps {
  query: string;
  setQuery: (query: string) => void;
  loading: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

const QueryInput: React.FC<QueryInputProps> = ({
  query,
  setQuery,
  loading,
  onSubmit,
}) => {
  return (
    <motion.div 
      className="glass rounded-2xl p-8 mb-8"
      whileHover={{ boxShadow: '0 0 40px rgba(0, 240, 255, 0.2)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <form onSubmit={onSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-blue" />
            Ask your question in natural language
          </label>
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-neon-blue focus:outline-none transition-all resize-none"
            placeholder="e.g., Show me the total revenue by product category for the last quarter"
            disabled={loading}
          />
        </div>
        
        <motion.button
          type="submit"
          disabled={loading || !query.trim()}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple font-semibold text-lg flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
          whileHover={{ scale: loading ? 1 : 1.02 }}
          whileTap={{ scale: loading ? 1 : 0.98 }}
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <span className="relative z-10 flex items-center gap-3">
            {loading ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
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
      </form>
    </motion.div>
  );
};

export default QueryInput;