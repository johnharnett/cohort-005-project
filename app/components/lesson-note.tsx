import { useState } from "react";
import { useFetcher } from "react-router";
import { NotebookPen } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { Textarea } from "~/components/ui/textarea";
import { cn, formatRelativeTime } from "~/lib/utils";
import { noteLength, type NoteLength } from "~/modules/note-length";

export function LessonNote({
  note,
}: {
  note: { body: string; updatedAt: string } | null;
}) {
  const fetcher = useFetcher<{ ok: boolean; error?: string }>();
  const isSaving = fetcher.state !== "idle";
  const error = fetcher.data?.error;
  const [body, setBody] = useState(note?.body ?? "");
  const length = noteLength(body);

  return (
    <Card className="mb-8">
      <CardContent className="space-y-3 pt-6">
        <div className="flex items-center gap-2">
          <NotebookPen className="size-4 text-muted-foreground" />
          <h2 className="font-semibold">Your notes</h2>
        </div>

        <fetcher.Form method="post" className="space-y-3">
          <input type="hidden" name="intent" value="save-note" />
          <Textarea
            name="body"
            rows={6}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="Only you can read this."
            className="resize-y"
            aria-describedby="note-length"
            aria-invalid={length.overLimit}
          />
          <div className="flex items-center gap-3">
            <Button
              type="submit"
              size="sm"
              disabled={isSaving || length.overLimit}
            >
              {isSaving ? "Saving..." : "Save"}
            </Button>
            <NoteStatus error={error} note={note} />
            <NoteLengthCounter length={length} />
          </div>
        </fetcher.Form>
      </CardContent>
    </Card>
  );
}

function NoteLengthCounter({ length }: { length: NoteLength }) {
  return (
    <span
      id="note-length"
      aria-live="polite"
      className={cn(
        "ml-auto text-xs tabular-nums",
        length.overLimit ? "text-red-600" : "text-muted-foreground"
      )}
    >
      {length.message}
    </span>
  );
}

function NoteStatus({
  error,
  note,
}: {
  error: string | undefined;
  note: { updatedAt: string } | null;
}) {
  if (error) return <span className="text-sm text-red-600">{error}</span>;
  if (!note) return null;
  return (
    <span suppressHydrationWarning className="text-xs text-muted-foreground">
      Last edited {formatRelativeTime(note.updatedAt)}
    </span>
  );
}
