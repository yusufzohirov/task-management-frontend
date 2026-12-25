"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { login } from "@/features/auth/actions";

function LoginForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: object) {
    try {
      await login(values);
      router.push("/workspaces");
    } catch {
      setMessage("Could not sign in");
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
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
            autoComplete="current-password"
            {...register("password", { required: "Enter your password" })}
          />
          <FieldError>{errors.password?.message}</FieldError>
        </Field>

        <FieldError>{message}</FieldError>

        <Button type="submit" disabled={isSubmitting}>
          Sign in
        </Button>
      </FieldGroup>
    </form>
  );
}

export default LoginForm;
