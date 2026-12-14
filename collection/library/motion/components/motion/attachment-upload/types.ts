export type AttachmentUploadKind = "file" | "image" | "audio" | "link";

export type AttachmentUploadStatus = "idle" | "uploading" | "complete" | "failed";

export type AttachmentRejectReason = "too-large" | "max-files";

export interface AttachmentUploadItem {
  id: string;
  name: string;
  kind: AttachmentUploadKind;
  /** Bytes. */
  size?: number;
  /** Image source for thumbnails and the preview dialog. Falls back to `href`. */
  previewUrl?: string;
  href?: string;
  /** Audio playhead, in seconds. */
  currentTime?: number;
  /** Audio length, in seconds. */
  duration?: number;
  /** The picked file, for items added through the dropzone. */
  file?: File;
  status?: AttachmentUploadStatus;
  /** Shown under the name when `status` is "failed". */
  error?: string;
}

export interface AttachmentUploadClassNames {
  dropzone?: string;
  list?: string;
  row?: string;
}
