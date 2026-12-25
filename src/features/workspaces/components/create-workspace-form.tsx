"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createWorkspace } from "@/features/workspaces/actions";

function CreateWorkspaceForm() {
  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { name: "", slug: "" } });

  async function onSubmit() {
    const name = getValues("name");
    const slug = getValues("slug");

    try {
      await createWorkspace({ name, slug });
      reset();
      alert("Workspace created");
    } catch {
      alert("Could not create workspace");
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input id="name" {...register("name", { required: "Enter a name" })} />
          <FieldError>{errors.name?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="slug">Slug</FieldLabel>
          <Input
            id="slug"
            {...register("slug", {
              required: "Enter a slug",
              minLength: { value: 2, message: "At least 2 characters" },
              pattern: { value: /^[a-z0-9-]+$/, message: "Only a-z, 0-9 and -" },
            })}
          />
          <FieldDescription>Used in the address, for example my-team</FieldDescription>
          <FieldError>{errors.slug?.message}</FieldError>
        </Field>

        <Button type="submit" className="w-fit" disabled={isSubmitting}>
          Create workspace
        </Button>
      </FieldGroup>
    </form>
  );
}

export default CreateWorkspaceForm;
