'use client'

import React, { useMemo } from 'react'
import {
  toast,
  useFormModified,
  useLivePreviewContext,
  useTranslation,
} from '@payloadcms/ui'

const COPY = {
  en: {
    preview: 'Preview',
    english: 'EN',
    chinese: '中文',
    openEn: 'Open the English site in a new tab',
    openZh: 'Open the Chinese site in a new tab',
    unsaved:
      'Preview shows the last saved version. Save your changes first to see them on the site.',
    savedHint: 'Opens the public site in a new tab with the latest saved content.',
  },
  zh: {
    preview: '预览',
    english: 'EN',
    chinese: '中文',
    openEn: '在新标签页打开英文前台',
    openZh: '在新标签页打开中文前台',
    unsaved: '预览显示的是已保存的内容，请先保存最新修改再预览。',
    savedHint: '在新标签页打开前台，显示最新已保存的内容。',
  },
} as const

type PreviewLocale = 'en' | 'zh'

/** Extract the front-end path encoded in a preview URL. */
function targetPath(url: URL): string {
  if (url.pathname.endsWith('/api/preview')) {
    return url.searchParams.get('path') || '/'
  }
  return `${url.pathname}${url.search}`
}

/** Swap the leading /en or /zh locale segment of a preview URL. */
export function withPreviewLocale(rawUrl: string, locale: PreviewLocale): string {
  try {
    const url = new URL(rawUrl)
    const current = targetPath(url)
    if (!/^\/(en|zh)(\/|\?|$)/.test(current)) return rawUrl

    const next = current.replace(/^\/(en|zh)(?=\/|\?|$)/, `/${locale}`)
    if (url.pathname.endsWith('/api/preview')) {
      url.searchParams.set('path', next)
      return url.toString()
    }
    return new URL(next, url.origin).toString()
  } catch {
    return rawUrl
  }
}

function previewLocaleOf(rawUrl: string): PreviewLocale {
  try {
    const url = new URL(rawUrl)
    const match = targetPath(url).match(/^\/(en|zh)(?=\/|\?|$)/)
    return match?.[1] === 'zh' ? 'zh' : 'en'
  } catch {
    return 'en'
  }
}

/**
 * Replaces Payload's icon-only Preview button in document controls.
 * Shows a clear "Preview EN | 中文" split button for both front-end locales.
 * The URL is generated server-side by each collection / global `admin.preview`
 * and refreshed after saving, so it always reflects the saved document.
 */
export function PreviewButton() {
  const { previewURL } = useLivePreviewContext()
  const modified = useFormModified()
  const { i18n } = useTranslation()
  const zh = (i18n?.language || '').toLowerCase().startsWith('zh')
  const copy = zh ? COPY.zh : COPY.en

  const links = useMemo(() => {
    if (!previewURL) return null
    return {
      en: withPreviewLocale(previewURL, 'en'),
      zh: withPreviewLocale(previewURL, 'zh'),
      primary: previewLocaleOf(previewURL),
    }
  }, [previewURL])

  if (!links) return null

  const primaryIsZh = links.primary === 'zh'
  const primaryUrl = primaryIsZh ? links.zh : links.en
  const alternateUrl = primaryIsZh ? links.en : links.zh
  const primaryLabel = primaryIsZh ? copy.chinese : copy.english
  const alternateLabel = primaryIsZh ? copy.english : copy.chinese
  const primaryTitle = modified ? copy.unsaved : primaryIsZh ? copy.openZh : copy.openEn
  const alternateTitle = primaryIsZh ? copy.openEn : copy.openZh

  const handleClick = () => {
    if (modified) toast.warning(copy.unsaved)
  }

  return (
    <div className="pb-preview" data-modified={modified ? 'true' : undefined}>
      <a
        className="pb-preview__main"
        href={primaryUrl}
        id="pb-preview-button"
        onClick={handleClick}
        rel="noopener noreferrer"
        target="_blank"
        title={primaryTitle}
      >
        <svg
          aria-hidden="true"
          className="pb-preview__icon"
          fill="none"
          height="15"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          width="15"
        >
          <path d="M15 3h6v6" />
          <path d="M10 14 21 3" />
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        </svg>
        <span className="pb-preview__label">{copy.preview}</span>
        <span className="pb-preview__lang">{primaryLabel}</span>
      </a>
      <a
        className="pb-preview__alt"
        href={alternateUrl}
        onClick={handleClick}
        rel="noopener noreferrer"
        target="_blank"
        title={alternateTitle}
        aria-label={alternateTitle}
        id="pb-preview-alt"
      >
        {alternateLabel}
      </a>
    </div>
  )
}
