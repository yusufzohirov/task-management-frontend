import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import InviteCard from "@/features/invites/components/invite-card";

export default function InvitePage() {
  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Workspace invite</CardTitle>
        </CardHeader>
        <CardContent>
          <InviteCard />
        </CardContent>
      </Card>
    </main>
  );
}
