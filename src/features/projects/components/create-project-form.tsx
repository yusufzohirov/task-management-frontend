"use client";

import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createProject } from "@/features/projects/actions";

function CreateProjectForm() {
  const { workspaceSlug } = useParams();
  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { name: "", identifier: "" } });

  async function onSubmit() {
    const name = getValues("name");
    const identifier = getValues("identifier").toUpperCase();

    try {
      await createProject(String(workspaceSlug), { name, identifier });
      reset();
      alert("Project created");
    } catch {
      alert("Could not create project");
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input
            id="name"
            placeholder="Mobile app"
            {...register("name", { required: "Enter a name" })}
          />
          <FieldError>{errors.name?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="identifier">Project key</FieldLabel>
          <Input
            id="identifier"
            placeholder="MOB"
            className="uppercase"
            {...register("identifier", {
              required: "Enter a key",
              maxLength: { value: 10, message: "Max 10 characters" },
              pattern: { value: /^[a-zA-Z0-9]+$/, message: "Only letters and digits" },
            })}
          />
          <FieldError>{errors.identifier?.message}</FieldError>
        </Field>

        <Button type="submit" className="w-fit" disabled={isSubmitting}>
          Create
        </Button>
      </FieldGroup>
    </form>
  );
}

export default CreateProjectForm;
