const supabase = require('../config/supabaseClient');

exports.createUser = async (user) => {
  return await supabase.from('users').insert(user).select();
};

exports.getAllUsers = async () => {
  return await supabase.from('users').select('*').order('created_at', { ascending: false });
};

exports.getUserById = async (id) => {
  return await supabase.from('users').select('*').eq('id', id).single();
};

exports.updateUser = async (id, data) => {
  return await supabase.from('users').update(data).eq('id', id).select();
};

exports.deleteUser = async (id) => {
  return await supabase.from('users').delete().eq('id', id);
};

exports.findByEmail = async (email) => {
  return await supabase.from('users').select('*').eq('email', email).single();
};
