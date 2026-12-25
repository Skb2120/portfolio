import supabase, { isSupabaseConfigured } from '../config/database.js';
import { createLocalRecord, listLocalRecords } from '../data/localAdminStore.js';

export async function getSkills(req, res) {
  if (!isSupabaseConfigured) {
    const result = await listLocalRecords('skills', req.query, ['name', 'description']);
    return res.json({ success: true, mode: 'demo', data: result.data, meta: result.meta });
  }
  try {
    const { data, error } = await supabase
      .from('skills')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) throw error;

    res.json({ success: true, data: data || [] });
  } catch (error) {
    console.error('getSkills error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getProjects(req, res) {
  if (!isSupabaseConfigured) {
    const result = await listLocalRecords('projects', req.query, ['title', 'description', 'domain']);
    return res.json({ success: true, mode: 'demo', data: result.data, meta: result.meta });
  }
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) throw error;

    res.json({ success: true, data: data || [] });
  } catch (error) {
    console.error('getProjects error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getServices(req, res) {
  if (!isSupabaseConfigured) {
    const result = await listLocalRecords('services', req.query, ['title', 'description', 'domain']);
    return res.json({ success: true, mode: 'demo', data: result.data, meta: result.meta });
  }
  try {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) throw error;

    res.json({ success: true, data: data || [] });
  } catch (error) {
    console.error('getServices error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function submitMessage(req, res) {
  try {
    const { name, email, phone, service, project_idea, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email address' });
    }

    if (!isSupabaseConfigured) {
      const data = await createLocalRecord('messages', { name, email, phone, service, project_idea, message, status: 'New' });
      return res.status(201).json({
        success: true,
        mode: 'demo',
        data,
        message: 'Message saved successfully.'
      });
    }

    const { data, error } = await supabase
      .from('messages')
      .insert([{ name, email, phone, service, project_idea, message, status: 'New' }])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({
      success: true,
      data,
      message: 'Message saved successfully.'
    });
  } catch (error) {
    console.error('submitMessage error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}
