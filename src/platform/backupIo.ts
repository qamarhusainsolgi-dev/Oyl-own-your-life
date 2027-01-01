import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { isNativePlatform } from './nativeBridge';

export type ExportBackupResult = 'shared' | 'downloaded';

/**
 * Cross-platform JSON backup export.
 * On web, triggers a standard blob download.
 * On native Android/iOS, writes to cache storage and opens the OS share sheet
 * because programmatic <a download> blob URLs fail silently in Android WebView.
 */
export async function exportJsonBackup(
  jsonText: string,
  filename: string
): Promise<ExportBackupResult> {
  if (isNativePlatform()) {
    const result = await Filesystem.writeFile({
      path: filename,
      data: jsonText,
      directory: Directory.Cache,
      encoding: Encoding.UTF8,
    });
    await Share.share({
      title: 'OYL JSON Backup',
      text: 'Exported OYL — Own Your Life local backup file.',
      url: result.uri,
      dialogTitle: 'Save or share OYL backup',
    });
    return 'shared';
  }

  const blob = new Blob([jsonText], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  return 'downloaded';
}
