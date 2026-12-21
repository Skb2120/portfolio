import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  demoAdminProjects, demoAdminServices, demoAdminSkills, paginateDemoItems
} from './adminDemoData.js';

const storePath = resolve(dirname(fileURLToPath(import.meta.url)), '../../data/local-admin-data.json');
let storeState;
let storeLoad;
let writeQueue = Promise.resolve();

const clone = value => structuredClone(value);

function createSeedStore() {
  return {
    skills: clone(demoAdminSkills),
    projects: clone(demoAdminProjects),
    services: clone(demoAdminServices),
    messages: [],
    settings: {
      id: 'local-settings',
      name: 'SKB',
      title: 'Embedded Systems & IoT Engineer',
      bio: 'Engineering intelligent hardware and connected systems.',
      email: '',
      phone: '',
      location: '',
      github_url: '',
      linkedin_url: '',
      instagram_url: '',
      twitter_url: '',
      availability_status: 'Available for freelance work'
    }
  };
}

async function loadStore() {
  if (storeState) return storeState;
  if (!storeLoad) {
    storeLoad = (async () => {
      try {
        const content = await readFile(storePath, 'utf8');
        const parsed = JSON.parse(content);
        const seed = createSeedStore();
        storeState = Object.fromEntries(Object.keys(seed).map(key => [
          key,
          key === 'settings' ? { ...seed.settings, ...(parsed[key] || {}) } : Array.isArray(parsed[key]) ? parsed[key] : seed[key]
        ]));
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        storeState = createSeedStore();
        await saveStore(storeState);
      }
      return storeState;
    })();
  }
  return storeLoad;
}

async function saveStore(state) {
  await mkdir(dirname(storePath), { recursive: true });
  await writeFile(storePath, JSON.stringify(state, null, 2), 'utf8');
}

export async function listLocalRecords(collection, query = {}, searchFields = []) {
  await writeQueue;
  const store = await loadStore();
  let records = store[collection] || [];
  if (query.status) records = records.filter(record => record.status === query.status);
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(500, Math.max(1, Number.parseInt(query.limit, 10) || 20));
  const filtered = paginateDemoItems(records, query, searchFields);
  const total = filtered.meta.total;
  return {
    data: filtered.data,
    pagination: { page, limit, total, totalPages: filtered.meta.total_pages },
    meta: filtered.meta
  };
}

export async function getLocalRecord(collection, id) {
  await writeQueue;
  const store = await loadStore();
  const record = (store[collection] || []).find(item => item.id === id);
  return record ? clone(record) : null;
}

export async function createLocalRecord(collection, values) {
  return mutateStore(store => {
    const record = {
      ...values,
      id: values.id || randomUUID(),
      created_at: values.created_at || new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    store[collection].unshift(record);
    return record;
  });
}

export async function updateLocalRecord(collection, id, values) {
  return mutateStore(store => {
    const index = store[collection].findIndex(item => item.id === id);
    if (index < 0) return null;
    store[collection][index] = { ...store[collection][index], ...values, id, updated_at: new Date().toISOString() };
    return store[collection][index];
  });
}

export async function deleteLocalRecord(collection, id) {
  return mutateStore(store => {
    const index = store[collection].findIndex(item => item.id === id);
    if (index < 0) return false;
    store[collection].splice(index, 1);
    return true;
  });
}

export async function getLocalDashboard() {
  await writeQueue;
  const store = await loadStore();
  return {
    totalSkills: store.skills.length,
    totalProjects: store.projects.length,
    totalServices: store.services.length,
    totalMessages: store.messages.length,
    unreadMessages: store.messages.filter(message => message.status === 'New').length,
    recentMessages: [...store.messages].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 5),
    recentProjects: [...store.projects].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 5)
  };
}

export async function getLocalSettings() {
  await writeQueue;
  const store = await loadStore();
  return clone(store.settings);
}

export async function updateLocalSettings(values) {
  return mutateStore(store => {
    store.settings = { ...store.settings, ...values, updated_at: new Date().toISOString() };
    return store.settings;
  });
}

async function mutateStore(operation) {
  const next = writeQueue.then(async () => {
    const store = await loadStore();
    const result = operation(store);
    await saveStore(store);
    return result === null || result === false ? result : clone(result);
  });
  writeQueue = next.catch(() => {});
  return next;
}
