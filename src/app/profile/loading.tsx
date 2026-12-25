import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="mx-auto grid w-full max-w-2xl gap-6 p-6" aria-busy="true">
      <Skeleton className="h-8 w-32" />
      <Skeleton className="h-80 rounded-xl" />
      <Skeleton className="h-72 rounded-xl" />
    </main>
  );
}
