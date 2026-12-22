'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'

import type { TemplateSummary } from './LayoutLibraryBrowser'

type Props = {
  templates: TemplateSummary[]
  /** Public front-end origin (no trailing slash), e.g. http://localhost:3000 */
  previewOrigin: string
  /** Shared Next.js Draft Mode secret; when set, preview links bypass the front-end cache. */
  previewSecret?: string | null
}

type CreatedPage = {
  id: string | number
  slug: string
  title: string
}

function buildCreatedPreviewUrl(
  origin: string,
  secret: string | null | undefined,
  locale: 'en' | 'zh',
  slug: string,
): string {
  const base = origin.replace(/\/+$/, '')
  const path = `/${locale}/${slug}`
  if (!secret) return `${base}${path}`
  const params = new URLSearchParams({ secret, path })
  return `${base}/api/preview?${params.toString()}`
}

function slugify(value: string): string {
  return value
    .normalize('NFKD')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-')
    .slice(0, 80)
}

function sanitizeSlugInput(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+/, '')
}

export function CreatePageWizard({ templates, previewOrigin, previewSecret }: Props) {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [created, setCreated] = useState<CreatedPage | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [excluded, setExcluded] = useState<Set<number>>(new Set())
  const [titleEn, setTitleEn] = useState('')
  const [titleZh, setTitleZh] = useState('')
  const [slug, setSlug] = useState('')
  const [slugTouched, setSlugTouched] = useState(false)
  const [showInNavigation, setShowInNavigation] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const titleEnRef = useRef<HTMLInputElement | null>(null)

  const selectedTemplate = useMemo(
    () => templates.find((template) => template.id === selectedId) || null,
    [selectedId, templates],
  )

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const requested = params.get('template')
    if (requested && templates.some((template) => template.id === requested)) {
      setSelectedId(requested)
      setExcluded(new Set())
      setStep(2)
    }
  }, [templates])

  useEffect(() => {
    if (step === 2) {
      const timer = window.setTimeout(() => titleEnRef.current?.focus(), 60)
      return () => window.clearTimeout(timer)
    }
    return undefined
  }, [step])

  const chooseTemplate = (templateId: string) => {
    setSelectedId(templateId)
    setExcluded(new Set())
    setFieldErrors({})
    setSubmitError(null)
    setStep(2)
  }

  const backToTemplates = () => {
    setStep(1)
    setFieldErrors({})
    setSubmitError(null)
  }

  const resetWizard = () => {
    setCreated(null)
    setSelectedId(null)
    setExcluded(new Set())
    setTitleEn('')
    setTitleZh('')
    setSlug('')
    setSlugTouched(false)
    setShowInNavigation(false)
    setFieldErrors({})
    setSubmitError(null)
    setSubmitting(false)
    setStep(1)
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', window.location.pathname)
    }
  }

  const handleTitleEnChange = (value: string) => {
    setTitleEn(value)
    if (!slugTouched) setSlug(slugify(value))
    if (fieldErrors.titleEn) setFieldErrors((prev) => ({ ...prev, titleEn: '' }))
  }

  const handleSlugChange = (value: string) => {
    setSlugTouched(true)
    setSlug(sanitizeSlugInput(value))
    if (fieldErrors.slug) setFieldErrors((prev) => ({ ...prev, slug: '' }))
  }

  const regenerateSlug = () => {
    setSlug(slugify(titleEn))
    setSlugTouched(false)
    setFieldErrors((prev) => ({ ...prev, slug: '' }))
  }

  const toggleBlock = (index: number) => {
    if (!selectedTemplate) return
    setExcluded((prev) => {
      const next = new Set(prev)
      if (next.has(index)) {
        next.delete(index)
      } else {
        const remaining = selectedTemplate.blocks.length - (next.size + 1)
        if (remaining < 1) return prev
        next.add(index)
      }
      return next
    })
  }

  const validate = (): boolean => {
    const errors: Record<string, string> = {}
    if (!titleEn.trim()) errors.titleEn = '请填写英文标题 Title (EN)'
    if (!titleZh.trim()) errors.titleZh = '请填写中文标题 Title (ZH)'
    const cleanSlug = slugify(slug)
    if (!cleanSlug) {
      errors.slug = '请填写 URL Slug，只能包含小写字母、数字和连字符'
    } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanSlug)) {
      errors.slug = 'Slug 只能包含小写字母、数字和连字符，例如 about-us'
    } else if (cleanSlug !== slug) {
      setSlug(cleanSlug)
    }
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitting || !selectedTemplate) return
    setSubmitError(null)
    if (!validate()) return

    setSubmitting(true)
    try {
      const cleanSlug = slugify(slug)
      const layout = selectedTemplate.blocks
        .filter((_, index) => !excluded.has(index))
        .map((block) => block.data)
        .filter((data): data is Record<string, unknown> => !!data && typeof data.blockType === 'string')
      if (layout.length < 1) {
        throw new Error('所选模板至少需要保留一个有效区块。')
      }

      const response = await fetch('/api/pages', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          titleEn: titleEn.trim(),
          titleZh: titleZh.trim(),
          slug: cleanSlug,
          layout,
          showInNavigation,
          sortOrder: 0,
        }),
      })

      const payload = await response.json().catch(() => null)

      if (!response.ok) {
        const messages = Array.isArray(payload?.errors)
          ? payload.errors
              .map((item: { message?: string }) => item?.message)
              .filter((message: unknown): message is string => typeof message === 'string' && message.length > 0)
          : []
        const message =
          messages.join('；') ||
          (typeof payload?.message === 'string' ? payload.message : '') ||
          `创建页面失败（HTTP ${response.status}）`
        throw new Error(message)
      }

      const docId = payload?.doc?.id ?? payload?.id
      if (!docId) {
        throw new Error('页面已创建，但返回结果中没有页面 ID，请到 Pages 列表查看。')
      }
      setCreated({ id: docId, slug: cleanSlug, title: titleZh.trim() || titleEn.trim() })
      setSubmitting(false)
      setStep(3)
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : '创建页面失败，请稍后重试。')
      setSubmitting(false)
    }
  }

  const keptBlocks = selectedTemplate
    ? selectedTemplate.blocks.filter((_, index) => !excluded.has(index))
    : []

  return (
    <div className="pb-shell pb-wizard">
      <header className="pb-hero">
        <div>
          <span className="pb-kicker">Page Builder</span>
          <h1 className="pb-title">
            Create Page <span>创建页面</span>
          </h1>
          <p className="pb-lead">
            选一个模板，填写中英文标题和 URL，就能生成包含完整区块的新页面。创建后可直接预览中英文前台，或进入编辑页继续增删、拖拽布局。
          </p>
        </div>
        <div className="pb-actions">
          <a className="pb-btn" href="/admin/collections/pages">
            ← Pages · 页面列表
          </a>
          <a className="pb-btn" href="/admin/layout-library">
            Layout library · 布局库
          </a>
          <a className="pb-btn" href="/admin/guide">
            Build guide · 操作指南
          </a>
        </div>
      </header>

      <ol className="pb-steps" aria-label="Create page steps">
        <li className={`pb-steps__item${step === 1 ? ' is-active' : ' is-done'}`}>
          <span>1</span> 选择模板
        </li>
        <li
          className={`pb-steps__item${step === 2 ? ' is-active' : step === 3 ? ' is-done' : ''}`}
        >
          <span>2</span> 填写页面信息
        </li>
        <li className={`pb-steps__item${step === 3 ? ' is-active' : ''}`}>
          <span>3</span> 预览或进入编辑页继续完善
        </li>
      </ol>

      {step === 1 ? (
        <section className="pb-panel">
          <div className="pb-panel__head">
            <div>
              <h2>Choose a template · 选择页面模板</h2>
              <p>选一个最接近需求的起点，创建后所有区块都可以自由增删、排序和修改内容。</p>
            </div>
          </div>

          <div className="pb-template-grid">
            {templates.map((template) => (
              <article className="pb-template-card pb-template-card--select" key={template.id}>
                <div className="pb-template-card__previews">
                  {template.blocks.slice(0, 4).map((block, index) => (
                    <img
                      alt={block.nameEn}
                      key={`${template.id}-${block.slug}-${index}`}
                      loading="lazy"
                      src={block.image}
                    />
                  ))}
                </div>
                <div className="pb-template-card__body">
                  <div className="pb-card__meta">
                    <span className="pb-pill pb-pill--accent">{template.tagZh}</span>
                    <span className="pb-muted">{template.blocks.length} 个区块</span>
                  </div>
                  <h3 className="pb-card__title">
                    {template.nameZh}
                    <span>{template.nameEn}</span>
                  </h3>
                  <p className="pb-card__desc">{template.descriptionZh}</p>
                  <p className="pb-card__desc pb-card__desc--en">{template.descriptionEn}</p>
                  <div className="pb-template-card__blocks">
                    {template.blocks.map((block, index) => (
                      <span className="pb-template-block" key={`${template.id}-pick-${index}`}>
                        {index + 1}. {block.nameZh}
                      </span>
                    ))}
                  </div>
                  <button
                    className="pb-btn pb-btn--primary"
                    onClick={() => chooseTemplate(template.id)}
                    type="button"
                  >
                    使用此模板 →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : step === 3 && created ? (
        <section className="pb-panel pb-created" id="pb-created-panel">
          <div className="pb-created__head">
            <span aria-hidden="true" className="pb-created__badge">
              ✓
            </span>
            <div>
              <h2>Page created · 页面已创建</h2>
              <p>
                「{created.title}」已保存到 Pages。现在可以直接在新标签页预览英文或中文前台，也可以进入编辑页继续调整布局与内容。
              </p>
            </div>
          </div>

          <div className="pb-created__urls">
            <span>
              EN <code>/en/{created.slug}</code>
            </span>
            <span>
              中文 <code>/zh/{created.slug}</code>
            </span>
          </div>

          <div className="pb-actions pb-created__actions">
            <a
              className="pb-btn pb-btn--primary pb-btn--lg"
              href={buildCreatedPreviewUrl(previewOrigin, previewSecret, 'en', created.slug)}
              id="pb-created-preview-en"
              rel="noopener noreferrer"
              target="_blank"
            >
              预览英文前台 · Preview EN ↗
            </a>
            <a
              className="pb-btn pb-btn--primary pb-btn--lg"
              href={buildCreatedPreviewUrl(previewOrigin, previewSecret, 'zh', created.slug)}
              id="pb-created-preview-zh"
              rel="noopener noreferrer"
              target="_blank"
            >
              预览中文前台 · 中文 ↗
            </a>
            <a
              className="pb-btn pb-btn--lg"
              href={`/admin/collections/pages/${created.id}`}
              id="pb-created-open-editor"
            >
              进入编辑页继续编辑 →
            </a>
            <button className="pb-btn pb-btn--ghost pb-btn--lg" onClick={resetWizard} type="button">
              + 再创建一个页面
            </button>
          </div>

          <p className="pb-field__hint">
            预览会打开前台对应页面并显示最新保存的内容；之后每次修改，请在编辑页右上角点击 <strong>Preview</strong> 重新预览。
          </p>
        </section>
      ) : (
        <form className="pb-wizard__form" noValidate onSubmit={handleSubmit}>
          <div className="pb-wizard__grid">
            <section className="pb-panel">
              <div className="pb-panel__head">
                <div>
                  <h2>Page details · 页面信息</h2>
                  <p>标题会显示在浏览器标签和部分卡片中；Slug 决定页面访问地址。</p>
                </div>
              </div>

              {submitError ? (
                <div className="pb-alert pb-alert--error" role="alert">
                  <strong>创建失败：</strong>
                  {submitError}
                </div>
              ) : null}

              <div className="pb-field">
                <label htmlFor="pb-title-en">
                  Title (EN) <span className="pb-required">*</span>
                </label>
                <input
                  autoComplete="off"
                  id="pb-title-en"
                  onChange={(event) => handleTitleEnChange(event.target.value)}
                  placeholder="e.g. Quality Control"
                  ref={titleEnRef}
                  type="text"
                  value={titleEn}
                />
                {fieldErrors.titleEn ? <p className="pb-field__error">{fieldErrors.titleEn}</p> : null}
              </div>

              <div className="pb-field">
                <label htmlFor="pb-title-zh">
                  Title (ZH) <span className="pb-required">*</span>
                </label>
                <input
                  autoComplete="off"
                  id="pb-title-zh"
                  onChange={(event) => {
                    setTitleZh(event.target.value)
                    if (fieldErrors.titleZh) setFieldErrors((prev) => ({ ...prev, titleZh: '' }))
                  }}
                  placeholder="例如：品质管控"
                  type="text"
                  value={titleZh}
                />
                {fieldErrors.titleZh ? <p className="pb-field__error">{fieldErrors.titleZh}</p> : null}
              </div>

              <div className="pb-field">
                <label htmlFor="pb-slug">
                  URL Slug <span className="pb-required">*</span>
                </label>
                <div className="pb-field__row">
                  <input
                    autoComplete="off"
                    id="pb-slug"
                    onChange={(event) => handleSlugChange(event.target.value)}
                    placeholder="e.g. quality-control"
                    type="text"
                    value={slug}
                  />
                  <button className="pb-btn" onClick={regenerateSlug} type="button">
                    由英文标题生成
                  </button>
                </div>
                {fieldErrors.slug ? <p className="pb-field__error">{fieldErrors.slug}</p> : null}
                <p className="pb-field__hint">
                  只使用小写字母、数字和连字符（-）。前台会自动生成：
                  <code>/en/{slug || 'your-slug'}</code> 和 <code>/zh/{slug || 'your-slug'}</code>
                </p>
              </div>

              <label className="pb-checkbox">
                <input
                  checked={showInNavigation}
                  onChange={(event) => setShowInNavigation(event.target.checked)}
                  type="checkbox"
                />
                <span>
                  Show in fallback navigation
                  <small>
                    仅在 Header Menu 尚未保存过时作为兜底菜单；通常建议创建后到 Header Menu 中手动添加。
                  </small>
                </span>
              </label>

              <div className="pb-actions pb-actions--sticky">
                <button className="pb-btn pb-btn--primary pb-btn--lg" disabled={submitting} type="submit">
                  {submitting ? '正在创建…' : 'Create page · 创建页面'}
                </button>
                <button className="pb-btn" onClick={backToTemplates} type="button">
                  ← 换一个模板
                </button>
              </div>
            </section>

            <aside className="pb-panel pb-panel--side">
              <div className="pb-panel__head">
                <div>
                  <h2>Template · 已选模板</h2>
                  <p>{selectedTemplate?.nameZh}</p>
                </div>
              </div>

              {selectedTemplate ? (
                <>
                  <div className="pb-triple">
                    <strong>{selectedTemplate.nameZh}</strong>
                    <span>{selectedTemplate.nameEn}</span>
                  </div>
                  <p className="pb-card__desc">{selectedTemplate.descriptionZh}</p>

                  <ul className="pb-picked-blocks">
                    {selectedTemplate.blocks.map((block, index) => {
                      const removed = excluded.has(index)
                      return (
                        <li className={removed ? 'is-removed' : ''} key={`${selectedTemplate.id}-picked-${index}`}>
                          <img alt="" aria-hidden="true" src={block.image} />
                          <div>
                            <strong>{block.nameZh}</strong>
                            <span>{block.nameEn}</span>
                          </div>
                          <button
                            aria-label={removed ? `恢复 ${block.nameZh}` : `移除 ${block.nameZh}`}
                            className="pb-icon-btn"
                            disabled={!removed && keptBlocks.length <= 1}
                            onClick={() => toggleBlock(index)}
                            title={removed ? '恢复此区块' : keptBlocks.length <= 1 ? '至少保留一个区块' : '不包含此区块'}
                            type="button"
                          >
                            {removed ? '↺' : '×'}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                  <p className="pb-field__hint">
                    共 {selectedTemplate.blocks.length} 个区块，将创建 {keptBlocks.length} 个；其余区块可在创建后随时从布局面板添加。
                  </p>
                </>
              ) : null}
            </aside>
          </div>
        </form>
      )}
    </div>
  )
}
