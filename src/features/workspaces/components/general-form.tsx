"use client";

import { useForm } from "react-hook-form";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { deleteWorkspace, getWorkspace, leaveWorkspace, updateWorkspace } from "@/features/workspaces/actions";

function GeneralForm() {
  const { workspaceSlug } = useParams();
  const slug = String(workspaceSlug);
  const router = useRouter();

  async function handleDelete() {
    try {
      await deleteWorkspace(slug);
      router.replace("/workspaces");
    } catch {
    }
  }

  async function handleLeave() {
    try {
      await leaveWorkspace(slug);
      router.replace("/workspaces");
    } catch {
    }
  }

  async function loadName() {
    try {
      const workspace = await getWorkspace(slug);
      return { name: workspace.name };
    } catch {
      return { name: "" };
    }
  }

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm({ defaultValues: loadName });

  async function onSubmit() {
    const name = getValues("name");

    try {
      await updateWorkspace(slug, { name: name });
      reset({ name: name });
    } catch {
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="name">Workspace name</FieldLabel>
          <Input id="name" {...register("name", { required: true })} />
          <FieldError>{errors.name && "Enter a name"}</FieldError>
        </Field>

        <Button type="submit" className="w-fit" disabled={!isDirty || isSubmitting}>
          Save
        </Button>

        <div className="mt-6 flex gap-2">
          <Button type="button" variant="outline" onClick={handleLeave}>
            Leave workspace
          </Button>
          <Button type="button" variant="destructive" onClick={handleDelete}>
            Delete workspace
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}

export default GeneralForm;
