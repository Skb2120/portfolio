import { supabase } from './database.js';

const BUCKET_NAME = 'project-images';

export async function uploadImage(file, filePath) {
  try {
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file, {
        contentType: file.mimetype || 'image/jpeg',
        upsert: true
      });

    if (error) throw error;

    const { data: urlData } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(data.path);

    return { success: true, url: urlData.publicUrl, path: data.path };
  } catch (error) {
    console.error('Upload error:', error);
    return { success: false, message: error.message };
  }
}

export async function deleteImage(path) {
  try {
    if (!path) return { success: true };
    const { error } = await supabase.storage.from(BUCKET_NAME).remove([path]);
    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Delete error:', error);
    return { success: false, message: error.message };
  }
}

export function getPublicUrl(path) {
  if (!path) return null;
  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(path);
  return data.publicUrl;
}

export default { uploadImage, deleteImage, getPublicUrl };