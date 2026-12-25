"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { register as registerUser } from "@/features/auth/actions";

type Props = {
  inviteToken?: string;
};

function RegisterForm({ inviteToken }: Props) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { display_name: "", email: "", password: "" },
  });

  async function onSubmit(values: object) {
    try {
      await registerUser({ ...values, invite_token: inviteToken });
      router.push("/workspaces");
    } catch {
      setMessage("Could not create account");
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="display_name">Name</FieldLabel>
          <Input
            id="display_name"
            placeholder="Yusuf"
            autoComplete="name"
            {...register("display_name", { required: "Enter your name" })}
          />
          <FieldError>{errors.display_name?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            {...register("email", { required: "Enter your email" })}
          />
          <FieldError>{errors.email?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            {...register("password", {
              required: "Enter your password",
              minLength: { value: 8, message: "At least 8 characters" },
            })}
          />
          <FieldDescription>At least 8 characters</FieldDescription>
          <FieldError>{errors.password?.message}</FieldError>
        </Field>

        {inviteToken && (
          <p className="rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
            After signing up you’ll join the workspace you were invited to.
          </p>
        )}

        <FieldError>{message}</FieldError>

        <Button type="submit" disabled={isSubmitting}>
          Create account
        </Button>
      </FieldGroup>
    </form>
  );
}

export default RegisterForm;
