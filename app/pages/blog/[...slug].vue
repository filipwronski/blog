<template>
  <div class="blog-article-page">
    <!-- Header -->
    <AppHeader
      logo-src="/logo.svg"
      logo-alt="FW Blog"
      logo-to="/"
      max-width="1400px"
    >
      <template #nav>
        <NavMenu>
          <NavLink to="/">
            Home
          </NavLink>
          <NavLink to="/blog">
            Blog
          </NavLink>
          <NavLink
            to="/about"
            external
          >
            About
          </NavLink>
        </NavMenu>
      </template>
      <template #mobile-cta>
        <UiButton
          variant="full"
          to="/contact"
        >
          Contact
        </UiButton>
      </template>
    </AppHeader>

    <!-- Mobile Menu -->
    <AppMobileMenu v-model="isMobileMenuOpen">
      <NavLink to="/">
        Home
      </NavLink>
      <NavLink to="/blog">
        Blog
      </NavLink>
      <NavLink to="/about">
        About
      </NavLink>
    </AppMobileMenu>

    <!-- Main Content with Sidebar -->
    <AppSection spacing="large">
      <AppContainer max-width="1400px">
        <!-- Breadcrumbs -->
        <NavBreadcrumbs
          :items="breadcrumbItems"
          show-home
          separator="/"
        />
      </AppContainer>
      <AppContainer max-width="1400px">
        <div class="article-layout">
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

          <!-- Floating Sidebar -->
          <aside class="floating-sidebar">
            <div class="sidebar-sticky">
              <!-- Quick Navigation -->
              <div
                v-if="page?.body?.toc?.links && page.body.toc.links.length > 0"
                class="sidebar-section"
                :class="{ 'is-open': openSection === 'on-this-page' }"
              >
                <button
                  class="sidebar-title"
                  @click="toggleSection('on-this-page')"
                >
                  <span>Na tej stronie</span>
                  <IconChevronRight class="sidebar-icon" />
                </button>
                <div class="sidebar-content">
                  <ul class="sidebar-links">
                    <li
                      v-for="link in page.body.toc.links"
                      :key="link.id"
                    >
                      <a :href="`#${link.id}`">{{ link.text }}</a>
                    </li>
                  </ul>
                </div>
              </div>

              <!-- Related Articles -->
              <div
                v-if="relatedArticles && relatedArticles.length > 0"
                class="sidebar-section"
                :class="{ 'is-open': openSection === 'related' }"
              >
                <button
                  class="sidebar-title"
                  @click="toggleSection('related')"
                >
                  <span>Powiązane artykuły</span>
                  <IconChevronRight class="sidebar-icon" />
                </button>
                <div class="sidebar-content">
                  <ul class="sidebar-articles">
                    <li
                      v-for="article in relatedArticles"
                      :key="article._path"
                    >
                      <NuxtLink :to="article._path">
                        <div
                          v-if="article.image"
                          class="sidebar-article-thumb"
                        >
                          <img
                            :src="article.image"
                            :alt="article.title"
                          >
                        </div>
                        <div class="sidebar-article-info">
                          <span class="sidebar-article-title">{{ article.title }}</span>
                          <span
                            v-if="article.date"
                            class="sidebar-article-date"
                          >
                            {{ formatDateShort(article.date) }}
                          </span>
                        </div>
                      </NuxtLink>
                    </li>
                  </ul>
                </div>
              </div>

              <!-- Categories -->
              <div
                v-if="categories && categories.length > 0"
                class="sidebar-section"
                :class="{ 'is-open': openSection === 'categories' }"
              >
                <button
                  class="sidebar-title"
                  @click="toggleSection('categories')"
                >
                  <span>Kategorie</span>
                  <IconChevronRight class="sidebar-icon" />
                </button>
                <div class="sidebar-content">
                  <ul class="sidebar-categories">
                    <li
                      v-for="cat in categories"
                      :key="cat.name"
                    >
                      <NuxtLink :to="`/blog/category/${slugify(cat.name)}`">
                        {{ cat.name }} <span>({{ cat.count }})</span>
                      </NuxtLink>
                    </li>
                  </ul>
                </div>
              </div>

              <!-- Popular Tags -->
              <div
                v-if="popularTags && popularTags.length > 0"
                class="sidebar-section"
                :class="{ 'is-open': openSection === 'tags' }"
              >
                <button
                  class="sidebar-title"
                  @click="toggleSection('tags')"
                >
                  <span>Popularne tagi</span>
                  <IconChevronRight class="sidebar-icon" />
                </button>
                <div class="sidebar-content">
                  <div class="sidebar-tags">
                    <NuxtLink
                      v-for="tag in popularTags"
                      :key="tag"
                      :to="`/blog/tag/${slugify(tag)}`"
                    >
                      <UiBadge
                        variant="default"
                        size="small"
                        clickable
                      >
                        {{ tag }}
                      </UiBadge>
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </AppContainer>
    </AppSection>

    <!-- Footer -->
    <AppFooter max-width="1400px">
      <template #column-1>
        <TypoHeading
          :level="3"
          variant="title-3"
        >
          About FW Blog
        </TypoHeading>
        <TypoText variant="text-3">
          We create beautiful, functional web experiences using modern technologies and design principles. Stay updated with the latest trends in web design and development.
        </TypoText>
      </template>

      <template #column-2>
        <TypoHeading
          :level="3"
          variant="title-3"
        >
          Quick Links
        </TypoHeading>
        <div class="footer-links">
          <UiLink
            variant="footer"
            to="/"
          >
            Home
          </UiLink>
          <UiLink
            variant="footer"
            to="/blog"
          >
            Blog
          </UiLink>
          <UiLink
            variant="footer"
            to="/about"
          >
            About
          </UiLink>
          <UiLink
            variant="footer"
            to="/contact"
          >
            Contact
          </UiLink>
          <UiLink
            variant="footer"
            to="/services"
          >
            Services
          </UiLink>
        </div>
      </template>

      <template #column-3>
        <TypoHeading
          :level="3"
          variant="title-3"
        >
          Categories
        </TypoHeading>
        <div class="footer-links">
          <UiLink
            variant="footer"
            to="/blog/category/design"
          >
            Design
          </UiLink>
          <UiLink
            variant="footer"
            to="/blog/category/programming"
          >
            Programming
          </UiLink>
          <UiLink
            variant="footer"
            to="/blog/category/performance"
          >
            Performance
          </UiLink>
        </div>
      </template>
    </AppFooter>
  </div>
