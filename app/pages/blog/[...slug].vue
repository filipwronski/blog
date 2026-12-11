<template>
  <BlogLayout>
    <BlogContentWrapper
      :breadcrumbs="breadcrumbItems"
      :show-breadcrumbs="true"
      :show-sidebar="true"
    >
      <!-- Main Article Content -->
      <article class="article-content">
        <!-- Category Badge -->
        <div
          v-if="page?.category"
          class="category-badge"
        >
          <UiBadge
            variant="default"
            size="default"
          >
            {{ page.category }}
          </UiBadge>
        </div>

        <!-- Article Header -->
        <TypoHeading
          :level="1"
          class="article-title"
        >
          {{ page?.title }}
        </TypoHeading>

        <!-- Meta Information -->
        <div class="article-meta">
          <span
            v-if="page?.date"
            class="meta-item"
          >{{ formatDate(page.date) }}</span>
          <template v-if="page?.author">
            <span class="meta-separator">by</span>
            <span class="meta-item">{{ page.author }}</span>
          </template>
          <template v-if="page?.reviewer">
            <span class="meta-separator">|</span>
            <span class="meta-item">Reviewed by: {{ page.reviewer }}</span>
          </template>
        </div>

        <!-- Featured Image -->
        <div
          v-if="page?.image"
          class="featured-image"
        >
          <img
            :src="page.image"
            :alt="page.title || 'Article image'"
          >
        </div>

        <!-- Introduction -->
        <div
          v-if="page?.intro"
          class="article-intro"
        >
          <p
            v-for="(paragraph, index) in page.intro"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>

        <!-- Table of Contents -->
        <div
          v-if="page?.body?.toc?.links && page.body.toc.links.length > 0"
          class="table-of-contents"
        >
          <h2>Spis treści</h2>
          <ul class="toc-list">
            <li
              v-for="link in page.body.toc.links"
              :key="link.id"
            >
              <a
                :href="`#${link.id}`"
                class="toc-link"
              >
                <IconChevronRight
                  size="16"
                  stroke="2"
                />
                <span>{{ link.text }}</span>
              </a>
              <!-- Nested TOC -->
              <ul
                v-if="link.children && link.children.length > 0"
                class="toc-nested"
              >
                <li
                  v-for="child in link.children"
                  :key="child.id"
                >
                  <a :href="`#${child.id}`">{{ child.text }}</a>
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <!-- Markdown Content -->
        <ContentRenderer
          v-if="page"
          :value="page"
          class="markdown-content"
        />

        <!-- Call to Action -->
        <div
          v-if="page?.cta"
          class="article-cta"
        >
          <h3>{{ page.cta.title || 'Ready to take action?' }}</h3>
          <p>{{ page.cta.description || 'Get in touch to learn more.' }}</p>
          <UiButton
            variant="full"
            size="large"
            :to="page.cta.link || '/contact'"
          >
            {{ page.cta.button || 'Get Started' }}
          </UiButton>
        </div>

        <!-- Article Footer -->
        <div class="article-footer">
          <!-- Tags -->
          <div
            v-if="page?.tags && page.tags.length > 0"
            class="article-tags"
          >
            <span class="tags-label">Tags:</span>
            <NuxtLink
              v-for="tag in page.tags"
              :key="tag"
              :to="`/blog/tag/${slugify(tag)}`"
            >
              <UiBadge
                variant="default"
                clickable
              >
                {{ tag }}
              </UiBadge>
            </NuxtLink>
          </div>

          <!-- Share Buttons -->
          <div class="article-share">
            <span class="share-label">Share this article:</span>
            <div class="share-buttons">
              <UiButton
                variant="outline"
                size="small"
                @click="shareOnTwitter"
              >
                Twitter
              </UiButton>
              <UiButton
                variant="outline"
                size="small"
                @click="shareOnLinkedIn"
              >
                LinkedIn
              </UiButton>
              <UiButton
                variant="outline"
                size="small"
                @click="shareOnFacebook"
              >
                Facebook
              </UiButton>
            </div>
          </div>
        </div>
      </article>

      <!-- Sidebar -->
      <template #sidebar>
        <!-- Quick Navigation -->
        <BlogSidebarSection
          v-if="page?.body?.toc?.links && page.body.toc.links.length > 0"
          title="Na tej stronie"
          :default-open="true"
        >
          <ul class="sidebar-links">
            <li
              v-for="link in page.body.toc.links"
              :key="link.id"
            >
              <a :href="`#${link.id}`">{{ link.text }}</a>
            </li>
          </ul>
        </BlogSidebarSection>

        <!-- Related Articles -->
        <BlogSidebarSection
          v-if="relatedArticles && relatedArticles.length > 0"
          title="Powiązane artykuły"
          :default-open="false"
        >
          <BlogArticleList :articles="relatedArticles" />
        </BlogSidebarSection>

        <!-- Categories -->
        <BlogSidebarSection
          v-if="categories && categories.length > 0"
          title="Kategorie"
          :default-open="false"
        >
          <BlogCategoryList :categories="categories" />
        </BlogSidebarSection>

        <!-- Popular Tags -->
        <BlogSidebarSection
          v-if="popularTags && popularTags.length > 0"
          title="Popularne tagi"
          :default-open="false"
        >
          <BlogTagList :tags="popularTags" />
        </BlogSidebarSection>
      </template>
    </BlogContentWrapper>
  </BlogLayout>
