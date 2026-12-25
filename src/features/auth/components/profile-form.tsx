"use client";

import { useForm } from "react-hook-form";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { updateMe } from "@/features/auth/actions";

type Props = {
  user: {
    email: string;
    display_name: string;
    avatar_url: string | null;
  };
};

function ProfileForm({ user }: Props) {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { display_name: user.display_name, avatar_url: user.avatar_url ?? "" },
  });

  async function onSubmit() {
    const display_name = getValues("display_name");
    const avatar_url = getValues("avatar_url") || null;

    try {
      await updateMe({ display_name, avatar_url });
      alert("Profile saved");
    } catch {
      alert("Could not save profile");
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <div className="flex items-center gap-4">
          <Avatar className="size-14">
            {user.avatar_url && <AvatarImage src={user.avatar_url} alt={user.display_name} />}
            <AvatarFallback className="text-lg">
              {user.display_name.slice(0, 1).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="grid">
            <span className="font-medium">{user.display_name}</span>
            <span className="text-sm text-muted-foreground">{user.email}</span>
          </div>
        </div>

        <Field>
          <FieldLabel htmlFor="display_name">Name</FieldLabel>
          <Input
            id="display_name"
            {...register("display_name", { required: "Enter your name" })}
          />
          <FieldError>{errors.display_name?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="avatar_url">Avatar URL</FieldLabel>
          <Input
            id="avatar_url"
            type="url"
            placeholder="https://..."
            {...register("avatar_url")}
          />
          <FieldDescription>Optional</FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input id="email" value={user.email} disabled readOnly />
          <FieldDescription>Email can’t be changed</FieldDescription>
        </Field>

        <Button type="submit" className="w-fit" disabled={isSubmitting}>
          Save
        </Button>
      </FieldGroup>
    </form>
  );
}

export default ProfileForm;