</template>

<script setup lang="ts">
import { IconChevronRight } from '@tabler/icons-vue'
import { slugify } from '~/utils/slug'

const route = useRoute()

// Fetch current article
const { data: page } = await useAsyncData('page-' + route.path, () => {
  return queryContent(route.path).findOne()
})

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

// Fetch related articles (same category or tags)
const { data: relatedArticles } = await useAsyncData('related-' + route.path, async () => {
  if (!page.value?.category && !page.value?.tags) return []

  const query = queryContent('/blog')
    .where({ _path: { $ne: route.path } })
    .limit(3)

  if (page.value.category) {
    query.where({ category: page.value.category })
  }

  return query.find()
})

// Fetch all articles for categories and tags
const { data: allArticles } = await useAsyncData('all-articles', () => {
  return queryContent('/blog').find()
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
    { label: 'Home', path: '/' },
    { label: 'Blog', path: '/blog' },
  ]

  if (page.value?.category) {
    items.push({ label: page.value.category, path: `/blog/category/${slugify(page.value.category)}` })
  }

  items.push({ label: page.value?.title || 'Article' })

  return items
})

// Sidebar state
const isMobileMenuOpen = ref(false)
const openSection = ref('on-this-page')

const toggleSection = (section: string) => {
  openSection.value = openSection.value === section ? '' : section
}

