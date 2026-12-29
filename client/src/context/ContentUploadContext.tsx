"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";

export type ContentUploadStatus = "idle" | "uploading" | "completed" | "error";

interface ContentUploadState {
  status: ContentUploadStatus;
  progress: number;
  message: string;
}

interface ContentUploadContextValue extends ContentUploadState {
  startUpload: (
    task: (
      reportProgress: (percentage: number, message?: string) => void,
    ) => Promise<string>,
  ) => void;
  dismissUpload: () => void;
}

const initialState: ContentUploadState = {
  status: "idle",
  progress: 0,
  message: "",
};

const ContentUploadContext = createContext<ContentUploadContextValue | undefined>(
  undefined,
);

export const ContentUploadProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [upload, setUpload] = useState(initialState);
  const uploadInProgress = useRef(false);

  const startUpload = useCallback(
    (
      task: (
        reportProgress: (percentage: number, message?: string) => void,
      ) => Promise<string>,
    ) => {
      if (uploadInProgress.current) return;
      uploadInProgress.current = true;
      setUpload({ status: "uploading", progress: 0, message: "Preparing upload..." });

      const reportProgress = (percentage: number, message?: string) => {
        setUpload((current) =>
          current.status !== "uploading"
            ? current
            : {
                ...current,
                progress: Math.max(0, Math.min(100, percentage)),
                message: message || "Uploading files...",
              },
        );
      };

      void (async () => {
        try {
          const message = await task(reportProgress);
          setUpload({ status: "completed", progress: 100, message });
        } catch (error) {
          setUpload({
            status: "error",
            progress: 0,
            message:
              error instanceof Error ? error.message : "The content upload failed.",
          });
        } finally {
          uploadInProgress.current = false;
        }
      })();
    },
    [],
  );

  const dismissUpload = useCallback(() => {
    if (!uploadInProgress.current) setUpload(initialState);
  }, []);

  return (
    <ContentUploadContext.Provider
      value={{ ...upload, startUpload, dismissUpload }}
    >
      {children}
    </ContentUploadContext.Provider>
  );
};

export const useContentUpload = () => {
  const context = useContext(ContentUploadContext);
  if (!context) {
    throw new Error("useContentUpload must be used within a ContentUploadProvider.");
  }
  return context;
};
