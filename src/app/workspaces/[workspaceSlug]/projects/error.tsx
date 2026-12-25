"use client";

import { Button } from "@/components/ui/button";

export default function Error({ retry }) {
  return (
    <main className="mx-auto grid w-full max-w-6xl justify-items-start gap-4 p-6">
      <h2 className="text-xl font-semibold">Couldn’t load projects</h2>
      <Button variant="outline" onClick={() => retry()}>
        Try again
      </Button>
    </main>
  );
}
