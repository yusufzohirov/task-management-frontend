import { create } from "zustand";
import { getIssues, getStates } from "@/features/issues/actions";

export const useIssueStore = create(() => ({
  issues: [{ id: "", title: "", state_id: "", priority: "", description: "", start_date: "", due_date: "", parent_id: "" }],
  states: [{ id: "", name: "" }],
}));

export async function loadIssues(url, search) {
  const states = await getStates(url);
  const issues = await getIssues(url, search);

  useIssueStore.setState({ states: states, issues: issues });
}
