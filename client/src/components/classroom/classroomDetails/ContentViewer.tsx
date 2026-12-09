"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, FileText, Minimize2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type ContentViewerProps = {
  contentFiles: string[];
  contentTitle: string;
};

const getFileName = (url: string, index: number, contentTitle: string) => {
  try {
    const parsedUrl = new URL(url);
    const pathName = decodeURIComponent(
      parsedUrl.pathname.split("/").filter(Boolean).pop() ?? "",
    );
    if (
      pathName &&
      pathName !== "view" &&
      pathName !== "preview" &&
      !/^[\w-]{20,}$/.test(pathName)
    ) {
      return pathName;
    }
  } catch {
    // Use the content title if the stored URL is not a valid absolute URL.
  }

  return contentFilesTitle(contentTitle, index);
};

const contentFilesTitle = (contentTitle: string, index: number) =>
  `${contentTitle} · File ${index + 1}`;

const isImageFile = (fileName: string) =>
  ["png", "jpg", "jpeg", "gif", "webp", "bmp", "svg"].includes(
    fileName.split(".").pop()?.toLowerCase() ?? "",
  );

const getPreviewUrl = (url: string, fileName: string) => {
  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.hostname === "drive.google.com") {
      const fileId =
        parsedUrl.pathname.match(/\/file\/d\/([^/]+)/)?.[1] ??
        parsedUrl.searchParams.get("id");
      if (fileId) {
        if (isImageFile(fileName)) {
          return `https://drive.google.com/uc?export=view&id=${encodeURIComponent(fileId)}`;
        }
        return `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/preview`;
      }
    }

    if (parsedUrl.hostname.includes("dropbox")) {
      parsedUrl.searchParams.delete("dl");
      parsedUrl.searchParams.set("raw", "1");
    }

    const extension = fileName.split(".").pop()?.toLowerCase();
    if (
      ["doc", "docx", "xls", "xlsx", "ppt", "pptx"].includes(extension ?? "")
    ) {
      return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(parsedUrl.toString())}`;
    }

    return parsedUrl.toString();
  } catch {
    return url;
  }
};

const ContentViewer = ({ contentFiles, contentTitle }: ContentViewerProps) => {
  const [expandedFile, setExpandedFile] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const duration = prefersReducedMotion ? 0 : 0.32;

  return (
    <motion.div
      layout
      className="mx-auto grid w-full max-w-280 grid-cols-1 gap-4 md:grid-cols-2"
      transition={{ layout: { duration, ease: [0.22, 1, 0.36, 1] } }}
    >
      {contentFiles.map((fileUrl, index) => {
        const isExpanded = expandedFile === index;
        const fileName = getFileName(fileUrl, index, contentTitle);
        const previewUrl = getPreviewUrl(fileUrl, fileName);
        const isImage = isImageFile(fileName);
        const previewId = `content-file-preview-${index}`;

        return (
          <motion.article
            layout
            key={`${fileUrl}-${index}`}
            transition={{ layout: { duration, ease: [0.22, 1, 0.36, 1] } }}
            className={isExpanded ? "md:col-span-2" : ""}
          >
            <div className="overflow-hidden rounded-2xl border border-[#e4eee6] bg-white shadow-[0_8px_28px_-22px_rgba(47,97,56,0.42)] transition duration-200 hover:border-[#b8d5be] hover:shadow-[0_14px_34px_-22px_rgba(47,97,56,0.35)]">
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-controls={previewId}
                onClick={() => setExpandedFile(isExpanded ? null : index)}
                className="flex min-h-22 w-full items-center gap-4 px-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#4eab60] sm:px-5"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#eef7ef] text-[#4eab60]">
                  <FileText aria-hidden="true" className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-[#303b33] sm:text-base">
                    {fileName}
                  </span>
                  <span className="mt-1 block text-xs text-[#818a83]">
                    {isExpanded ? "Preview open" : "Select to preview"}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`size-5 shrink-0 text-[#5A7D65] transition-transform duration-300 ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.section
                    id={previewId}
                    key="file-preview"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden border-t border-[#edf1ed]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 bg-[#f7faf7] px-4 py-3 sm:px-5">
                      <p className="min-w-0 truncate text-sm font-medium text-[#354238]">
                        {fileName}
                      </p>
                      <div className="flex items-center gap-2">
                        <a
                          href={fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-[#526b57] transition-colors hover:bg-[#eaf5ec] hover:text-[#4eab60]"
                        >
                          Open file
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-3.5"
                          />
                        </a>
                        <button
                          type="button"
                          onClick={() => setExpandedFile(null)}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#dce9de] bg-white px-3 text-xs font-medium text-[#526b57] transition-colors hover:border-[#b8d5be] hover:bg-[#eef7ef] hover:text-[#4eab60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60]"
                        >
                          <Minimize2 aria-hidden="true" className="size-3.5" />
                          Minimize viewer
                        </button>
                      </div>
                    </div>
                    {isImage ? (
                      <div className="flex min-h-80 w-full justify-center bg-[#f7faf7] p-3 sm:p-5">
                        {}
                        <Image
                          src={previewUrl}
                          alt={fileName}
                          width={800}
                          height={600}
                          className="h-auto max-h-[65vh] w-full rounded-lg object-contain"
                        />
                      </div>
                    ) : (
                      <iframe
                        src={previewUrl}
                        title={`Preview: ${fileName}`}
                        loading="lazy"
                        allowFullScreen
                        className="h-[65vh] min-h-80 w-full bg-[#f7faf7]"
                      />
                    )}
                  </motion.section>
                )}
              </AnimatePresence>
            </div>
          </motion.article>
        );
      })}
    </motion.div>
  );
};

export default ContentViewer;
