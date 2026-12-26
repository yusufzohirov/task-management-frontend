"use client";

import { useParams } from "next/navigation";
import { create } from "zustand";
import { Button } from "@/components/ui/button";
import { getNotifications, readAllNotifications, readNotification } from "@/features/notifications/actions";

const useNotificationStore = create(() => ({
  items: [{ id: "", type: "", is_read: true, actor: { display_name: "" } }],
}));

function NotificationList() {
  const { workspaceSlug } = useParams();
  const items = useNotificationStore((store) => store.items);

  async function loadNotifications() {
    try {
      useNotificationStore.setState({ items: await getNotifications(workspaceSlug) });
    } catch {
    }
  }

  async function handleRead(id) {
    try {
      await readNotification(workspaceSlug, id);
      await loadNotifications();
    } catch {
    }
  }

  async function handleReadAll() {
    try {
      await readAllNotifications(workspaceSlug);
      await loadNotifications();
    } catch {
    }
  }

  return (
    <div className="grid gap-2">
      <div className="flex gap-2">
        <Button variant="outline" onClick={loadNotifications}>
          Show notifications
        </Button>
        <Button variant="ghost" onClick={handleReadAll}>
          Read all
        </Button>
      </div>

      {items.map((e) => {
        if (!e.id) {
          return null;
        }

        return (
          <div key={e.id} className="flex items-center gap-2 text-sm">
            <p>
              {e.actor.display_name}: {e.type}
            </p>
            {!e.is_read && (
              <Button size="sm" variant="secondary" onClick={() => handleRead(e.id)}>
                Read
              </Button>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default NotificationList;
