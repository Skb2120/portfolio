export function validateSkill(data) {
  const errors = [];
  if (!data.name || data.name.trim().length === 0) errors.push('Name is required');
  if (!data.category) errors.push('Category is required');
  if (data.level === undefined || data.level === null) errors.push('Level is required');
  if (data.level < 0 || data.level > 100) errors.push('Level must be between 0 and 100');
  return errors;
}

export function validateProject(data) {
  const errors = [];
  if (!data.title || data.title.trim().length === 0) errors.push('Title is required');
  if (!data.short_description) errors.push('Short description is required');
  if (!data.tech_stack || !Array.isArray(data.tech_stack) || data.tech_stack.length === 0) errors.push('Tech stack is required');
  return errors;
}

export function validateService(data) {
  const errors = [];
  if (!data.title || data.title.trim().length === 0) errors.push('Title is required');
  if (!data.description) errors.push('Description is required');
  return errors;
}

export function validateMessage(data) {
  const errors = [];
  if (!data.name || data.name.trim().length === 0) errors.push('Name is required');
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push('Valid email is required');
  if (!data.message || data.message.trim().length === 0) errors.push('Message is required');
  return errors;
}

export default { validateSkill, validateProject, validateService, validateMessage };