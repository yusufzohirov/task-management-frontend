"use client";

import { useParams } from "next/navigation";
import { create } from "zustand";
import { Button } from "@/components/ui/button";
import { getActivity } from "@/features/activity/actions";

const useActivityStore = create(() => ({
  openId: "",
  items: [{ id: "", action: "", field: "", new_value: "", actor: { display_name: "" } }],
}));

function ActivityList({ id }) {
  const { workspaceSlug, projectId } = useParams();
  const url = `/workspaces/${workspaceSlug}/projects/${projectId}`;
  const openId = useActivityStore((store) => store.openId);
  const items = useActivityStore((store) => store.items);

  async function loadActivity() {
    try {
      useActivityStore.setState({ openId: id, items: await getActivity(url, id) });
    } catch {
    }
  }

  return (
    <div className="w-full text-sm">
      <Button size="sm" variant="ghost" onClick={loadActivity}>
        Show history
      </Button>

      {openId === id &&
        items.map((e) => (
          <p key={e.id} className="break-all">
            {e.actor.display_name}: {e.action} {e.field} {e.new_value}
          </p>
        ))}
    </div>
  );
}

export default ActivityList;
