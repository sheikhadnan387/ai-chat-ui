import { FileText, X } from "lucide-react";
import { formatFileSize } from "@/lib/utils";
import type { Attachment } from "@/types/chat";

type AttachmentChipProps = {
  attachment: Attachment;
  onRemove?: (id: string) => void;
};

export function AttachmentChip({ attachment, onRemove }: AttachmentChipProps) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-2.5 py-1.5 text-xs">
      <FileText className="size-3.5 shrink-0 text-muted-foreground" />
      <div className="min-w-0">
        <p className="max-w-[140px] truncate font-medium leading-tight">{attachment.name}</p>
        <p className="text-muted-foreground leading-tight">{formatFileSize(attachment.size)}</p>
      </div>
      {onRemove && (
        <button
          type="button"
          onClick={() => onRemove(attachment.id)}
          aria-label={`Remove ${attachment.name}`}
          className="ml-1 rounded-full p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <X className="size-3.5" />
        </button>
      )}
    </div>
  );
}
