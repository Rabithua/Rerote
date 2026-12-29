import { describe, expect, test } from 'vitest'
import en from '../i18n/locales/en.json'
import zh from '../i18n/locales/zh.json'
import { importErrorText } from './messages'
import type { TFunction } from 'i18next'

function makeTranslator(locale: typeof en): TFunction {
  return ((key: string, params?: Record<string, string>) => {
    const parts = key.split('.')
    let value: unknown = locale
    for (const part of parts) {
      if (value && typeof value === 'object' && part in value) {
        value = (value as Record<string, unknown>)[part]
      } else {
        return key
      }
    }
    if (typeof value !== 'string') return key
    return value.replace(
      /\{\{(\w+)\}\}/g,
      (_, name: string) => params?.[name] ?? '',
    )
  }) as unknown as TFunction
}

describe('import error message mapping', () => {
  test('maps server capability, credential, and resource errors in en and zh', () => {
    const serverCodes = [
      'openkey_invalid_credential',
      'capability_required:attachment.upload',
      'capability_required:attachment.video.upload',
      'resource_storage_quota_exceeded',
      'resource_upload_reservation_expired',
      'resource_upload_manifest_mismatch',
    ]
    for (const locale of [en, zh]) {
      const t = makeTranslator(locale)
      for (const code of serverCodes) {
        const message = importErrorText(code, t)
        expect(message).not.toContain(code)
      }
    }
  })
})
