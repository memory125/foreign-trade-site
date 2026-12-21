import { DefaultTemplate } from '@payloadcms/next/templates'
import type { AdminViewServerProps } from 'payload'
import React from 'react'

type Props = {
  children: React.ReactNode
  viewProps: AdminViewServerProps
}

/**
 * Payload renders custom top-level views without the default admin chrome.
 * Wrap them so the sidebar navigation and header stay available.
 */
export function AdminViewShell({ children, viewProps }: Props) {
  const { initPageResult } = viewProps

  return (
    <DefaultTemplate
      className="pb-view"
      i18n={viewProps.i18n}
      payload={viewProps.payload}
      permissions={initPageResult.permissions}
      req={initPageResult.req}
      user={viewProps.user}
      viewActions={viewProps.viewActions}
      visibleEntities={initPageResult.visibleEntities}
    >
      <div className="pb-view__inner">{children}</div>
    </DefaultTemplate>
  )
}
