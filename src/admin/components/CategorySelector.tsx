import { useState, useEffect } from 'react';
import { X, Plus, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { fetchCategories, createCategory, Category } from '@/services/categoryService';
import { toast } from 'sonner';

interface CategorySelectorProps {
  selectedIds: string[];
  onChange: (ids: string[]) => void;
}

const CategorySelector = ({ selectedIds, onChange }: CategorySelectorProps) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await fetchCategories();
      setCategories(data);
    } catch (error) {
      console.error('Error loading categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (categoryId: string) => {
    if (selectedIds.includes(categoryId)) {
      onChange(selectedIds.filter(id => id !== categoryId));
    } else {
      onChange([...selectedIds, categoryId]);
    }
  };

  const handleRemove = (categoryId: string) => {
    onChange(selectedIds.filter(id => id !== categoryId));
  };

  const handleCreateCategory = async () => {
    if (!newCategoryName.trim()) return;

    setCreating(true);
    try {
      const newCategory = await createCategory(newCategoryName.trim());
      setCategories([...categories, newCategory]);
      onChange([...selectedIds, newCategory.id]);
      setNewCategoryName('');
      toast.success('Category created');
    } catch (error: any) {
      if (error.message?.includes('duplicate')) {
        toast.error('Category already exists');
      } else {
        toast.error('Failed to create category');
      }
    } finally {
      setCreating(false);
    }
  };

  const selectedCategories = categories.filter(c => selectedIds.includes(c.id));

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="w-4 h-4 animate-spin" />
        Loading categories...
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Selected categories */}
      {selectedCategories.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedCategories.map(category => (
            <Badge key={category.id} variant="secondary" className="gap-1">
              {category.name}
              <button
                type="button"
                onClick={() => handleRemove(category.id)}
                className="ml-1 hover:text-destructive"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}

      {/* Category selector */}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm" className="w-full justify-start">
            <Plus className="w-4 h-4 mr-2" />
            Add Category
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64 p-0" align="start">
          <Command>
            <CommandInput placeholder="Search categories..." />
            <CommandList>
              <CommandEmpty>
                <div className="p-2 space-y-2">
                  <p className="text-sm text-muted-foreground">No categories found</p>
                  <div className="flex gap-2">
                    <Input
                      placeholder="New category..."
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      className="h-8 text-sm"
                    />
                    <Button 
                      size="sm" 
                      onClick={handleCreateCategory}
                      disabled={creating || !newCategoryName.trim()}
                    >
                      {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Add'}
                    </Button>
                  </div>
                </div>
              </CommandEmpty>
              <CommandGroup>
                {categories.map(category => (
                  <CommandItem
                    key={category.id}
                    value={category.name}
                    onSelect={() => handleSelect(category.id)}
                    className="cursor-pointer"
                  >
                    <div className={`w-4 h-4 mr-2 rounded border flex items-center justify-center ${
                      selectedIds.includes(category.id) 
                        ? 'bg-primary border-primary text-primary-foreground' 
                        : 'border-muted-foreground'
                    }`}>
                      {selectedIds.includes(category.id) && '✓'}
                    </div>
                    {category.name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
          
          {/* Quick create */}
          <div className="p-2 border-t">
            <div className="flex gap-2">
              <Input
                placeholder="Create new..."
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreateCategory()}
                className="h-8 text-sm"
              />
              <Button 
                size="sm" 
                onClick={handleCreateCategory}
                disabled={creating || !newCategoryName.trim()}
              >
                {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default CategorySelector;
