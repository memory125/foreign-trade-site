import type { AdminViewServerProps } from 'payload'
import React from 'react'

import { BLOCK_CATALOG_BY_SLUG } from '../../blocks/blockCatalog'
import { PAGE_TEMPLATES } from '../../pageTemplates'
import { AdminViewShell } from './AdminViewShell'
import { CreatePageWizard } from './CreatePageWizard'
import type { TemplateSummary } from './LayoutLibraryBrowser'
import { frontendOrigin } from './preview'

export function CreatePageView(props: AdminViewServerProps) {
  const templates: TemplateSummary[] = PAGE_TEMPLATES.map((template) => ({
    id: template.id,
    nameEn: template.nameEn,
    nameZh: template.nameZh,
    descriptionEn: template.descriptionEn,
    descriptionZh: template.descriptionZh,
    tagZh: template.tagZh,
    blocks: template.blocks.map((block) => {
      const catalog = BLOCK_CATALOG_BY_SLUG[block.blockType]
      return {
        slug: block.blockType,
        nameEn: catalog?.nameEn || block.blockType,
        nameZh: catalog?.nameZh || block.blockType,
        image: catalog?.image || `/block-previews/${block.blockType}.svg`,
        data: JSON.parse(JSON.stringify(block)) as Record<string, unknown>,
      }
    }),
  }))

  return (
    <AdminViewShell viewProps={props}>
      <CreatePageWizard
        previewOrigin={frontendOrigin()}
        previewSecret={process.env.PREVIEW_SECRET || ''}
        templates={templates}
      />
    </AdminViewShell>
  )
}
