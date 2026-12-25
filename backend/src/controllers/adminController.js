import supabase, { isSupabaseConfigured } from '../config/database.js';
import { uploadImage, deleteImage } from '../config/storage.js';
import { validateSkill, validateProject, validateService } from '../utils/validation.js';
import {
  createLocalRecord, deleteLocalRecord, getLocalDashboard, getLocalRecord, getLocalSettings,
  listLocalRecords, updateLocalRecord, updateLocalSettings
} from '../data/localAdminStore.js';

export async function getDashboard(req, res) {
  if (!isSupabaseConfigured) {
    return res.json({
      success: true,
      mode: 'demo',
      data: await getLocalDashboard()
    });
  }
  try {
    const [skills, projects, services, messages, unreadMessages, recentMessages, recentProjects] = await Promise.all([
      supabase.from('skills').select('id', { count: 'exact', head: true }),
      supabase.from('projects').select('id', { count: 'exact', head: true }),
      supabase.from('services').select('id', { count: 'exact', head: true }),
      supabase.from('messages').select('id', { count: 'exact', head: true }),
      supabase.from('messages').select('id', { count: 'exact', head: true }).eq('status', 'New'),
      supabase.from('messages').select('*').order('created_at', { ascending: false }).limit(5),
      supabase.from('projects').select('*').order('created_at', { ascending: false }).limit(5)
    ]);

    const failedQuery = [skills, projects, services, messages, unreadMessages, recentMessages, recentProjects].find(result => result.error);
    if (failedQuery?.error) throw failedQuery.error;

    res.json({
      success: true,
      data: {
        totalSkills: skills.count || 0,
        totalProjects: projects.count || 0,
        totalServices: services.count || 0,
        totalMessages: messages.count || 0,
        unreadMessages: unreadMessages.count || 0,
        recentMessages: recentMessages.data || [],
        recentProjects: recentProjects.data || []
      }
    });
  } catch (error) {
    console.error('getDashboard error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getAdminSkills(req, res) {
  if (!isSupabaseConfigured) {
    const result = await listLocalRecords('skills', req.query, ['name', 'description']);
    return res.json({ success: true, mode: 'demo', data: result.data, meta: result.meta });
  }
  try {
    const { data, error } = await supabase.from('skills').select('*').order('display_order', { ascending: true });
    if (error) throw error;
    res.json({ success: true, data: data || [] });
  } catch (error) {
    console.error('getAdminSkills error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getAdminProjects(req, res) {
  if (!isSupabaseConfigured) {
    const result = await listLocalRecords('projects', req.query, ['title', 'description', 'domain']);
    return res.json({ success: true, mode: 'demo', data: result.data, meta: result.meta });
  }
  try {
    const { data, error } = await supabase.from('projects').select('*').order('display_order', { ascending: true });
    if (error) throw error;
    res.json({ success: true, data: data || [] });
  } catch (error) {
    console.error('getAdminProjects error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getAdminServices(req, res) {
  if (!isSupabaseConfigured) {
    const result = await listLocalRecords('services', req.query, ['title', 'description', 'domain']);
    return res.json({ success: true, mode: 'demo', data: result.data, meta: result.meta });
  }
  try {
    const { data, error } = await supabase.from('services').select('*').order('display_order', { ascending: true });
    if (error) throw error;
    res.json({ success: true, data: data || [] });
  } catch (error) {
    console.error('getAdminServices error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}

// Skills CRUD
export async function createSkill(req, res) {
  try {
    const errors = validateSkill(req.body);
    if (errors.length > 0) return res.status(400).json({ success: false, message: errors.join(', ') });
    if (!isSupabaseConfigured) {
      const data = await createLocalRecord('skills', req.body);
      return res.status(201).json({ success: true, mode: 'demo', data });
    }
    const { data, error } = await supabase.from('skills').insert([req.body]).select().single();
    if (error) throw error;
    res.status(201).json({ success: true, data });
  } catch (error) { console.error('createSkill error:', error); res.status(500).json({ success: false, message: error.message }); }
}

export async function updateSkill(req, res) {
  try {
    const errors = validateSkill(req.body);
    if (errors.length > 0) return res.status(400).json({ success: false, message: errors.join(', ') });
    if (!isSupabaseConfigured) {
      const data = await updateLocalRecord('skills', req.params.id, req.body);
      if (!data) return res.status(404).json({ success: false, message: 'Skill not found' });
      return res.json({ success: true, mode: 'demo', data });
    }
    const { data, error } = await supabase.from('skills').update({ ...req.body, updated_at: new Date().toISOString() }).eq('id', req.params.id).select().single();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: 'Skill not found' });
    res.json({ success: true, data });
  } catch (error) { console.error('updateSkill error:', error); res.status(500).json({ success: false, message: error.message }); }
}

export async function deleteSkill(req, res) {
  try {
    if (!isSupabaseConfigured) {
      const deleted = await deleteLocalRecord('skills', req.params.id);
      if (!deleted) return res.status(404).json({ success: false, message: 'Skill not found' });
      return res.json({ success: true, mode: 'demo', message: 'Skill deleted successfully' });
    }
    const { error } = await supabase.from('skills').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ success: true, message: 'Skill deleted successfully' });
  } catch (error) { console.error('deleteSkill error:', error); res.status(500).json({ success: false, message: error.message }); }
}

// Projects CRUD
export async function createProject(req, res) {
  try {
    const errors = validateProject(req.body);
    if (errors.length > 0) return res.status(400).json({ success: false, message: errors.join(', ') });
    if (!isSupabaseConfigured) {
      const data = await createLocalRecord('projects', req.body);
      return res.status(201).json({ success: true, mode: 'demo', data });
    }
    const { data, error } = await supabase.from('projects').insert([req.body]).select().single();
    if (error) throw error;
    res.status(201).json({ success: true, data });
  } catch (error) { console.error('createProject error:', error); res.status(500).json({ success: false, message: error.message }); }
}

export async function updateProject(req, res) {
  try {
    const errors = validateProject(req.body);
    if (errors.length > 0) return res.status(400).json({ success: false, message: errors.join(', ') });
    if (!isSupabaseConfigured) {
      const data = await updateLocalRecord('projects', req.params.id, req.body);
      if (!data) return res.status(404).json({ success: false, message: 'Project not found' });
      return res.json({ success: true, mode: 'demo', data });
    }
    const { data, error } = await supabase.from('projects').update({ ...req.body, updated_at: new Date().toISOString() }).eq('id', req.params.id).select().single();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, data });
  } catch (error) { console.error('updateProject error:', error); res.status(500).json({ success: false, message: error.message }); }
}

export async function deleteProject(req, res) {
  try {
    if (!isSupabaseConfigured) {
      const deleted = await deleteLocalRecord('projects', req.params.id);
      if (!deleted) return res.status(404).json({ success: false, message: 'Project not found' });
      return res.json({ success: true, mode: 'demo', message: 'Project deleted successfully' });
    }
    const { data: project } = await supabase.from('projects').select('image_path').eq('id', req.params.id).single();
    if (project?.image_path) await deleteImage(project.image_path);
    const { error } = await supabase.from('projects').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ success: true, message: 'Project deleted successfully' });
  } catch (error) { console.error('deleteProject error:', error); res.status(500).json({ success: false, message: error.message }); }
}

export async function uploadProjectImage(req, res) {
  try {
    if (!req.files || !req.files.image) return res.status(400).json({ success: false, message: 'No image file provided' });
    const file = req.files.image;
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `projects/${fileName}`;
    const result = await uploadImage(file.data, filePath, file.mimetype);
    if (!result.success) throw new Error(result.message);
    res.json({ success: true, data: { url: result.url, path: result.path } });
  } catch (error) { console.error('uploadProjectImage error:', error); res.status(500).json({ success: false, message: error.message }); }
}
// Services CRUD
export async function createService(req, res) {
  try {
    const errors = validateService(req.body);
    if (errors.length > 0) return res.status(400).json({ success: false, message: errors.join(', ') });
    if (!isSupabaseConfigured) {
      const data = await createLocalRecord('services', req.body);
      return res.status(201).json({ success: true, mode: 'demo', data });
    }
    const { data, error } = await supabase.from('services').insert([req.body]).select().single();
    if (error) throw error;
    res.status(201).json({ success: true, data });
  } catch (error) { console.error('createService error:', error); res.status(500).json({ success: false, message: error.message }); }
}

export async function updateService(req, res) {
  try {
    const errors = validateService(req.body);
    if (errors.length > 0) return res.status(400).json({ success: false, message: errors.join(', ') });
    if (!isSupabaseConfigured) {
      const data = await updateLocalRecord('services', req.params.id, req.body);
      if (!data) return res.status(404).json({ success: false, message: 'Service not found' });
      return res.json({ success: true, mode: 'demo', data });
    }
    const { data, error } = await supabase.from('services').update({ ...req.body, updated_at: new Date().toISOString() }).eq('id', req.params.id).select().single();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: 'Service not found' });
    res.json({ success: true, data });
  } catch (error) { console.error('updateService error:', error); res.status(500).json({ success: false, message: error.message }); }
}

