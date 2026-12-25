"use client";

import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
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
      alert("Issue created");
    } catch {
      alert("Could not create issue");
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="title">Title</FieldLabel>
          <Input id="title" {...register("title", { required: "Enter a title" })} />
          <FieldError>{errors.title?.message}</FieldError>
        </Field>

        <Button type="submit" className="w-fit" disabled={isSubmitting}>
          Create issue
        </Button>
      </FieldGroup>
    </form>
  );
}

export default CreateIssueForm;
