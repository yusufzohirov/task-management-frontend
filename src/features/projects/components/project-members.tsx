"use client";

import { useParams } from "next/navigation";
import { create } from "zustand";
import { Button } from "@/components/ui/button";
import { addProjectMember, getProjectMembers, removeProjectMember } from "@/features/projects/actions";
import { getMembers } from "@/features/workspaces/actions";

const useProjectMemberStore = create(() => ({
  openId: "",
  people: [{ user_id: "", added: false, user: { display_name: "" } }],
}));

function ProjectMembers({ id }) {
  const { workspaceSlug } = useParams();
  const openId = useProjectMemberStore((store) => store.openId);
  const people = useProjectMemberStore((store) => store.people);

  async function handleShow() {
    try {
      const people = await getMembers(workspaceSlug);
      const members = await getProjectMembers(workspaceSlug, id);

      for (const person of people) {
        person.added = members.some((e) => e.user_id === person.user_id);
      }

      useProjectMemberStore.setState({ openId: id, people: people });
    } catch {
    }
  }

  async function handleClick(userId, added) {
    try {
      if (added === true) {
        await removeProjectMember(workspaceSlug, id, userId);
      } else {
        await addProjectMember(workspaceSlug, id, { user_id: userId });
      }

      await handleShow();
    } catch {
    }
  }

  if (openId !== id) {
    return (
      <Button variant="outline" size="sm" className="w-fit" onClick={handleShow}>
        Members
      </Button>
    );
  }

  return (
    <div className="text-sm">
      {people.map((e) => (
        <button key={e.user_id} type="button" className="block" onClick={() => handleClick(e.user_id, e.added)}>
          {e.user.display_name} {e.added ? "✓" : "+"}
        </button>
      ))}
    </div>
  );
}

export default ProjectMembers;