export async function deleteService(req, res) {
  try {
    if (!isSupabaseConfigured) {
      const deleted = await deleteLocalRecord('services', req.params.id);
      if (!deleted) return res.status(404).json({ success: false, message: 'Service not found' });
      return res.json({ success: true, mode: 'demo', message: 'Service deleted successfully' });
    }
    const { error } = await supabase.from('services').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ success: true, message: 'Service deleted successfully' });
  } catch (error) { console.error('deleteService error:', error); res.status(500).json({ success: false, message: error.message }); }
}

// Messages CRUD
export async function getMessages(req, res) {
  if (!isSupabaseConfigured) {
    const result = await listLocalRecords('messages', req.query, ['name', 'email', 'message', 'service']);
    return res.json({
      success: true,
      mode: 'demo',
      data: result.data,
      pagination: result.pagination
    });
  }
  try {
    const { page = 1, limit = 20, status, search } = req.query;
    const offset = (page - 1) * limit;

    let query = supabase.from('messages').select('*', { count: 'exact' });

    if (status) query = query.eq('status', status);
    if (search) {
      query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%,message.ilike.%${search}%`);
    }

    const { data, error, count } = await query
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    res.json({
      success: true,
      data: data || [],
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: count || 0,
        totalPages: Math.ceil((count || 0) / limit)
      }
    });
  } catch (error) {
    console.error('getMessages error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getMessage(req, res) {
  if (!isSupabaseConfigured) {
    const data = await getLocalRecord('messages', req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Message not found' });
    return res.json({ success: true, mode: 'demo', data });
  }
  try {
    const { data, error } = await supabase.from('messages').select('*').eq('id', req.params.id).single();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, data });
  } catch (error) {
    console.error('getMessage error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateMessage(req, res) {
  if (!isSupabaseConfigured) {
    const data = await updateLocalRecord('messages', req.params.id, req.body);
    if (!data) return res.status(404).json({ success: false, message: 'Message not found' });
    return res.json({ success: true, mode: 'demo', data });
  }
  try {
    const { data, error } = await supabase
      .from('messages')
      .update(req.body)
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: 'Message not found' });

    res.json({ success: true, data });
  } catch (error) {
    console.error('updateMessage error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function deleteMessage(req, res) {
  try {
    if (!isSupabaseConfigured) {
      const deleted = await deleteLocalRecord('messages', req.params.id);
      if (!deleted) return res.status(404).json({ success: false, message: 'Message not found' });
      return res.json({ success: true, mode: 'demo', message: 'Message deleted successfully' });
    }
    const { error } = await supabase.from('messages').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ success: true, message: 'Message deleted successfully' });
  } catch (error) {
    console.error('deleteMessage error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}

// Settings
export async function getSettings(req, res) {
  if (!isSupabaseConfigured) {
    return res.json({ success: true, mode: 'demo', data: await getLocalSettings() });
  }
  try {
    const { data, error } = await supabase.from('admin_settings').select('*').single();
    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    console.error('getSettings error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateSettings(req, res) {
  if (!isSupabaseConfigured) {
    return res.json({ success: true, mode: 'demo', data: await updateLocalSettings(req.body) });
  }
  try {
    const { data: existing } = await supabase.from('admin_settings').select('id').single();
    const id = req.body.id || existing?.id;
    
    const { data, error } = await supabase
      .from('admin_settings')
      .upsert({ ...req.body, id, updated_at: new Date().toISOString() })
      .select()
      .single();

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    console.error('updateSettings error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}
