import type { TFunction } from 'i18next'

const CODE_KEY_MAP: Record<string, string> = {
  'capability_required:attachment.upload': 'attachment_permission_required',
  'capability_required:attachment.video.upload': 'video_permission_required',
}

export function importErrorText(code: string, t: TFunction): string {
  if (code.startsWith('openkey_permission_required:'))
    return t('direct.errors.permission', { permission: code.split(':')[1] })
  const normalized = CODE_KEY_MAP[code] ?? code
  const key = `direct.errors.${normalized}`
  const message = t(key)
  return message === key
    ? t('direct.errors.operation_failed', { code })
    : message
}
