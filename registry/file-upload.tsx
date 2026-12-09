"use client";

import { Upload } from "lucide-react";
import { useId, useState } from "react";

export function FileUpload({
  label = "Choose files",
  accept,
  multiple,
  maxBytes,
  onFiles,
}: {
  label?: string;
  accept?: string;
  multiple?: boolean;
  maxBytes?: number;
  onFiles: (files: File[]) => void;
}) {
  const id = useId();
  const [dragging, setDragging] = useState(false);
  const [message, setMessage] = useState("");

  function select(list: FileList | null) {
    if (!list?.length) return;
    const kinds = (accept ?? "")
      .toLowerCase()
      .split(",")
      .map((kind) => kind.trim())
      .filter(Boolean);
    const files = Array.from(list).filter((file) => {
      const matches =
        !kinds.length ||
        kinds.some((kind) =>
          kind.startsWith(".")
            ? file.name.toLowerCase().endsWith(kind)
            : kind.endsWith("/*")
              ? file.type.toLowerCase().startsWith(kind.slice(0, -1))
              : file.type.toLowerCase() === kind,
        );
      return matches && (maxBytes === undefined || file.size <= maxBytes);
    });
    const picked = multiple ? files : files.slice(0, 1);
    setMessage(
      picked.length === list.length
        ? ""
        : "Some files were skipped. Check the file type, size, or number allowed.",
    );
    if (picked.length) onFiles(picked);
  }

  return (
    <div className="grid w-full min-w-0 gap-2">
      <label
        onDragOver={(event) => {
          if (event.dataTransfer.types.includes("Files")) {
            event.preventDefault();
            setDragging(true);
          }
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node))
            setDragging(false);
        }}
        onDrop={(event) => {
          if (!event.dataTransfer.types.includes("Files")) return;
          event.preventDefault();
          setDragging(false);
          select(event.dataTransfer.files);
        }}
        className={
          "relative grid min-h-24 cursor-pointer place-items-center gap-1 rounded-xl border border-dashed border-secondary-label px-3 py-4 text-center text-sm/5 text-label focus-within:outline-2 focus-within:outline-accent " +
          (dragging ? "bg-fill" : "bg-surface hover:bg-canvas")
        }
      >
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          aria-describedby={id}
          className="sr-only"
          onChange={(event) => {
            select(event.currentTarget.files);
            event.currentTarget.value = "";
          }}
        />
        <Upload size={18} aria-hidden="true" className="text-info" />
        <span className="font-medium">{label}</span>
        <span id={id} className="text-xs/4 text-secondary-label">
          or drop {multiple ? "files" : "a file"} here
          {accept ? " · " + accept : ""}
        </span>
      </label>
      {message && (
        <p role="alert" className="text-sm/5 text-destructive">
          {message}
        </p>
      )}
    </div>
  );
}
