"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getMe } from "@/features/auth/actions";
import ProfileForm from "@/features/auth/components/profile-form";

function Profile() {
  const [user, setUser] = useState(null);

  async function loadUser() {
    try {
      setUser(await getMe());
    } catch {
      alert("Could not load profile");
    }
  }

  if (!user) {
    return <Button onClick={loadUser}>Show profile</Button>;
  }

  return <ProfileForm user={user} />;
}

export default Profile;
