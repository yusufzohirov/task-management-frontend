"use client";

import { useParams } from "next/navigation";
import { create } from "zustand";
import { Button } from "@/components/ui/button";
import { createAttachment, deleteAttachment, getAttachments, sendFile } from "@/features/attachments/actions";

const useAttachmentStore = create(() => ({
  openId: "",
  files: [{ id: "", file_name: "", download_url: "" }],
}));

function AttachmentList({ id }) {
  const { workspaceSlug, projectId } = useParams();
  const url = `/workspaces/${workspaceSlug}/projects/${projectId}`;
  const openId = useAttachmentStore((store) => store.openId);
  const files = useAttachmentStore((store) => store.files);

  async function loadFiles() {
    try {
      useAttachmentStore.setState({ openId: id, files: await getAttachments(url, id) });
    } catch {
    }
  }

  async function handleUpload(file) {
    if (file) {
      try {
        const upload = await createAttachment(url, id, file);
        await sendFile(upload, file);
        await loadFiles();
      } catch {
      }
    }
  }

  async function handleDelete(fileId) {
    try {
      await deleteAttachment(url, fileId);
      await loadFiles();
    } catch {
    }
  }

  return (
    <div className="flex w-full flex-col gap-2 text-sm">
      <Button size="sm" variant="ghost" className="w-fit" onClick={loadFiles}>
        Show files
      </Button>

      <input type="file" aria-label="Attach file" onChange={(event) => handleUpload(event.target.files?.[0])} />

      {openId === id &&
        files.map((e) => (
          <div key={e.id} className="flex items-center gap-2">
            <a href={e.download_url} className="underline break-all">
              {e.file_name}
            </a>
            <Button size="sm" variant="destructive" onClick={() => handleDelete(e.id)}>
              Delete
            </Button>
          </div>
        ))}
    </div>
  );
}

export default AttachmentList;