</template>

<script setup lang="ts">
import { IconChevronRight } from '@tabler/icons-vue'
import { slugify } from '~/utils/slug'

const route = useRoute()

// Fetch current article
const { data: page } = await useAsyncData('page-' + route.path, () => {
  return queryCollection('content').path(route.path).first()
})

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

// Fetch related articles (same category or tags)
const { data: relatedArticles } = await useAsyncData('related-' + route.path, async () => {
  if (!page.value?.category && !page.value?.tags) return []

  const posts = await queryCollection('content').where('path', 'LIKE', '/blog/%')
    .where('path', '<>', route.path)
    .all()

  const category = page.value.category
  const tags = page.value.tags || []

  return posts
    .filter(post => (category && post.category === category) || post.tags?.some(tag => tags.includes(tag)))
    .slice(0, 3)
})

// Fetch all articles for categories and tags
const { data: allArticles } = await useAsyncData('all-articles', () => {
  return queryCollection('content').where('path', 'LIKE', '/blog/%').all()
})

// Compute categories with counts
const categories = computed(() => {
  if (!allArticles.value) return []

  const categoryMap = new Map<string, number>()
  allArticles.value.forEach((article) => {
    if (article.category) {
      categoryMap.set(article.category, (categoryMap.get(article.category) || 0) + 1)
    }
  })

  return Array.from(categoryMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
})

// Compute popular tags
const popularTags = computed(() => {
  if (!allArticles.value) return []

  const tagMap = new Map<string, number>()
  allArticles.value.forEach((article) => {
    if (article.tags && Array.isArray(article.tags)) {
      article.tags.forEach((tag: string) => {
        tagMap.set(tag, (tagMap.get(tag) || 0) + 1)
      })
    }
  })

  return Array.from(tagMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([tag]) => tag)
})

// Breadcrumbs
const breadcrumbItems = computed(() => {
  const items: Array<{ label: string, path?: string }> = [
    { label: 'Strona główna', path: '/' },
    { label: 'Blog', path: '/blog' },
  ]

  if (page.value?.category) {
    items.push({ label: page.value.category, path: `/blog/category/${slugify(page.value.category)}` })
  }

  items.push({ label: page.value?.title || 'Article' })

  return items
})

// Date formatting
const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('pl-PL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// Social sharing
const shareOnTwitter = () => {
  const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(page.value?.title || '')}&url=${encodeURIComponent(window.location.href)}`
  window.open(url, '_blank')
}

const shareOnLinkedIn = () => {
  const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`
  window.open(url, '_blank')
}

const shareOnFacebook = () => {
  const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`
  window.open(url, '_blank')
}

// SEO - Meta tags and Open Graph
const config = useRuntimeConfig()
const baseUrl = config.public.siteUrl
const canonicalUrl = `${baseUrl}${route.path}`

useSEO({
  title: page.value?.title || 'Artykuł',
  description: page.value?.description || '',
  image: page.value?.image,
  type: 'article',
  author: page.value?.author,
  publishedTime: page.value?.date,
  modifiedTime: page.value?.updatedAt,
  section: page.value?.category,
  tags: page.value?.tags,
})

// Article Schema for SEO
if (page.value) {
  useArticleSchema({
    title: page.value.title || '',
    description: page.value.description || '',
    image: page.value.image,
    author: page.value.author,
    datePublished: page.value.date,
    dateModified: page.value.updatedAt,
    url: canonicalUrl,
  })
}
</script>

<style scoped lang="scss">
@use "@/assets/styles/_variables.scss" as *;
@use "@/assets/styles/_mixins.scss" as *;

.article-content {
  @include mobile {
    padding: 0;
  }
}

.category-badge {
  margin-bottom: 1.5rem;

  @include mobile {
    margin-bottom: 1rem;
  }
}

.article-title {
  font-size: 3rem;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  color: $dark-01;

  @include mobile {
    font-size: 2rem;
  }

  @include small-mobile {
    font-size: 1.75rem;
  }
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: 0.95rem;
  color: $dark-02;
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid $light-01;

  .meta-item {
    font-weight: 500;
  }

  .meta-separator {
    color: $text-faint;
  }

  @include small-mobile {
    font-size: 0.85rem;
  }
}

.featured-image {
  margin: 2rem 0 3rem;
  border-radius: 8px;
  overflow: hidden;

  img {
    width: 100%;
    height: auto;
    display: block;
  }

  @include mobile {
    margin: 1.5rem 0 2rem;
  }
}

.article-intro {
  font-size: 1.25rem;
  line-height: 1.8;
  color: $dark-01;
  margin-bottom: 3rem;

  p {
    margin-bottom: 1rem;
  }

  @include mobile {
    font-size: 1.1rem;
  }

  @include small-mobile {
    font-size: 1.05rem;
  }
}

// Table of Contents
.table-of-contents {
  background: $surface-2;
  padding: 2rem;
  border-radius: 8px;
  margin: 3rem 0;
  width: 100%;
  box-shadow: none;

  h2 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: $dark-01;
  }

  @include mobile {
    padding: 1.5rem;
    margin: 2rem 0;

    h2 {
      font-size: 1.25rem;
    }
  }

  @include small-mobile {
    padding: 1.25rem;

    h2 {
      font-size: 1.15rem;
    }
  }
}

.table-of-contents .toc-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.table-of-contents .toc-list li {
  .toc-link {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: $dark-01;
    text-decoration: none;
    font-size: 1.05rem;
    transition: color 0.2s;
    padding: 0.25rem 0;

    &:hover {
      color: $green-01;
    }

    svg {
      flex-shrink: 0;
      color: $green-01;
      width: 16px;
      height: 16px;
      transition: transform 0.2s;
    }

    &:hover svg {
      transform: translateX(2px);
    }

    @include small-mobile {
      font-size: 0.95rem;
      gap: 0.5rem;
    }
  }
}

.table-of-contents .toc-nested {
  list-style: none;
  margin-top: 0.5rem;
  margin-left: 1.5rem;

  li {
    margin-bottom: 0.5rem;
    font-size: 0.95rem;
    padding-left: 1rem;

    a {
      color: $dark-02;
      text-decoration: none;
      transition: color 0.2s;

      &:hover {
        color: $green-01;
      }
    }

    @include small-mobile {
      font-size: 0.85rem;
    }
  }
}

// Markdown Content Wrapper
.markdown-content {
  margin: 2rem 0;

  :deep(h2) {
    font-size: 2.25rem !important;
    line-height: 1.3;
    margin-bottom: 1.5rem !important;
    margin-top: 2rem !important;
    color: $dark-01 !important;

    @include mobile {
      font-size: 1.75rem !important;
    }

    @include small-mobile {
      font-size: 1.5rem !important;
    }
  }

  :deep(h3) {
    font-size: 1.75rem !important;
    line-height: 1.4;
    margin-bottom: 1rem !important;
    margin-top: 1.5rem !important;
    color: $dark-01 !important;

    @include mobile {
      font-size: 1.4rem !important;
    }

    @include small-mobile {
      font-size: 1.25rem !important;
    }
  }

  :deep(p) {
    font-size: 1.125rem !important;
    line-height: 1.8;
    color: $dark-01 !important;
    margin-bottom: 1.5rem !important;

    @include mobile {
      font-size: 1.05rem !important;
    }

    @include small-mobile {
      font-size: 1rem !important;
    }
  }
}

// Article CTA
.article-cta {
  background: $purple-01;
  color: $dark-01;
  padding: 3rem;
  border-radius: 12px;
  text-align: center;
  margin: 4rem 0;

  h3 {
    font-size: 2rem;
    margin-bottom: 1rem;
    color: $dark-01;
  }

  p {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    color: $dark-02;
  }

  @include mobile {
    padding: 2rem;

    h3 {
      font-size: 1.5rem;
    }

    p {
      font-size: 1.05rem;
    }
  }

  @include small-mobile {
    padding: 1.5rem;

    h3 {
      font-size: 1.3rem;
    }

    p {
      font-size: 1rem;
    }
  }
}

// Article Footer
.article-footer {
  margin-top: 4rem;
  padding-top: 3rem;
  border-top: 2px solid $light-01;

  @include mobile {
    margin-top: 3rem;
    padding-top: 2rem;
  }
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 2rem;

  .tags-label {
    font-weight: 600;
    color: $dark-01;
  }

  @include small-mobile {
    gap: 0.5rem;

    .tags-label {
      font-size: 0.9rem;
    }
  }
}

.article-share {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;

  .share-label {
    font-weight: 600;
    color: $dark-01;
  }

  .share-buttons {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
  }

  @include small-mobile {
    gap: 0.5rem;

    .share-label {
      font-size: 0.9rem;
      width: 100%;
    }
  }
}

// Sidebar Links
.sidebar-links {
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    margin-bottom: 0.75rem;

    &:last-child {
      margin-bottom: 0;
    }

    a {
      color: $dark-02;
      text-decoration: none;
      font-size: 0.95rem;
      line-height: 1.5;
      transition: color 0.2s;
      display: block;

      &:hover {
        color: $green-01;
      }
    }
  }
}
</style>
