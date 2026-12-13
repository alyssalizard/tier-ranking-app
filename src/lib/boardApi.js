import { supabase } from './supabaseClient.js'

export async function fetchBoard(listId) {
  const { data, error } = await supabase
    .from('lists')
    .select('id, title, is_shared, share_id, tiers(id, name, color, position), items(id, name, tier_id, position)')
    .eq('id', listId)
    .maybeSingle()
  if (error) {
    if (error.code === '22P02') return null
    throw error
  }
  return data ?? null
}

export async function insertItem(row) {
  const { error } = await supabase.from('items').insert(row)
  if (error) throw error
}

export async function updateItemName(id, name) {
  const { error } = await supabase.from('items').update({ name }).eq('id', id)
  if (error) throw error
}

export async function deleteItem(id) {
  const { error } = await supabase.from('items').delete().eq('id', id)
  if (error) throw error
}

export async function upsertItems(rows) {
  if (rows.length === 0) return
  const { error } = await supabase.from('items').upsert(rows, { onConflict: 'id' })
  if (error) throw error
}

export async function updateTier(id, { name, color }) {
  const { error } = await supabase.from('tiers').update({ name, color }).eq('id', id)
  if (error) throw error
}
