import { openDB } from 'idb';
import { MemoryAssessmentResult, SrsEntry } from '@/types';

const DB_NAME = 'memorycoach-offline';
const VERSION = 1;

export const getDb = async () => {
  return openDB(DB_NAME, VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('assessments')) {
        db.createObjectStore('assessments', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('srs')) {
        db.createObjectStore('srs', { keyPath: 'id' });
      }
    }
  });
};

export const cacheAssessment = async (result: MemoryAssessmentResult) => {
  const db = await getDb();
  await db.put('assessments', result);
};

export const listCachedAssessments = async () => {
  const db = await getDb();
  return db.getAll('assessments');
};

export const cacheSrsEntries = async (entries: SrsEntry[]) => {
  const db = await getDb();
  const tx = db.transaction('srs', 'readwrite');
  for (const entry of entries) {
    await tx.store.put(entry);
  }
  await tx.done;
};

export const listCachedSrsEntries = async () => {
  const db = await getDb();
  return db.getAll('srs');
};
