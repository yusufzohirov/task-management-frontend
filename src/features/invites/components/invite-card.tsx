"use client";

import { useParams, useRouter } from "next/navigation";
import { create } from "zustand";
import { Button } from "@/components/ui/button";
import { acceptInvite, getInvite } from "@/features/invites/actions";

const useInviteStore = create(() => ({
  invite: { email: "", role: "", workspace: { name: "", slug: "" } },
  error: "",
}));

function InviteCard() {
  const { token } = useParams();
  const router = useRouter();
  const invite = useInviteStore((store) => store.invite);
  const error = useInviteStore((store) => store.error);

  async function handleShow() {
    try {
      useInviteStore.setState({ invite: await getInvite(String(token)), error: "" });
    } catch {
      useInviteStore.setState({ error: "Invite not found or expired" });
    }
  }

  async function handleAccept() {
    try {
      await acceptInvite(String(token));
      router.push("/workspaces/" + invite.workspace.slug + "/projects");
    } catch {
      useInviteStore.setState({ error: "Sign in with the invited email" });
    }
  }

  return (
    <div className="grid gap-3">
      <Button variant="outline" onClick={handleShow}>
        Show invite
      </Button>
      <p>
        {invite.workspace.name} {invite.email} {invite.role}
      </p>
      <Button onClick={handleAccept}>Accept invite</Button>
      <p className="text-destructive">{error}</p>
    </div>
  );
}

export default InviteCard;
