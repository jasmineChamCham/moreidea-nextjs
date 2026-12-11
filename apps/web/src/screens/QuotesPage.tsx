import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, Plus, Trash2, ExternalLink, Edit, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { mentorQuotesApi, MentorQuote, quotesApi, Quote } from "@/lib/quotes.api";
import { MentorDetail, mentorsApi, Mentor } from "@/lib/mentors.api";
import { queryKeys } from "@/lib/queryKeys";

export default function QuotesPage() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [selectedMentorId, setSelectedMentorId] = useState("");
  const [quote, setQuote] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [isGeneratingQuote, setIsGeneratingQuote] = useState(false);
  const [editingQuote, setEditingQuote] = useState<Quote | null>(null);
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);

  const { data: quotes = [] } = useQuery<Quote[]>({ queryKey: queryKeys.quotes, queryFn: quotesApi.getAll });
  const { data: mentors = [] } = useQuery<Mentor[]>({ queryKey: queryKeys.mentors, queryFn: mentorsApi.getAll });

  const createQuoteMutation = useMutation({
    mutationFn: quotesApi.create,
    onSuccess: (createdQuote) => {
      const mentor = createdQuote.mentor ?? mentors.find((item) => item.id === createdQuote.mentorId);
      const quoteWithMentor = mentor ? { ...createdQuote, mentor } : createdQuote;
      queryClient.setQueryData<Quote[]>(queryKeys.quotes, (current) => current
        ? [quoteWithMentor, ...current.filter((item) => item.id !== createdQuote.id)]
        : current,
      );
      queryClient.setQueryData<MentorQuote[]>(queryKeys.mentorQuotes(createdQuote.mentorId), (current) =>
        current ? [{ ...createdQuote }, ...current.filter((item) => item.id !== createdQuote.id)] : current,
      );
      queryClient.setQueryData<MentorDetail>(queryKeys.mentorDetails(createdQuote.mentorId), (current) =>
        current ? { ...current, quotes: [{ ...createdQuote }, ...current.quotes.filter((item) => item.id !== createdQuote.id)] } : current,
      );
      setSelectedMentorId(""); setQuote(""); setPhotoUrl("");
      setOpen(false);
    },
    onError: (err) => console.error("Failed to create quote", err),
  });

  const updateQuoteMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<Quote> }) => quotesApi.update(id, payload),
    onSuccess: (updatedQuote) => {
      queryClient.setQueryData<Quote[]>(queryKeys.quotes, (current) =>
        current?.map((item) => item.id === updatedQuote.id ? { ...item, ...updatedQuote } : item),
      );
      queryClient.setQueryData<MentorQuote[]>(queryKeys.mentorQuotes(updatedQuote.mentorId), (current) =>
        current?.map((item) => item.id === updatedQuote.id ? { ...item, ...updatedQuote } : item),
      );
      queryClient.setQueryData<MentorDetail>(queryKeys.mentorDetails(updatedQuote.mentorId), (current) =>
        current ? { ...current, quotes: current.quotes.map((item) => item.id === updatedQuote.id ? { ...item, ...updatedQuote } : item) } : current,
      );
      setEditingQuote(null);
      setSelectedMentorId(""); setQuote(""); setPhotoUrl("");
      setOpen(false);
    },
    onError: (err) => console.error("Failed to update quote", err),
  });

  const deleteQuoteMutation = useMutation({
    mutationFn: quotesApi.delete,
    onSuccess: (_, id) => {
      const deleted = queryClient.getQueryData<Quote[]>(queryKeys.quotes)?.find((item) => item.id === id);
      queryClient.setQueryData<Quote[]>(queryKeys.quotes, (current) => current?.filter((item) => item.id !== id));
      if (deleted) {
        queryClient.setQueryData<MentorQuote[]>(queryKeys.mentorQuotes(deleted.mentorId), (current) =>
          current?.filter((item) => item.id !== id),
        );
        queryClient.setQueryData<MentorDetail>(queryKeys.mentorDetails(deleted.mentorId), (current) =>
          current ? { ...current, quotes: current.quotes.filter((item) => item.id !== id) } : current,
        );
      }
    },
    onError: (err) => console.error("Failed to delete quote", err),
  });

  const selectedMentor = mentors.find(m => m.id === selectedMentorId);

  const handleAdd = async () => {
    if (!selectedMentorId || !quote.trim()) return;
    createQuoteMutation.mutate({
        mentorId: selectedMentorId,
        quote: quote.trim(),
        photoUrl: photoUrl.trim() || undefined,
      });
  };

  const handleDelete = async (id: string) => {
    deleteQuoteMutation.mutate(id);
  };

  const handleEdit = (quote: Quote) => {
    setEditingQuote(quote);
    setSelectedMentorId(quote.mentorId);
    setQuote(quote.quote);
    setPhotoUrl(quote.photoUrl || "");
    setOpen(true);
  };

  const handleUpdate = async () => {
    if (!editingQuote || !quote.trim()) return;
    updateQuoteMutation.mutate({ id: editingQuote.id, payload: {
        quote: quote.trim(),
        photoUrl: photoUrl.trim() || undefined,
      } });
  };

  const handleDialogClose = (open: boolean) => {
    if (!open) {
      setEditingQuote(null);
      setSelectedMentorId("");
      setQuote("");
      setPhotoUrl("");
    }
    setOpen(open);
  };

  const handleGenerateQuote = async () => {
    if (!photoUrl.trim()) return;

    setIsGeneratingQuote(true);
    try {
      const result = await quotesApi.generateFromImage(photoUrl.trim());
      if (result.quote && result.quote !== "No quote found in this image") {
        setQuote(result.quote);
      } else {
        alert("No quote found in this image. Please try another image.");
      }
    } catch (err) {
      console.error("Failed to generate quote from image", err);
      alert("Failed to generate quote from image. Please check the URL and try again.");
    } finally {
      setIsGeneratingQuote(false);
    }
  };

  return (
    <div className="container py-6 lg:py-10 max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display flex items-center gap-2">
          <Heart className="h-6 w-6 text-primary" />
          Quotes
        </h1>
        <Dialog open={open} onOpenChange={handleDialogClose}>
          <DialogTrigger asChild>
            <Button className="font-display">
              <Plus className="h-4 w-4" />
              Add Quote
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display">
                {editingQuote ? "Edit Quote" : "Add Quote"}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Mentor *</label>
                <Select value={selectedMentorId} onValueChange={setSelectedMentorId} disabled={!!editingQuote}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a mentor" />
                  </SelectTrigger>
                  <SelectContent>
                    {mentors.map((mentor) => (
                      <SelectItem key={mentor.id} value={mentor.id}>
                        <div className="flex items-center gap-2">
                          {mentor.avatarUrl && (
                            <img
                              src={mentor.avatarUrl}
                              alt={mentor.name}
                              className="w-6 h-6 rounded-full object-cover"
                            />
                          )}
                          {mentor.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Quote *</label>
                <Textarea placeholder="The quote that inspired you..." value={quote} onChange={(e) => setQuote(e.target.value)} className="resize-none" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Photo URL (optional)</label>
                <div className="space-y-2">
                  <Input placeholder="Paste image URL..." value={photoUrl} onChange={(e) => setPhotoUrl(e.target.value)} />
                  {photoUrl && (
                    <Button
                      onClick={handleGenerateQuote}
                      variant="outline"
                      size="sm"
                      disabled={isGeneratingQuote}
                      className="w-full"
                    >
                      {isGeneratingQuote ? "Generating..." : "Generate Quote from Image"}
                    </Button>
                  )}
                  {photoUrl && (
                    <div className="mt-2">
                      <img
                        src={photoUrl}
                        alt="Quote preview"
                        className="rounded-md max-h-40 object-cover w-full"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                        onLoad={(e) => {
                          e.currentTarget.style.display = 'block';
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
              <Button
                onClick={editingQuote ? handleUpdate : handleAdd}
                className="w-full font-display"
                disabled={!selectedMentorId || !quote.trim()}
              >
                {editingQuote ? "Update Quote" : "Save Quote"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {quotes.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            No quotes yet. Click "Add Quote" to save your first one.
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {quotes.map((quote) => (
          <Card
            key={quote.id}
            className="group cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
            onClick={() => setSelectedQuote(quote)}
          >
            <div className="aspect-square relative bg-white flex items-center justify-center p-4">
              <p className="text-black text-center text-sm font-medium leading-relaxed">
                {quote.quote.length > 100 ? `${quote.quote.substring(0, 200)}...` : quote.quote}
              </p>
            </div>
            <CardContent className="p-3">
              <p className="text-sm font-medium truncate">{quote.mentor.name}</p>
              <div className="flex gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEdit(quote);
                  }}
                >
                  <Edit className="h-3 w-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(quote.id);
                  }}
                >
                  <Trash2 className="h-3 w-3 text-destructive" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quote Popup Dialog */}
      <Dialog open={!!selectedQuote} onOpenChange={() => setSelectedQuote(null)}>
        <DialogContent className="max-w-2xl">
          {selectedQuote && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display">
                  {selectedQuote.mentor.name}
                </DialogTitle>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedQuote(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </DialogHeader>
              <div className="space-y-4">
                <blockquote className="text-lg italic text-secondary-foreground border-l-4 border-primary/30 pl-4 py-2">
                  "{selectedQuote.quote}"
                </blockquote>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

