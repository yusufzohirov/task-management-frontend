"use client";

import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { create } from "zustand";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { changeRole, getMembers, inviteMember, removeMember } from "@/features/workspaces/actions";

const useMemberStore = create(() => ({
  members: [{ user_id: "", role: "", user: { display_name: "", email: "" } }],
  inviteLink: "",
}));

function MemberList() {
  const { workspaceSlug } = useParams();
  const slug = String(workspaceSlug);
  const members = useMemberStore((store) => store.members);
  const inviteLink = useMemberStore((store) => store.inviteLink);

  async function loadMembers() {
    try {
      useMemberStore.setState({ members: await getMembers(slug) });
    } catch {
    }
  }

  const { register, handleSubmit, getValues, reset } = useForm({ defaultValues: { email: "" } });

  async function handleInvite() {
    const email = getValues("email");

    if (email) {
      try {
        const invite = await inviteMember(slug, { email: email });
        useMemberStore.setState({ inviteLink: "/invites/" + invite.token });
        reset();
      } catch {
      }
    }
  }

  async function handleRole(userId, role) {
    try {
      await changeRole(slug, userId, { role: role });
      await loadMembers();
    } catch {
    }
  }

  async function handleRemove(userId) {
    try {
      await removeMember(slug, userId);
      await loadMembers();
    } catch {
    }
  }

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-medium">Manage members</h2>

        <Button variant="outline" onClick={loadMembers}>
          Show members
        </Button>
      </div>

      <form onSubmit={handleSubmit(handleInvite)} className="flex gap-2">
        <Input type="email" placeholder="Email" {...register("email")} />
        <Button type="submit">Invite member</Button>
      </form>

      {inviteLink && (
        <a href={inviteLink} className="text-sm underline">
          Invite created. Open link
        </a>
      )}

      {members.map((e) => {
        if (!e.user_id) return null;

        return (
          <Card key={e.user_id} size="sm">
            <CardContent className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted font-medium uppercase">
                {e.user.display_name.slice(0, 1)}
              </span>

              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{e.user.display_name}</p>
                <p className="truncate text-sm text-muted-foreground">
                  {e.user.email} · {e.role}
                </p>
              </div>

              {e.role !== "owner" && (
                <select
                  aria-label="Role"
                  value={e.role}
                  onChange={(event) => handleRole(e.user_id, event.target.value)}
                  className="h-8 rounded-md border bg-card px-2 text-sm"
                >
                  <option value="admin">admin</option>
                  <option value="member">member</option>
                  <option value="guest">guest</option>
                </select>
              )}

              {e.role !== "owner" && (
                <Button size="sm" variant="outline" onClick={() => handleRemove(e.user_id)}>
                  Remove
                </Button>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export default MemberList;
