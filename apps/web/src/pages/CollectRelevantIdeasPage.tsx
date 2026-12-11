import React, { useState } from 'react';
import { ExternalLink, Search, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';
import { api } from '@/lib/api';

interface SearchResult {
  id: string;
  type: 'quote' | 'source_idea';
  quote?: string;
  ideaText?: string;
  sourceId?: string;
  core?: string;
  importance?: string;
  application?: string;
  example?: string;
  sourceTitle?: string;
  sourceUrl?: string;
  similarity: number;
}

const columns = ['Source', 'Idea', 'Core', 'Importance', 'Application', 'Example', 'Source URL'];
const tableColumns = columns.slice(0, -1);
const csvValue = (value: string) => `"${value.replace(/"/g, '""')}"`;

const CollectRelevantIdeasPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return toast.error('Please enter a search query');
    setIsLoading(true);
    try {
      const response = await api.post('/semantic-search/search', { query, limit: 100 });
      setResults(response.data);
      toast.success(`Found ${response.data.length} relevant items`);
    } catch (error) {
      console.error('Error searching:', error);
      toast.error('Failed to search. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const exportResults = () => {
    const rows = [columns, ...results.map((result) => [
      result.sourceTitle || '',
      result.ideaText || result.quote || '',
      result.core || '',
      result.importance || '',
      result.application || '',
      result.example || '',
      result.sourceUrl || '',
    ])];
    const csv = '\uFEFF' + rows.map((row) => row.map(csvValue).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'relevant-ideas.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container py-6 lg:py-10 space-y-6">
      <h1 className="text-2xl font-display">Collect Relevant Ideas</h1>
      <Card>
        <CardHeader><CardTitle className="text-lg">Search for Relevant Ideas</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="e.g., Self-worth, Finding inner peace, Overcoming fear..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => { if (event.key === 'Enter' && event.ctrlKey) void handleSearch(); }}
            className="min-h-[100px] resize-none"
          />
          <Button onClick={handleSearch} disabled={isLoading || !query.trim()}>
            <Search className="h-4 w-4 mr-2" />{isLoading ? 'Searching...' : 'Search'}
          </Button>
        </CardContent>
      </Card>

      {results.length > 0 && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-lg">Found {results.length} Relevant Ideas</CardTitle>
            <Button variant="outline" size="sm" onClick={exportResults}>
              <Download className="h-4 w-4 mr-2" />Export
            </Button>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader><TableRow>
                {tableColumns.map((column) => <TableHead key={column}>{column}</TableHead>)}
              </TableRow></TableHeader>
              <TableBody>
                {results.map((result) => (
                  <TableRow key={`${result.type}-${result.id}`}>
                    <TableCell className="min-w-40">
                      {result.sourceTitle && (result.sourceId || result.sourceUrl) ? (
                        <a href={result.sourceId ? `/source/${result.sourceId}` : result.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
                          {result.sourceTitle}<ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : result.sourceTitle || '—'}
                    </TableCell>
                    <TableCell className="min-w-56">{result.ideaText || result.quote || '—'}</TableCell>
                    <TableCell className="min-w-40">{result.core || '—'}</TableCell>
                    <TableCell className="min-w-40">{result.importance || '—'}</TableCell>
                    <TableCell className="min-w-40">{result.application || '—'}</TableCell>
                    <TableCell className="min-w-40">{result.example || '—'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CollectRelevantIdeasPage;
