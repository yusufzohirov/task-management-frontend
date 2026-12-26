"use client";

import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createIssue, getStates } from "@/features/issues/actions";

function CreateIssueForm() {
  const { workspaceSlug, projectId } = useParams();
  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { title: "" } });

  async function onSubmit() {
    const title = getValues("title");
    const url = `/workspaces/${workspaceSlug}/projects/${projectId}`;

    try {
      const states = await getStates(url);
      const id = states[0].id;

      await createIssue(url, { title: title, state_id: id });
      reset();
    } catch {
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex max-w-xl items-start gap-2">
      <Field>
        <FieldLabel htmlFor="title" className="sr-only">
          Title
        </FieldLabel>
        <Input id="title" placeholder="New issue title" {...register("title", { required: "Enter a title" })} />
        <FieldError>{errors.title?.message}</FieldError>
      </Field>

      <Button type="submit" disabled={isSubmitting}>
        Create issue
      </Button>
    </form>
  );
}

export default CreateIssueForm;
