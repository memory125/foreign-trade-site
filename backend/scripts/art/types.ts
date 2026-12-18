import type { Ctx } from '../preview-kit'

export type ArtResult = { bg?: string; body: string } | string
export type ArtFn = (ctx: Ctx) => ArtResult
