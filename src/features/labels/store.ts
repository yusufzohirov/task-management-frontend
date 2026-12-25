import { create } from "zustand";
import { getLabelIssues, getLabels } from "@/features/labels/actions";

export const useLabelStore = create(() => ({
  labels: [{ id: "", name: "", issues: [""] }],
}));

export async function loadLabels(url) {
  const labels = await getLabels(url);

  for (const label of labels) {
    const found = await getLabelIssues(url, label.id);
    label.issues = found.map((e) => e.id);
  }

  useLabelStore.setState({ labels: labels });
}
