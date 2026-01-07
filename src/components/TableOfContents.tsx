import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { List } from 'lucide-react';

interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  content: string;
  className?: string;
}

export function extractHeadings(markdown: string): TocItem[] {
  const headings: TocItem[] = [];
  const lines = markdown.split('\n');
  
  for (const line of lines) {
    const match = line.match(/^(#{1,4})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].trim();
      const id = text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-');
      headings.push({ id, text, level });
    }
  }
  
  return headings;
}

export default function TableOfContents({ content, className }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');
  const headings = extractHeadings(content);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-100px 0px -66% 0px' }
    );
    
    headings.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    
    return () => observer.disconnect();
  }, [headings]);
  
  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };
  
  if (headings.length === 0) return null;
  
  return (
    <nav className={cn("p-4 rounded-xl glass-card", className)}>
      <div className="flex items-center gap-2 mb-4">
        <List className="w-4 h-4 text-primary" />
        <h4 className="font-semibold text-sm">Table of Contents</h4>
      </div>
      <ul className="space-y-1">
        {headings.map(({ id, text, level }) => (
          <li key={id}>
            <button
              onClick={() => handleClick(id)}
              className={cn(
                "w-full text-left text-sm py-1.5 px-2 rounded-md transition-all duration-200 hover:bg-muted",
                level === 1 && "font-medium",
                level === 2 && "pl-4",
                level === 3 && "pl-6 text-muted-foreground",
                level === 4 && "pl-8 text-muted-foreground text-xs",
                activeId === id 
                  ? "text-primary bg-primary/10 border-l-2 border-primary" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span className="line-clamp-2">{text}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
