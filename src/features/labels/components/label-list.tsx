"use client";

import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createLabel, deleteLabel } from "@/features/labels/actions";
import { loadLabels, useLabelStore } from "@/features/labels/store";

function LabelList() {
  const { workspaceSlug, projectId } = useParams();
  const url = `/workspaces/${workspaceSlug}/projects/${projectId}`;
  const labels = useLabelStore((store) => store.labels);
  const { register, handleSubmit, getValues, reset } = useForm({ defaultValues: { name: "" } });

  async function handleShow() {
    try {
      await loadLabels(url);
    } catch {
    }
  }

  async function handleAdd() {
    const name = getValues("name");

    try {
      await createLabel(url, { name: name, color: "#3B82F6" });
      reset();
      await loadLabels(url);
    } catch {
    }
  }

  async function handleDelete(id) {
    try {
      await deleteLabel(url, id);
      await loadLabels(url);
    } catch {
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="outline" onClick={handleShow}>
        Show labels
      </Button>
      <form onSubmit={handleSubmit(handleAdd)} className="flex gap-2">
        <Input placeholder="New label" {...register("name")} />
        <Button type="submit">Add label</Button>
      </form>

      {labels.map((e) => {
        if (!e.id) return null;

        return (
          <Button key={e.id} size="sm" variant="secondary" onClick={() => handleDelete(e.id)}>
            {e.name} ×
          </Button>
        );
      })}
    </div>
  );
}

export default LabelList;
