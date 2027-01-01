export interface AvatarPreset {
  id: string;
  label: string;
  bgClass: string;
  textClass: string;
  accentColor: string;
  glyph: 'apex' | 'flame' | 'crown' | 'compass' | 'shield' | 'star';
}

export const AVATAR_PRESETS: AvatarPreset[] = [
  {
    id: 'obsidian',
    label: 'Obsidian',
    bgClass: 'bg-[#111111]',
    textClass: 'text-white',
    accentColor: '#E5484D',
    glyph: 'apex',
  },
  {
    id: 'crimson',
    label: 'Crimson',
    bgClass: 'bg-gradient-to-br from-[#E5484D] to-[#991B1B]',
    textClass: 'text-white',
    accentColor: '#FECACA',
    glyph: 'flame',
  },
  {
    id: 'indigo',
    label: 'Indigo',
    bgClass: 'bg-gradient-to-br from-[#4F46E5] to-[#1E1B4B]',
    textClass: 'text-white',
    accentColor: '#C7D2FE',
    glyph: 'star',
  },
  {
    id: 'emerald',
    label: 'Emerald',
    bgClass: 'bg-gradient-to-br from-[#059669] to-[#064E3B]',
    textClass: 'text-white',
    accentColor: '#A7F3D0',
    glyph: 'compass',
  },
  {
    id: 'amber',
    label: 'Gold',
    bgClass: 'bg-gradient-to-br from-[#D97706] to-[#78350F]',
    textClass: 'text-white',
    accentColor: '#FDE68A',
    glyph: 'crown',
  },
  {
    id: 'slate',
    label: 'Slate',
    bgClass: 'bg-gradient-to-br from-[#475569] to-[#0F172A]',
    textClass: 'text-white',
    accentColor: '#CBD5E1',
    glyph: 'shield',
  },
];

export const MAX_AVATAR_DATA_URL_LENGTH = 300_000;
const SAFE_AVATAR_DATA_URL_RE = /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;

export function isValidAvatarDataUrl(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.length <= MAX_AVATAR_DATA_URL_LENGTH &&
    SAFE_AVATAR_DATA_URL_RE.test(value)
  );
}

export function getAvatarPreset(presetId?: string): AvatarPreset | undefined {
  if (!presetId) return undefined;
  return AVATAR_PRESETS.find((p) => p.id === presetId);
}

/**
 * Center-crops and compresses a user-selected image file into a compact
 * 256x256 JPEG data URL suitable for local-first IndexedDB and JSON backups.
 */
export async function resizeImageToAvatarDataUrl(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose an image file (JPG, PNG, or WebP).');
  }
  if (file.size > 12 * 1024 * 1024) {
    throw new Error('Image must be smaller than 12 MB.');
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read the selected image.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to load image file.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const element = new Image();
    element.onload = () => resolve(element);
    element.onerror = () => reject(new Error('Unsupported or corrupted image file.'));
    element.src = dataUrl;
  });

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Image processing is unavailable in this browser.');
  }

  const side = Math.min(img.width, img.height);
  const sx = Math.max(0, (img.width - side) / 2);
  const sy = Math.max(0, (img.height - side) / 2);
  ctx.fillStyle = '#0D0D10';
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);

  let compressed = canvas.toDataURL('image/jpeg', 0.82);
  if (compressed.length > MAX_AVATAR_DATA_URL_LENGTH) {
    compressed = canvas.toDataURL('image/jpeg', 0.65);
  }
  if (!isValidAvatarDataUrl(compressed)) {
    throw new Error('Compressed image exceeded safe local storage size.');
  }
  return compressed;
}
