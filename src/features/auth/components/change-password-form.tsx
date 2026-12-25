"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { changePassword, logout } from "@/features/auth/actions";

function ChangePasswordForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { current_password: "", new_password: "", confirm_password: "" },
  });

  async function onSubmit() {
    try {
      await changePassword({
        current_password: getValues("current_password"),
        new_password: getValues("new_password"),
      });
      await logout();
      router.push("/login");
    } catch {
      alert("Could not change password");
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="current_password">Current password</FieldLabel>
          <Input
            id="current_password"
            type="password"
            autoComplete="current-password"
            {...register("current_password", { required: "Enter your current password" })}
          />
          <FieldError>{errors.current_password?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="new_password">New password</FieldLabel>
          <Input
            id="new_password"
            type="password"
            autoComplete="new-password"
            {...register("new_password", {
              required: "Enter a new password",
              minLength: { value: 8, message: "At least 8 characters" },
            })}
          />
          <FieldDescription>At least 8 characters</FieldDescription>
          <FieldError>{errors.new_password?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="confirm_password">Confirm new password</FieldLabel>
          <Input
            id="confirm_password"
            type="password"
            autoComplete="new-password"
            {...register("confirm_password", {
              validate: (value) => value === getValues("new_password") || "Passwords do not match",
            })}
          />
          <FieldError>{errors.confirm_password?.message}</FieldError>
        </Field>

        <Button type="submit" className="w-fit" disabled={isSubmitting}>
          Change password
        </Button>
      </FieldGroup>
    </form>
  );
}

export default ChangePasswordForm;
