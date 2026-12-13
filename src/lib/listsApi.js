import { supabase } from './supabaseClient.js'

export async function fetchLists() {
  const { data, error } = await supabase
    .from('lists')
    .select('id, title, is_shared, share_id')
    .order('created_at', { ascending: true })
  if (error) throw error
  return (data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    isShared: row.is_shared,
    shareId: row.share_id,
  }))
}

export async function createList(title, ownerId) {
  const { data, error } = await supabase
    .from('lists')
    .insert({ title, owner_id: ownerId })
    .select('id, title, is_shared, share_id')
    .single()
  if (error) throw error
  return { id: data.id, title: data.title, isShared: data.is_shared, shareId: data.share_id }
}

export async function renameList(id, title) {
  const { error } = await supabase.from('lists').update({ title }).eq('id', id)
  if (error) throw error
}

export async function deleteList(id) {
  const { error } = await supabase.from('lists').delete().eq('id', id)
  if (error) throw error
}

export async function setListShared(id, isShared) {
  const { error } = await supabase.from('lists').update({ is_shared: isShared }).eq('id', id)
  if (error) throw error
}

export async function fetchSharedList(shareId) {
  const { data, error } = await supabase.rpc('get_shared_list', { p_share_id: shareId })
  if (error) throw error
  return data
}
