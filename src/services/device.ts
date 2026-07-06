const DEVICE_ID_KEY = 'clinaudix_device_id';

function createDeviceId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return `clinaudix-${crypto.randomUUID()}`;
  }

  return `clinaudix-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

export function createAuditId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return `audit-${crypto.randomUUID()}`;
  }

  return `audit-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

export function getDeviceId(): string {
  const existing = localStorage.getItem(DEVICE_ID_KEY);
  if (existing) return existing;

  const next = createDeviceId();
  localStorage.setItem(DEVICE_ID_KEY, next);
  return next;
}
