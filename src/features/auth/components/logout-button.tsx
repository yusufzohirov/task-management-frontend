"use client";

import { useRouter } from "next/navigation";
import { LogOutIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logout } from "@/features/auth/actions";

function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await logout();
    router.push("/login");
  }

  return (
    <Button variant="outline" type="button" onClick={handleLogout}>
      <LogOutIcon />
      Sign out
    </Button>
  );
}

export default LogoutButton;