// Date formatting
const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('pl-PL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const formatDateShort = (date: string) => {
  return new Date(date).toLocaleDateString('pl-PL', {
    year: 'numeric',
    month: 'short',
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
  title: page.value?.title ? `${page.value.title} - FW Blog` : 'FW Blog',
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

.blog-article-page {
  background: $cream-01;
  min-height: 100vh;
  padding-top: 5rem;

  @include mobile {
    padding-top: 4rem;
  }
}

.article-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 4rem;

  @include tablet {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

// Main Article Content
.article-content {
  background: $white;
  padding: 3rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  @include mobile {
    padding: 1.5rem;
  }
}

.category-badge {
  margin-bottom: 1.5rem;
}

.article-title {
  font-size: 3rem;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  color: $dark-01;

  @include mobile {
    font-size: 2rem;
  }
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: 0.95rem;
  color: #666;
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid $light-01;

  .meta-item {
    font-weight: 500;
  }

  .meta-separator {
    color: #999;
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
}

.article-intro {
  font-size: 1.25rem;
  line-height: 1.8;
  color: #333;
  margin-bottom: 3rem;

  p {
    margin-bottom: 1rem;
  }

  @include mobile {
    font-size: 1.1rem;
  }
}

// Table of Contents
.table-of-contents {
  background: #f8f9fa;
  padding: 2rem;
  border-radius: 8px;
  margin: 3rem 0;
  width: 100%;
  box-shadow: 0 4px 20px rgba($green-01, 0.15);

  h2 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: $dark-01;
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
  }
}

// Markdown Content Wrapper
.markdown-content {
  margin: 2rem 0;

  // Override default typography for better spacing
  :deep(h2) {
    font-size: 2.25rem !important;
    line-height: 1.3;
    margin-bottom: 1.5rem !important;
    margin-top: 2rem !important;
    color: $dark-01 !important;

    @include mobile {
      font-size: 1.75rem !important;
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
  }

  :deep(p) {
    font-size: 1.125rem !important;
    line-height: 1.8;
    color: #333 !important;
    margin-bottom: 1.5rem !important;

    @include mobile {
      font-size: 1.05rem !important;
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
}

// Article Footer
.article-footer {
  margin-top: 4rem;
  padding-top: 3rem;
  border-top: 2px solid $light-01;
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
}

// Floating Sidebar
.floating-sidebar {
  @include tablet {
    display: none;
  }
}

.sidebar-sticky {
  position: sticky;
  top: 6rem;
  align-self: flex-start;
}

.sidebar-section {
  background: $white;
  border-radius: 8px;
  margin-bottom: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  overflow: hidden;
  transition: all 0.3s ease;
}

.sidebar-title {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 1.1rem;
  font-weight: 700;
  color: $dark-01;
  padding: 1.25rem 1.5rem;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f8f9fa;
  }

  .sidebar-icon {
    flex-shrink: 0;
    transition: transform 0.3s ease;
    color: $dark-02;
  }
}

.sidebar-section.is-open .sidebar-title .sidebar-icon {
  transform: rotate(90deg);
}

.sidebar-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
  padding: 0 1.5rem;
}

.sidebar-section.is-open .sidebar-content {
  max-height: 1000px;
  padding: 0 1.5rem 1.5rem;
}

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
      color: #666;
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

.sidebar-articles {
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    margin-bottom: 1rem;

    &:last-child {
      margin-bottom: 0;
    }

    a {
      display: flex;
      gap: 1rem;
      text-decoration: none;
      transition: opacity 0.2s;

      &:hover {
        opacity: 0.7;
      }
    }
  }
}

.sidebar-article-thumb {
  width: 80px;
  height: 50px;
  flex-shrink: 0;
  border-radius: 4px;
  overflow: hidden;
  background: $light-01;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
}

.sidebar-article-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.sidebar-article-title {
  color: $dark-01;
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.sidebar-article-date {
  color: #999;
  font-size: 0.8rem;
}

.sidebar-categories {
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    margin-bottom: 0.5rem;

    &:last-child {
      margin-bottom: 0;
    }

    a {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: #666;
      text-decoration: none;
      font-size: 0.95rem;
      padding: 0.5rem 0;
      transition: color 0.2s;

      &:hover {
        color: $green-01;
      }

      span {
        color: #999;
        font-size: 0.85rem;
      }
    }
  }
}

.sidebar-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

// Article Sections
.article-section {
  margin: 4rem 0;
}

// Icon Lists
.icon-list {
  list-style: none;
  padding: 0;
  margin: 2rem 0;

  li {
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;
    align-items: flex-start;

    .list-icon {
      flex-shrink: 0;
      margin-top: 0.25rem;
      color: $green-01;
    }

    .list-content {
      flex: 1;
      font-size: 1.125rem;
      line-height: 1.7;
      color: #333;

      strong {
        color: $dark-01;
        font-weight: 600;
      }
    }
  }

  &.small {
    li {
      margin-bottom: 0.75rem;

      .list-content {
        font-size: 1rem;
      }
    }
  }
}

// Images
.content-image {
  margin: 2.5rem 0;
  border-radius: 8px;
  overflow: hidden;

  img {
    width: 100%;
    height: auto;
    display: block;
  }
}

.content-image-large {
  margin: 4rem -3rem;

  @include mobile {
    margin: 3rem -1.5rem;
  }

  img {
    width: 100%;
    height: auto;
    display: block;
  }

  .image-caption {
    text-align: center;
    font-size: 0.95rem;
    color: #666;
    font-style: italic;
    margin-top: 1rem;
    padding: 0 3rem;

    @include mobile {
      padding: 0 1.5rem;
    }
  }
}

// Quote
.article-quote {
  background: #f8f9fa;
  border-left: 4px solid $green-01;
  padding: 2rem 2rem 2rem 2.5rem;
  margin: 3rem 0;
  font-size: 1.3rem;
  line-height: 1.7;
  font-style: italic;
  color: #333;

  cite {
    display: block;
    margin-top: 1rem;
    font-size: 1rem;
    color: #666;
    font-style: normal;
  }

  @include mobile {
    font-size: 1.15rem;
    padding: 1.5rem 1.5rem 1.5rem 2rem;
  }
}

// Footer Links
.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1rem;
}
</style>
