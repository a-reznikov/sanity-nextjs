import {defineQuery} from 'next-sanity'

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings"][0]{
    title,
    description,
    primaryCtaLabel,
    primaryCtaUrl
  }
`)

export const POSTS_QUERY = defineQuery(`
  *[_type == "post"] | order(_createdAt desc){
    _id,
    title,
    description,
    slug,
    image
  }
`)
