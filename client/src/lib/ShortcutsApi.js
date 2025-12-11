import { supabase } from "../SupabaseClient";

export async function fetchShortcuts(userId) {
  const { data, error } = await supabase
    .from("shortcuts")
    .select("*")
    .eq("user_id", userId)
    .order("position", { ascending: true });

  if (error) throw error;
  return data;
}

export async function createShortcut(payload) {
  const { data, error } = await supabase
    .from("shortcuts")
    .insert(payload)
    .select("*")
    .single();
  if (error) throw error;
  return data;
}

export async function deleteShortcut(id) {
  const { error } = await supabase.from("shortcuts").delete().eq("id", id);
  if (error) throw error;
}
