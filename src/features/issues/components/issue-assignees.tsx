"use client";

import { useParams } from "next/navigation";
import { create } from "zustand";
import { addAssignee, getAssigneeIssues, removeAssignee } from "@/features/issues/actions";
import { getMembers } from "@/features/workspaces/actions";

const useAssigneeStore = create(() => ({
  members: [{ user_id: "", user: { display_name: "" }, issues: [""] }],
}));

export async function loadAssignees(slug, url) {
  const members = await getMembers(slug);

  for (const member of members) {
    const found = await getAssigneeIssues(url, member.user_id);
    member.issues = found.map((e) => e.id);
  }

  useAssigneeStore.setState({ members: members });
}

function IssueAssignees({ id }) {
  const { workspaceSlug, projectId } = useParams();
  const url = `/workspaces/${workspaceSlug}/projects/${projectId}`;
  const members = useAssigneeStore((store) => store.members);

  async function handleChange(userId, checked) {
    try {
      if (checked) await addAssignee(url, id, { user_id: userId });
      else await removeAssignee(url, id, userId);

      await loadAssignees(workspaceSlug, url);
    } catch {
    }
  }

  return (
    <div className="w-full">
      {members.map((e) => {
        if (!e.user_id) return null;

        return (
          <label key={e.user_id} className="flex gap-2 text-sm">
            <input
              type="checkbox"
              checked={e.issues.includes(id)}
              onChange={(event) => handleChange(e.user_id, event.target.checked)}
            />
            {e.user.display_name}
          </label>
        );
      })}
    </div>
  );
}

export default IssueAssignees;
