"use client";

import { useForm } from "react-hook-form";
import { useParams, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loadIssues, useIssueStore } from "@/features/issues/store";
import { createState } from "@/features/states/actions";

function StateForm() {
  const { workspaceSlug, projectId } = useParams();
  const search = useSearchParams().get("search") || "";
  const url = `/workspaces/${workspaceSlug}/projects/${projectId}`;
  const states = useIssueStore((store) => store.states);
  const { register, handleSubmit, getValues, reset } = useForm({ defaultValues: { name: "" } });

  async function handleAdd() {
    const name = getValues("name");

    try {
      await createState(url, {
        name: name,
        color: "#3B82F6",
        group: "started",
        order: states.length,
      });
      reset();
      await loadIssues(url, search);
    } catch {
    }
  }

  return (
    <form onSubmit={handleSubmit(handleAdd)} className="flex max-w-xl gap-2">
      <Input placeholder="New status" {...register("name")} />
      <Button type="submit">Add status</Button>
    </form>
  );
}

export default StateForm;
