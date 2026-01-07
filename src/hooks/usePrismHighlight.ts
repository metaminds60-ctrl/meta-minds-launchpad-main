import { useEffect } from 'react';
import Prism from 'prismjs';

// Import common languages
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-markdown';
import 'prismjs/components/prism-sql';

/**
 * Hook to apply Prism.js syntax highlighting to code blocks
 * @param dependencies - Array of dependencies to re-run highlighting
 */
export function usePrismHighlight(dependencies: unknown[] = []) {
  useEffect(() => {
    // Small delay to ensure DOM is ready
    const timeout = setTimeout(() => {
      Prism.highlightAll();
    }, 100);
    
    return () => clearTimeout(timeout);
  }, dependencies);
}
