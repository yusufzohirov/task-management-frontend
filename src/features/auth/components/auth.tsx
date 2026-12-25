"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { refresh } from "@/features/auth/actions";
import { getToken } from "@/lib/api";

function Auth() {
  const router = useRouter();

  useEffect(() => {
    if (!getToken("access_token")) {
      router.replace("/login");
    } else {
      refresh();
    }
  }, [router]);

  return null;
}

export default Auth;
