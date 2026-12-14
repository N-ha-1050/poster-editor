import type { PosterFrontmatterStyle } from "./../style"

export type PosterFrontmatterAuthor =
  { [key: string]: string | string[] | null } | string
export type PosterFrontmatterAuthors =
  PosterFrontmatterAuthor | PosterFrontmatterAuthor[]

export type PosterFrontmatter = {
  title?: string | null
  author?: PosterFrontmatterAuthor | null
  authors?: PosterFrontmatterAuthors | null
  style?: PosterFrontmatterStyle | null
}
