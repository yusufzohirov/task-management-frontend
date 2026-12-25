import Link from "next/link";
import { MailIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Props = {
  params: Promise<{ token: string }>;
};

export default async function InvitePage({ params }: Props) {
  const { token } = await params;

  // TODO(логика): загрузить приглашение — GET /invites/:token (публичный, без токена).
  //               Ошибки: 404 — нет такого, 410 — истекло, 409 — уже принято → показать блок ниже.
  const invite = {
    email: "you@example.com",
    role: "member",
    workspace: { name: "Workspace" },
    invited_by: { display_name: "Someone" },
  };

  // TODO(логика): есть ли сессия (cookie access_token или refresh_token).
  const isLoggedIn = false;

  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader className="items-center text-center">
          <span className="mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-muted">
            <MailIcon className="size-5" />
          </span>
          <CardTitle className="text-xl">Join {invite.workspace.name}</CardTitle>
          <CardDescription>
            {invite.invited_by.display_name} invited you to this workspace
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Email</span>
            <span>{invite.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Role</span>
            <Badge variant="secondary">{invite.role}</Badge>
            {/* TODO(логика): название роли для людей (ROLE_LABEL из lib/permissions.ts), например "Member" */}
          </div>
        </CardContent>

        <CardFooter className="grid gap-2">
          {isLoggedIn ? (
            <Button type="button">Accept invite</Button>
          ) : (
            <>
              <Button nativeButton={false} render={<Link href={`/register?invite=${token}`} />}>
                Sign up and accept
              </Button>
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href={`/login?invite=${token}`} />}
              >
                I already have an account
              </Button>
            </>
          )}
          {/* TODO(логика): «Принять» → Server Action acceptInvite(token) → redirect в workspace */}
        </CardFooter>
      </Card>

      {/* Вид для ошибки приглашения (показывать вместо карточки выше):
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle>This invite is no longer valid</CardTitle>
          <CardDescription>It has expired, was already accepted, or the link is wrong</CardDescription>
        </CardHeader>
        <CardFooter className="justify-center">
          <Button variant="outline" nativeButton={false} render={<Link href="/login" />}>Go to sign in</Button>
        </CardFooter>
      </Card> */}
    </main>
  );
}
