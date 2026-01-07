/**
 * Markdown to HTML parser for blog content
 * Handles headings, lists, tables, bold/italic, links, and images
 */

function generateHeadingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function parseMarkdownToHtml(markdown: string): string {
  if (!markdown) return '';
  
  let html = markdown;
  
  // Normalize line endings
  html = html.replace(/\r\n/g, '\n');
  
  // Parse tables first (before other transformations)
  html = parseTables(html);
  
  // Parse code blocks with language class for syntax highlighting
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
    const langClass = lang ? `language-${lang}` : 'language-plaintext';
    return `<pre class="blog-code-block ${langClass}"><code class="${langClass}">${escapeHtml(code.trim())}</code></pre>`;
  });
  html = html.replace(/`([^`]+)`/g, '<code class="blog-inline-code">$1</code>');
  
  // Parse headings with IDs for anchor links (must be at start of line)
  html = html.replace(/^#### (.+)$/gm, (_, text) => {
    const id = generateHeadingId(text);
    return `<h4 id="${id}" class="blog-h4">${text}</h4>`;
  });
  html = html.replace(/^### (.+)$/gm, (_, text) => {
    const id = generateHeadingId(text);
    return `<h3 id="${id}" class="blog-h3">${text}</h3>`;
  });
  html = html.replace(/^## (.+)$/gm, (_, text) => {
    const id = generateHeadingId(text);
    return `<h2 id="${id}" class="blog-h2">${text}</h2>`;
  });
  html = html.replace(/^# (.+)$/gm, (_, text) => {
    const id = generateHeadingId(text);
    return `<h1 id="${id}" class="blog-h1">${text}</h1>`;
  });
  
  // Parse horizontal rules
  html = html.replace(/^---$/gm, '<hr class="blog-hr" />');
  
  // Parse blockquotes
  html = html.replace(/^> (.+)$/gm, '<blockquote class="blog-blockquote">$1</blockquote>');
  
  // Parse unordered lists
  html = parseUnorderedLists(html);
  
  // Parse ordered lists
  html = parseOrderedLists(html);
  
  // Parse bold and italic (order matters)
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  html = html.replace(/___(.+?)___/g, '<strong><em>$1</em></strong>');
  html = html.replace(/__(.+?)__/g, '<strong>$1</strong>');
  html = html.replace(/_(.+?)_/g, '<em>$1</em>');
  
  // Parse images
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="blog-image" loading="lazy" />');
  
  // Parse links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="blog-link" target="_blank" rel="noopener noreferrer">$1</a>');
  
  // Parse paragraphs - wrap remaining text blocks
  html = parseParagraphs(html);
  
  return html;
}

function parseTables(text: string): string {
  const lines = text.split('\n');
  const result: string[] = [];
  let inTable = false;
  let tableLines: string[] = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    // Check if this line looks like a table row
    const isTableRow = line.startsWith('|') && line.endsWith('|') && line.includes('|');
    // Also check for tables without leading/trailing pipes
    const isSimpleTableRow = !isTableRow && line.includes('|') && 
      line.split('|').length >= 2 && 
      !line.startsWith('#') && 
      !line.startsWith('-') &&
      !line.startsWith('>');
    
    if (isTableRow || isSimpleTableRow) {
      if (!inTable) {
        inTable = true;
        tableLines = [];
      }
      tableLines.push(line);
    } else {
      if (inTable) {
        // End of table, convert it
        result.push(convertTableToHtml(tableLines));
        inTable = false;
        tableLines = [];
      }
      result.push(lines[i]);
    }
  }
  
  // Handle table at end of content
  if (inTable && tableLines.length > 0) {
    result.push(convertTableToHtml(tableLines));
  }
  
  return result.join('\n');
}

function convertTableToHtml(lines: string[]): string {
  if (lines.length < 2) return lines.join('\n');
  
  // Check if second line is separator (---|---|---)
  const hasSeparator = lines.length >= 2 && /^[\s|:-]+$/.test(lines[1].replace(/\|/g, '').trim().replace(/-/g, '').replace(/:/g, ''));
  
  let headerLine = lines[0];
  let bodyLines = hasSeparator ? lines.slice(2) : lines.slice(1);
  
  // Parse header cells
  const headerCells = parseTableRow(headerLine);
  
  // Build table HTML
  let html = '<div class="blog-table-wrapper"><table class="blog-table">';
  
  // Add thead
  html += '<thead><tr>';
  headerCells.forEach(cell => {
    html += `<th>${cell.trim()}</th>`;
  });
  html += '</tr></thead>';
  
  // Add tbody
  if (bodyLines.length > 0) {
    html += '<tbody>';
    bodyLines.forEach(line => {
      const cells = parseTableRow(line);
      html += '<tr>';
      cells.forEach(cell => {
        html += `<td>${cell.trim()}</td>`;
      });
      html += '</tr>';
    });
    html += '</tbody>';
  }
  
  html += '</table></div>';
  return html;
}

function parseTableRow(line: string): string[] {
  // Remove leading/trailing pipes and split
  let cleaned = line.trim();
  if (cleaned.startsWith('|')) cleaned = cleaned.slice(1);
  if (cleaned.endsWith('|')) cleaned = cleaned.slice(0, -1);
  return cleaned.split('|');
}

function parseUnorderedLists(text: string): string {
  const lines = text.split('\n');
  const result: string[] = [];
  let inList = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const listMatch = line.match(/^(\s*)[-*+]\s+(.+)$/);
    
    if (listMatch) {
      if (!inList) {
        result.push('<ul class="blog-ul">');
        inList = true;
      }
      result.push(`<li>${listMatch[2]}</li>`);
    } else {
      if (inList) {
        result.push('</ul>');
        inList = false;
      }
      result.push(line);
    }
  }
  
  if (inList) {
    result.push('</ul>');
  }
  
  return result.join('\n');
}

function parseOrderedLists(text: string): string {
  const lines = text.split('\n');
  const result: string[] = [];
  let inList = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const listMatch = line.match(/^(\s*)\d+\.\s+(.+)$/);
    
    if (listMatch) {
      if (!inList) {
        result.push('<ol class="blog-ol">');
        inList = true;
      }
      result.push(`<li>${listMatch[2]}</li>`);
    } else {
      if (inList) {
        result.push('</ol>');
        inList = false;
      }
      result.push(line);
    }
  }
  
  if (inList) {
    result.push('</ol>');
  }
  
  return result.join('\n');
}

function parseParagraphs(text: string): string {
  const lines = text.split('\n');
  const result: string[] = [];
  let paragraphBuffer: string[] = [];
  
  const isBlockElement = (line: string) => {
    const trimmed = line.trim();
    return trimmed.startsWith('<h') ||
           trimmed.startsWith('<ul') ||
           trimmed.startsWith('<ol') ||
           trimmed.startsWith('<li') ||
           trimmed.startsWith('</ul') ||
           trimmed.startsWith('</ol') ||
           trimmed.startsWith('<blockquote') ||
           trimmed.startsWith('<pre') ||
           trimmed.startsWith('<hr') ||
           trimmed.startsWith('<table') ||
           trimmed.startsWith('<div class="blog-table') ||
           trimmed === '';
  };
  
  const flushParagraph = () => {
    if (paragraphBuffer.length > 0) {
      const content = paragraphBuffer.join(' ').trim();
      if (content) {
        result.push(`<p class="blog-p">${content}</p>`);
      }
      paragraphBuffer = [];
    }
  };
  
  for (const line of lines) {
    if (isBlockElement(line)) {
      flushParagraph();
      if (line.trim()) {
        result.push(line);
      }
    } else {
      paragraphBuffer.push(line);
    }
  }
  
  flushParagraph();
  
  return result.join('\n');
}
