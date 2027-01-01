import React, { useRef, useState } from 'react';
import {
  Camera,
  Compass,
  Crown,
  Flame,
  Shield,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { Button, Modal } from './UI';
import {
  AVATAR_PRESETS,
  resizeImageToAvatarDataUrl,
  type AvatarPreset,
} from '../utils/avatar';

export const PresetGlyph: React.FC<{
  glyph: AvatarPreset['glyph'];
  color: string;
  className?: string;
}> = ({ glyph, color, className = 'w-5 h-5' }) => {
  const style = { color };
  switch (glyph) {
    case 'flame':
      return <Flame className={className} style={style} />;
    case 'crown':
      return <Crown className={className} style={style} />;
    case 'compass':
      return <Compass className={className} style={style} />;
    case 'shield':
      return <Shield className={className} style={style} />;
    case 'star':
      return <Star className={className} style={style} />;
    case 'apex':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3L21 20H15.8L12 12.6L8.8 18.7L12.6 15.6L14.2 20H3L12 3Z"
            fill={color}
          />
        </svg>
      );
  }
};

export const AvatarPickerModal: React.FC<{
  open: boolean;
  onClose: () => void;
  displayName: string;
  avatarDataUrl?: string;
  avatarPreset?: string;
  onChange: (next: { avatarDataUrl?: string; avatarPreset?: string }) => void;
}> = ({ open, onClose, displayName, avatarDataUrl, avatarPreset, onChange }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError('');
    setBusy(true);
    try {
      const compressed = await resizeImageToAvatarDataUrl(file);
      onChange({ avatarDataUrl: compressed, avatarPreset: undefined });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update profile image.');
    } finally {
      setBusy(false);
    }
  };

  const initial = (displayName.trim() || 'O').slice(0, 1).toUpperCase();

  return (
    <Modal open={open} onClose={onClose} title="Change profile image">
      <div className="space-y-5">
        <div className="flex flex-col items-center text-center gap-3">
          {avatarDataUrl ? (
            <img
              src={avatarDataUrl}
              alt={`${displayName || 'Profile'} preview`}
              className="h-24 w-24 rounded-full object-cover ring-2 ring-[#E5484D] ring-offset-2 ring-offset-white"
            />
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#111111] text-white text-3xl font-semibold ring-2 ring-[#E5484D] ring-offset-2 ring-offset-white">
              {initial}
            </div>
          )}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button
              type="button"
              size="sm"
              disabled={busy}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-3.5 h-3.5" />
              {busy ? 'Processing...' : 'Upload Photo'}
            </Button>
            {(avatarDataUrl || avatarPreset) && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  onChange({ avatarDataUrl: undefined, avatarPreset: undefined });
                  onClose();
                }}
              >
                <Trash2 className="w-3.5 h-3.5" />
                Remove
              </Button>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/*"
            onChange={(e) => void handleFileChange(e)}
            className="hidden"
          />
          <p className="text-[11px] text-[#6B7280] max-w-xs">
            Photos are cropped to a square and saved privately on this device. Never uploaded anywhere.
          </p>
          {error && (
            <p className="text-xs text-[#C92F3A]" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="space-y-2.5 pt-3 border-t border-[#E5E7EB]">
          <p className="text-xs font-medium text-[#111111]">Or pick an emblem style</p>
          <div className="grid grid-cols-3 gap-2.5">
            {AVATAR_PRESETS.map((preset) => {
              const selected = !avatarDataUrl && avatarPreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    onChange({ avatarDataUrl: undefined, avatarPreset: preset.id });
                    onClose();
                  }}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 min-h-[78px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${
                    selected
                      ? 'border-[#E5484D] bg-[#FCEEEF]'
                      : 'border-[#E5E7EB] bg-white hover:bg-[#FAFAFA]'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${preset.bgClass}`}
                  >
                    <PresetGlyph glyph={preset.glyph} color={preset.accentColor} className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-medium text-[#111111]">{preset.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full"
          onClick={onClose}
        >
          <Camera className="w-3.5 h-3.5" />
          Done
        </Button>
      </div>
    </Modal>
  );
};
