"use client";

import { useContentUpload } from "@/context/ContentUploadContext";
import { CheckCircle2, Loader2, X, XCircle } from "lucide-react";

const ContentUploadStatus = () => {
  const { status, progress, message, dismissUpload } = useContentUpload();
  if (status === "idle") return null;

  const StatusIcon =
    status === "completed" ? CheckCircle2 : status === "error" ? XCircle : Loader2;

  return (
    <section
      aria-live="polite"
      className="fixed bottom-4 right-4 z-[100] w-[min(22rem,calc(100vw-2rem))] rounded-xl border border-gray-200 bg-white p-4 shadow-xl"
    >
      <div className="flex items-start gap-3">
        <StatusIcon
          className={`mt-0.5 h-5 w-5 shrink-0 ${
            status === "uploading"
              ? "animate-spin text-green-600"
              : status === "completed"
                ? "text-green-600"
                : "text-red-600"
          }`}
        />
        <div className="min-w-0 flex-1">
          <p className="font-medium text-gray-900">
            {status === "uploading"
              ? "Uploading content"
              : status === "completed"
                ? "Upload complete"
                : "Upload failed"}
          </p>
          <p className="mt-1 break-words text-sm text-gray-600">{message}</p>
          {status === "uploading" && (
            <>
              <div
                className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100"
                role="progressbar"
                aria-label="Content upload progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
              >
                <div
                  className="h-full rounded-full bg-green-600 transition-[width]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-1 text-right text-xs text-gray-500">
                {Math.round(progress)}%
              </p>
            </>
          )}
        </div>
        {status !== "uploading" && (
          <button
            type="button"
            onClick={dismissUpload}
            className="rounded p-1 text-gray-500 hover:bg-gray-100"
            aria-label="Dismiss upload status"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </section>
  );
};

export default ContentUploadStatus;
