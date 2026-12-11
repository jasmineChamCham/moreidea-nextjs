import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { Edit2, Trash2, Check, X, Plus, Star } from "lucide-react";
import { BookVideoSource, sourcesApi, ExtractedIdea } from "@/lib/sources.api";
import { queryKeys } from "@/lib/queryKeys";

type Idea = ExtractedIdea;

interface IdeasTableProps {
  ideas: Idea[];
  sourceId: string;
  sourceCreator: string | null;
  sourceTitle: string;
}

export default function IdeasTable({ ideas, sourceId, sourceCreator, sourceTitle }: IdeasTableProps) {
  const queryClient = useQueryClient();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState({ ideaText: "", core: "", importance: "", application: "", example: "" });
  const [addingIdea, setAddingIdea] = useState(false);
  const [newIdea, setNewIdea] = useState({ ideaText: "", core: "", importance: "", application: "", example: "" });

  const updateCachedIdeaCount = (delta: number) => {
    queryClient.setQueryData<BookVideoSource[]>(queryKeys.sources, (current) =>
      current?.map((source) => source.id === sourceId
        ? { ...source, _count: { ...source._count, ideas: Math.max(0, (source._count?.ideas ?? 0) + delta) } }
        : source),
    );
  };

  const updateIdeaMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<ExtractedIdea> }) =>
      sourcesApi.updateIdea(id, payload),
    onSuccess: (updatedIdea) => {
      const cachedIdeas = queryClient.getQueryData<ExtractedIdea[]>(queryKeys.sourceIdeas(sourceId));
      if (cachedIdeas) queryClient.setQueryData<ExtractedIdea[]>(queryKeys.sourceIdeas(sourceId), (current) =>
        current?.map((idea) => idea.id === updatedIdea.id ? { ...idea, ...updatedIdea } : idea),
      );
      else void queryClient.invalidateQueries({ queryKey: queryKeys.sourceIdeas(sourceId) });
      setEditingId(null);
    },
    onError: () => toast.error("Failed to update idea"),
  });

  const deleteIdeaMutation = useMutation({
    mutationFn: sourcesApi.deleteIdea,
    onSuccess: (_, id) => {
      const cachedIdeas = queryClient.getQueryData<ExtractedIdea[]>(queryKeys.sourceIdeas(sourceId));
      if (cachedIdeas) queryClient.setQueryData<ExtractedIdea[]>(queryKeys.sourceIdeas(sourceId), (current) =>
        current?.filter((idea) => idea.id !== id),
      );
      else void queryClient.invalidateQueries({ queryKey: queryKeys.sourceIdeas(sourceId) });
      if (cachedIdeas) updateCachedIdeaCount(-1);
    },
    onError: () => toast.error("Failed to delete idea"),
  });

  const addIdeaMutation = useMutation({
    mutationFn: (payload: Partial<ExtractedIdea>) => sourcesApi.createIdea(sourceId, payload),
    onSuccess: (createdIdea) => {
      const cachedIdeas = queryClient.getQueryData<ExtractedIdea[]>(queryKeys.sourceIdeas(sourceId));
      if (cachedIdeas) queryClient.setQueryData<ExtractedIdea[]>(queryKeys.sourceIdeas(sourceId), (current) => current
        ? current.some((idea) => idea.id === createdIdea.id) ? current : [...current, createdIdea]
        : current,
      );
      else void queryClient.invalidateQueries({ queryKey: queryKeys.sourceIdeas(sourceId) });
      if (cachedIdeas) updateCachedIdeaCount(1);
      setNewIdea({ ideaText: "", core: "", importance: "", application: "", example: "" });
      setAddingIdea(false);
    },
    onError: () => toast.error("Failed to add idea"),
  });

  const handleStartEdit = (idea: Idea) => {
    setEditingId(idea.id);
    setEditValues({
      ideaText: idea.ideaText,
      core: idea.core || "",
      importance: idea.importance || "",
      application: idea.application || "",
      example: idea.example || ""
    });
  };

  const handleSaveEdit = async () => {
    if (!editingId) return;
    updateIdeaMutation.mutate({ id: editingId, payload: editValues });
  };

  const handleDeleteIdea = async (id: string) => {
    deleteIdeaMutation.mutate(id);
  };

  const handleAddIdea = async () => {
    if (!newIdea.ideaText.trim()) return;
    addIdeaMutation.mutate({
        ideaText: newIdea.ideaText.trim(),
        core: newIdea.core.trim() || undefined,
        importance: newIdea.importance.trim() || undefined,
        application: newIdea.application.trim() || undefined,
        example: newIdea.example.trim() || undefined,
      });
  };

  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[20%]">Idea</TableHead>
            <TableHead className="w-[15%]">Core</TableHead>
            <TableHead className="w-[15%]">Importance</TableHead>
            <TableHead className="w-[15%]">Application</TableHead>
            <TableHead className="w-[15%]">Example</TableHead>
            <TableHead className="w-[20%] text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ideas.map((idea) => (
            <TableRow key={idea.id}>
              {editingId === idea.id ? (
                <>
                  <TableCell>
                    <Input value={editValues.ideaText} onChange={(e) => setEditValues(v => ({ ...v, ideaText: e.target.value }))} />
                  </TableCell>
                  <TableCell>
                    <Input value={editValues.core} onChange={(e) => setEditValues(v => ({ ...v, core: e.target.value }))} />
                  </TableCell>
                  <TableCell>
                    <Input value={editValues.importance} onChange={(e) => setEditValues(v => ({ ...v, importance: e.target.value }))} />
                  </TableCell>
                  <TableCell>
                    <Input placeholder="Application..." value={editValues.application || ""} onChange={(e) => setEditValues(v => ({ ...v, application: e.target.value }))} />
                  </TableCell>
                  <TableCell>
                    <Input placeholder="Example..." value={editValues.example || ""} onChange={(e) => setEditValues(v => ({ ...v, example: e.target.value }))} />
                  </TableCell>
                  <TableCell className="text-right space-x-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleSaveEdit}>
                      <Check className="h-4 w-4 text-primary" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setEditingId(null)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </>
              ) : (
                <>
                  <TableCell className="text-sm">{idea.ideaText}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{idea.core || "—"}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{idea.importance || "—"}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{idea.application || "—"}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{idea.example || "—"}</TableCell>
                  <TableCell className="text-right space-x-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleStartEdit(idea)}>
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDeleteIdea(idea.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </>
              )}
            </TableRow>
          ))}
          {addingIdea && (
            <TableRow>
              <TableCell>
                <Input placeholder="New idea..." value={newIdea.ideaText} onChange={(e) => setNewIdea(v => ({ ...v, ideaText: e.target.value }))} />
              </TableCell>
              <TableCell>
                <Input placeholder="Core..." value={newIdea.core} onChange={(e) => setNewIdea(v => ({ ...v, core: e.target.value }))} />
              </TableCell>
              <TableCell>
                <Input placeholder="Importance..." value={newIdea.importance} onChange={(e) => setNewIdea(v => ({ ...v, importance: e.target.value }))} />
              </TableCell>
              <TableCell>
                <Input placeholder="Application..." value={newIdea.application || ""} onChange={(e) => setNewIdea(v => ({ ...v, application: e.target.value }))} />
              </TableCell>
              <TableCell>
                <Input placeholder="Example..." value={newIdea.example || ""} onChange={(e) => setNewIdea(v => ({ ...v, example: e.target.value }))} />
              </TableCell>
              <TableCell className="text-right space-x-1">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleAddIdea}>
                  <Check className="h-4 w-4 text-primary" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setAddingIdea(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          )}
          {ideas.length === 0 && !addingIdea && (
            <TableRow>
              <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                No ideas yet. Add a source to generate ideas with AI.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <div className="flex items-center justify-start mt-4 pt-4 border-t border-border">
        <Button variant="outline" size="sm" onClick={() => setAddingIdea(true)} disabled={addingIdea}>
          <Plus className="h-4 w-4" /> Add Idea
        </Button>
      </div>
    </div>
  );
}
