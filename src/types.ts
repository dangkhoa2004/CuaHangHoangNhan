export interface HeroItem { title: string; label: string; image: string }
export interface CollectionItem { title: string; slug: string; image: string; description?: string; bannerMediaId?: number | null }
export interface ProductItem { id?: number; name: string; slug: string; sizeLabel?: string | null; sku?: string; image: string; galleryImages?: string[]; categoryLabel?: string; coverUrl?: string | null; patternType?: string | null; surfaceType?: string | null; origin?: string | null; price?: string | null; boxCoverage?: number | null; descriptionHtml?: string | null; specsJson?: Record<string,string> | null }
export interface ProjectItem { title: string; slug?: string; location?: string; image: string; coverUrl?: string | null; summary?: string; contentHtml?: string | null }
export interface PostItem { title: string; slug: string; image: string; coverUrl?: string | null; excerpt?: string; contentHtml?: string | null; publishedAt?: string }
export interface QuestionItem { question: string; answer: string }
