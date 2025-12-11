import { supabase } from "../SupabaseClient";

export async function fetchTaskStats(userId) {
  const today = new Date().toISOString().slice(0, 10);

  const { data: dueToday, error: e1 } = await supabase
    .from("tasks")
    .select("id")
    .eq("user_id", userId)
    .eq("completed", false)
    .eq("due_date", today);

  const { data: overdue, error: e2 } = await supabase
    .from("tasks")
    .select("id")
    .eq("user_id", userId)
    .eq("completed", false)
    .lt("due_date", today);

  const { data: upcoming, error: e3 } = await supabase
    .from("tasks")
    .select("id")
    .eq("user_id", userId)
    .eq("completed", false)
    .gt("due_date", today);

  if (e1 || e2 || e3) throw e1 || e2 || e3;

  return {
    dueToday: dueToday.length,
    overdue: overdue.length,
    upcoming: upcoming.length,
  };
}

export async function fetchFocusTask(userId) {
  const today = new Date().toISOString().slice(0, 10);

  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("user_id", userId)
    .eq("completed", false)
    .gt("due_date", today)
    .order("priority", { ascending: false })
    .order("due_date", { ascending: true })
    .limit(1);

  if (error) throw error;
  return data?.[0] ?? null;
}

export async function fetchTasks(userId) {
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("user_id", userId)
    .order("due_date", { ascending: true });

  if (error) throw error;
  return data;
}

export async function createTask(payload) {
  const { data, error } = await supabase.from("tasks").insert(payload).select("*").single();
  if (error) throw error;
  return data;
}

export async function updateTask(id, patch) {
  const { data, error } = await supabase
    .from("tasks")
    .update(patch)
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw error;
  return data;
}

export async function deleteTask(id) {
  const { error } = await supabase.from("tasks").delete().eq("id", id);
  if (error) throw error;
}
