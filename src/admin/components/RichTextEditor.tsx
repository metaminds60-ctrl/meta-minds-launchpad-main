import { useCallback, useMemo } from 'react';
import { 
  Bold, Italic, Heading1, Heading2, Heading3, 
  List, Image, Link as LinkIcon, Undo, Redo
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const RichTextEditor = ({ value, onChange, placeholder }: RichTextEditorProps) => {
  const insertText = useCallback((before: string, after: string = '', placeholder: string = '') => {
    const textarea = document.getElementById('rich-editor') as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    const textToInsert = selectedText || placeholder;
    const newValue = value.substring(0, start) + before + textToInsert + after + value.substring(end);
    
    onChange(newValue);
    
    // Set cursor position after insertion
    setTimeout(() => {
      textarea.focus();
      const newCursorPos = start + before.length + textToInsert.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  }, [value, onChange]);

  const handleBold = () => insertText('**', '**', 'bold text');
  const handleItalic = () => insertText('*', '*', 'italic text');
  const handleH1 = () => insertText('\n## ', '\n', 'Heading 1');
  const handleH2 = () => insertText('\n### ', '\n', 'Heading 2');
  const handleH3 = () => insertText('\n#### ', '\n', 'Heading 3');
  const handleList = () => insertText('\n- ', '', 'List item');
  
  const handleImage = () => {
    const url = prompt('Enter image URL:');
    if (url) {
      insertText(`\n![Image description](${url})\n`, '', '');
    }
  };

  const handleLink = () => {
    const url = prompt('Enter link URL:');
    if (url) {
      insertText('[', `](${url})`, 'link text');
    }
  };

  const tools = [
    { icon: Bold, label: 'Bold', onClick: handleBold },
    { icon: Italic, label: 'Italic', onClick: handleItalic },
    { icon: Heading1, label: 'Heading 1', onClick: handleH1 },
    { icon: Heading2, label: 'Heading 2', onClick: handleH2 },
    { icon: Heading3, label: 'Heading 3', onClick: handleH3 },
    { icon: List, label: 'Bullet List', onClick: handleList },
    { icon: Image, label: 'Image', onClick: handleImage },
    { icon: LinkIcon, label: 'Link', onClick: handleLink },
  ];

  // Simple preview rendering
  const preview = useMemo(() => {
    let html = value
      .replace(/\n/g, '<br/>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/## (.*?)<br\/>/g, '<h2 class="text-2xl font-bold mt-6 mb-3">$1</h2>')
      .replace(/### (.*?)<br\/>/g, '<h3 class="text-xl font-bold mt-4 mb-2">$1</h3>')
      .replace(/#### (.*?)<br\/>/g, '<h4 class="text-lg font-semibold mt-3 mb-2">$1</h4>')
      .replace(/- (.*?)<br\/>/g, '<li class="ml-4">$1</li>')
      .replace(/!\[(.*?)\]\((.*?)\)/g, '<img src="$2" alt="$1" class="rounded-lg my-4 max-w-full" />')
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-primary underline">$1</a>');
    
    return html;
  }, [value]);

  return (
    <div className="border border-border rounded-xl overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 border-b border-border bg-muted/30">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Button
              key={tool.label}
              type="button"
              variant="ghost"
              size="icon"
              onClick={tool.onClick}
              title={tool.label}
              className="h-8 w-8"
            >
              <Icon className="w-4 h-4" />
            </Button>
          );
        })}
      </div>

      {/* Editor */}
      <div className="grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border">
        {/* Write */}
        <div className="relative">
          <Textarea
            id="rich-editor"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder || "Write your blog content here... Use Markdown formatting."}
            className="min-h-[400px] border-0 rounded-none resize-none focus-visible:ring-0 font-mono text-sm"
          />
          <span className="absolute bottom-2 right-2 text-xs text-muted-foreground">
            Write (Markdown)
          </span>
        </div>

        {/* Preview */}
        <div className="relative min-h-[400px] p-4 overflow-auto bg-background">
          <div 
            className="prose prose-sm dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: preview || '<span class="text-muted-foreground">Preview will appear here...</span>' }}
          />
          <span className="absolute bottom-2 right-2 text-xs text-muted-foreground">
            Preview
          </span>
        </div>
      </div>
    </div>
  );
};

export default RichTextEditor;
