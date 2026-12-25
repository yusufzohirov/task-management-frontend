import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Auth from "@/features/auth/components/auth";
import ChangePasswordForm from "@/features/auth/components/change-password-form";
import LogoutButton from "@/features/auth/components/logout-button";
import Profile from "@/features/auth/components/profile";

export default function ProfilePage() {
  return (
    <main className="mx-auto grid w-full max-w-2xl gap-6 p-6">
      <Auth />
      <h1 className="text-2xl font-semibold">Profile</h1>

      <Card>
        <CardHeader>
          <CardTitle>Personal details</CardTitle>
          <CardDescription>Members of your workspaces see your name and avatar</CardDescription>
        </CardHeader>
        <CardContent>
          <Profile />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Change password</CardTitle>
          <CardDescription>You’ll need to sign in again on every device</CardDescription>
        </CardHeader>
        <CardContent>
          <ChangePasswordForm />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sign out</CardTitle>
          <CardDescription>End your session on this device</CardDescription>
        </CardHeader>
        <CardContent>
          <LogoutButton />
        </CardContent>
      </Card>
    </main>
  );
}
