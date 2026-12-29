"use client";

export type UploadProgressHandler = (percentage: number) => void;

const CHUNK_SIZE = 8 * 1024 * 1024;
const UPLOAD_ENDPOINT = "/api/content-upload";

interface UploadRequestOptions {
  action: "start" | "append" | "finish";
  fileName: string;
  sessionId?: string;
  offset?: number;
  body?: Blob;
  onProgress?: (loaded: number) => void;
}

const uploadChunk = ({
  action,
  fileName,
  sessionId,
  offset,
  body = new Blob(),
  onProgress,
}: UploadRequestOptions) =>
  new Promise<Record<string, string>>((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open("POST", UPLOAD_ENDPOINT);
    request.setRequestHeader("Content-Type", "application/octet-stream");
    request.setRequestHeader("x-dropbox-action", action);
    request.setRequestHeader("x-file-name", encodeURIComponent(fileName));
    if (sessionId) request.setRequestHeader("x-upload-session-id", sessionId);
    if (offset !== undefined) {
      request.setRequestHeader("x-upload-offset", String(offset));
    }

    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(event.loaded);
    };
    request.onerror = () => reject(new Error("Could not connect to the upload service."));
    request.onabort = () => reject(new Error("The file upload was cancelled."));
    request.onload = () => {
      let response: Record<string, string> = {};
      try {
        response = request.responseText ? JSON.parse(request.responseText) : {};
      } catch {
        reject(new Error("The upload service returned an invalid response."));
        return;
      }

      if (request.status < 200 || request.status >= 300) {
        reject(new Error(response.error || "A file could not be uploaded."));
        return;
      }
      resolve(response);
    };
    request.send(body);
  });

export const uploadContentToDropbox = async (
  files: File[],
  onProgress?: UploadProgressHandler,
) => {
  const totalBytes = files.reduce((total, file) => total + file.size, 0);
  const transferredBytes = files.map(() => 0);
  const updateProgress = (fileIndex: number, loadedInChunk: number, chunkStart: number) => {
    transferredBytes[fileIndex] = chunkStart + loadedInChunk;
    const transferred = transferredBytes.reduce((total, value) => total + value, 0);
    onProgress?.(totalBytes === 0 ? 0 : Math.min(100, (transferred / totalBytes) * 100));
  };

  const fileUrls = await Promise.all(
    files.map(async (file, fileIndex) => {
      const { sessionId } = await uploadChunk({
        action: "start",
        fileName: file.name,
      });
      if (!sessionId) throw new Error(`Could not start uploading ${file.name}.`);

      let offset = 0;
      while (offset < file.size) {
        const chunk = file.slice(offset, Math.min(offset + CHUNK_SIZE, file.size));
        const isLastChunk = offset + chunk.size === file.size;
        const result = await uploadChunk({
          action: isLastChunk ? "finish" : "append",
          fileName: file.name,
          sessionId,
          offset,
          body: chunk,
          onProgress: (loaded) => updateProgress(fileIndex, loaded, offset),
        });
        offset += chunk.size;
        transferredBytes[fileIndex] = offset;
        if (isLastChunk && !result.fileUrl) {
          throw new Error(`Dropbox did not return a link for ${file.name}.`);
        }
        if (isLastChunk) return result.fileUrl;
      }

      const result = await uploadChunk({
        action: "finish",
        fileName: file.name,
        sessionId,
        offset,
      });
      if (!result.fileUrl) {
        throw new Error(`Dropbox did not return a link for ${file.name}.`);
      }
      return result.fileUrl;
    }),
  );

  onProgress?.(100);
  return { fileUrls };
};
