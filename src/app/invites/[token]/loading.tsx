import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="flex flex-1 items-center justify-center p-6" aria-busy="true">
      <Skeleton className="h-80 w-full max-w-md rounded-xl" />
    </main>
  );
}
