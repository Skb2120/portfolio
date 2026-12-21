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
      const { sendContactNotification, isEmailConfigured } = await import('../services/emailService.js');
      const recipient = process.env.CONTACT_NOTIFICATION_EMAIL || process.env.ADMIN_EMAILS?.split(',')[0]?.trim();
      const emailResult = isEmailConfigured() ? await sendContactNotification(recipient, name, { name, email, phone, service, project_idea, message }) : null;
      const emailSent = Boolean(emailResult?.success);
      const notificationMessage = emailSent
        ? 'Message saved and email notification delivered.'
        : !isEmailConfigured()
          ? 'Message saved successfully and is available in Admin → Messages. Email is not configured; set SMTP_HOST, SMTP_USER, SMTP_PASS, and CONTACT_NOTIFICATION_EMAIL in backend/.env.'
          : 'Message saved successfully and is available in Admin → Messages, but the email could not be delivered. Check the SMTP settings and notification address.';
      return res.status(201).json({
        success: true, mode: 'demo', data, emailSent,
        message: notificationMessage
      });
    }

    const { data, error } = await supabase
      .from('messages')
      .insert([{ name, email, phone, service, project_idea, message, status: 'New' }])
      .select()
      .single();

    if (error) throw error;

    // Send email notifications
    const { sendContactNotification, sendAcknowledgmentEmail } = await import('../services/emailService.js');
    const { data: settings } = await supabase.from('admin_settings').select('*').maybeSingle();
    const adminEmail = process.env.CONTACT_NOTIFICATION_EMAIL || settings?.email || process.env.SMTP_TO || process.env.SMTP_USER;

    const emailResult = await sendContactNotification(adminEmail, name, { name, email, phone, service, project_idea, message });
    await sendAcknowledgmentEmail(email, name);

    res.status(201).json({ success: true, data, emailSent: Boolean(emailResult.success), message: emailResult.success ? 'Message submitted and email notification delivered.' : 'Message saved, but email notification could not be delivered.' });
  } catch (error) {
    console.error('submitMessage error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}
