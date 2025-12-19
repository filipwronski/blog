<template>
  <div class="blog-category-page">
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

    <!-- Breadcrumbs -->
    <AppContainer max-width="1400px">
      <NavBreadcrumbs
        :items="breadcrumbItems"
        show-home
        separator="/"
      />
    </AppContainer>

    <!-- Main Content with Sidebar -->
    <AppSection spacing="large">
      <AppContainer max-width="1400px">
        <div class="article-layout">
          <!-- Main Content -->
          <div class="category-content">
            <!-- Header z nazwą kategorii i licznikiem -->
            <header class="category-header">
              <UiBadge
                variant="default"
                size="large"
              >
                {{ categoryName }}
              </UiBadge>
              <TypoHeading
                :level="1"
                class="category-title"
              >
                {{ categoryName }}
              </TypoHeading>
              <TypoText
                variant="text-2"
                class="category-description"
              >
                {{ categoryPostCount }} {{ categoryPostCount === 1 ? 'artykuł' : 'artykuły' }}
              </TypoText>
            </header>

            <!-- Grid postów -->
            <div
              v-if="categoryPosts && categoryPosts.length > 0"
              class="posts-grid"
            >
              <ContentCard
                v-for="post in categoryPosts"
                :key="post._path"
                :title="post.title || ''"
                :description="post.description || ''"
                :to="post._path || ''"
                :date="post.date ? formatDate(post.date) : ''"
                :tags="post.tags"
                :image-src="post.image"
              />
            </div>

            <!-- Empty state -->
            <div
              v-else
              class="empty-state"
            >
              <TypoText variant="text-2">
                Brak postów w tej kategorii.
              </TypoText>
              <UiButton
                variant="outline"
                to="/blog"
              >
                Wróć do bloga
              </UiButton>
            </div>
          </div>

          <!-- Floating Sidebar -->
          <aside class="floating-sidebar">
            <div class="sidebar-sticky">
              <!-- 1. Licznik postów w kategorii -->
              <div
                class="sidebar-section"
                :class="{ 'is-open': openSection === 'count' }"
              >
                <button
                  class="sidebar-title"
                  @click="toggleSection('count')"
                >
                  <span>W tej kategorii</span>
                  <IconChevronRight class="sidebar-icon" />
                </button>
                <div class="sidebar-content">
                  <div class="category-stats">
                    <div class="stat-item">
                      <span class="stat-number">{{ categoryPostCount }}</span>
                      <span class="stat-label">
                        {{ categoryPostCount === 1 ? 'artykuł' : 'artykuły' }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 2. Inne kategorie -->
              <div
                v-if="otherCategories && otherCategories.length > 0"
                class="sidebar-section"
                :class="{ 'is-open': openSection === 'categories' }"
              >
                <button
                  class="sidebar-title"
                  @click="toggleSection('categories')"
                >
                  <span>Inne kategorie</span>
                  <IconChevronRight class="sidebar-icon" />
                </button>
                <div class="sidebar-content">
                  <ul class="sidebar-categories">
                    <li
                      v-for="cat in otherCategories"
                      :key="cat.name"
                    >
                      <NuxtLink :to="`/blog/category/${slugify(cat.name)}`">
                        {{ cat.name }} <span>({{ cat.count }})</span>
                      </NuxtLink>
                    </li>
                  </ul>
                </div>
              </div>

              <!-- 3. Ostatnio dodane posty -->
              <div
                v-if="recentPosts && recentPosts.length > 0"
                class="sidebar-section"
                :class="{ 'is-open': openSection === 'recent' }"
              >
                <button
                  class="sidebar-title"
                  @click="toggleSection('recent')"
                >
                  <span>Ostatnio dodane</span>
                  <IconChevronRight class="sidebar-icon" />
                </button>
                <div class="sidebar-content">
                  <ul class="sidebar-articles">
                    <li
                      v-for="post in recentPosts"
                      :key="post._path"
                    >
                      <NuxtLink :to="post._path">
                        <div
                          v-if="post.image"
                          class="sidebar-article-thumb"
                        >
                          <img
                            :src="post.image"
                            :alt="post.title"
                          >
                        </div>
                        <div class="sidebar-article-info">
                          <span class="sidebar-article-title">{{ post.title }}</span>
                          <span
                            v-if="post.date"
                            class="sidebar-article-date"
                          >
                            {{ formatDateShort(post.date) }}
                          </span>
                        </div>
                      </NuxtLink>
                    </li>
                  </ul>
                </div>
              </div>

              <!-- 4. Popularne tagi z tej kategorii -->
              <div
                v-if="categoryTags && categoryTags.length > 0"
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
                      v-for="tag in categoryTags"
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
import { slugify, unslugify } from '~/utils/slug'

const route = useRoute()
const isMobileMenuOpen = ref(false)
const openSection = ref('count')

const categorySlug = computed(() => route.params.slug as string)
const categoryName = computed(() => unslugify(categorySlug.value))

// Pobieranie postów z kategorii (case-insensitive)
const { data: categoryPosts } = await useAsyncData(`category-${categorySlug.value}`, () =>
  queryContent('/blog')
    .where({ category: { $regex: new RegExp(`^${categoryName.value}$`, 'i') } })
    .sort({ date: -1 })
    .find(),
)

// Wszystkie posty (dla sidebaru)
const { data: allPosts } = await useAsyncData('all-posts', () => queryContent('/blog').find())

const categoryPostCount = computed(() => categoryPosts.value?.length || 0)

// Inne kategorie (sidebar)
const otherCategories = computed(() => {
  if (!allPosts.value) return []
  const categoryMap = new Map<string, number>()
  allPosts.value.forEach((post) => {
    if (post.category && post.category !== categoryName.value) {
      categoryMap.set(post.category, (categoryMap.get(post.category) || 0) + 1)
    }
  })
  return Array.from(categoryMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
})

// Ostatnio dodane (sidebar)
const recentPosts = computed(() => {
  if (!allPosts.value) return []
  return allPosts.value
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5)
})

// Tagi z tej kategorii (sidebar)
const categoryTags = computed(() => {
  if (!categoryPosts.value) return []
  const tagMap = new Map<string, number>()
  categoryPosts.value.forEach((post) => {
    if (post.tags && Array.isArray(post.tags)) {
      post.tags.forEach((tag: string) => {
        tagMap.set(tag, (tagMap.get(tag) || 0) + 1)
      })
    }
  })
  return Array.from(tagMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([tag]) => tag)
})

// Funkcje pomocnicze
function toggleSection(section: string) {
  openSection.value = openSection.value === section ? '' : section
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('pl-PL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function formatDateShort(date: string) {
  return new Date(date).toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'short',
  })
}

// SEO
useHead({
  title: computed(() => `${categoryName.value} - Blog FW`),
  meta: [
    {
      name: 'description',
      content: computed(
        () =>
          `Wszystkie artykuły z kategorii ${categoryName.value}. ` +
          `${categoryPostCount.value} ${categoryPostCount.value === 1 ? 'artykuł' : 'artykuły'}.`,
      ),
    },
  ],
})

// Breadcrumbs
const breadcrumbItems = computed(() => [
  { label: 'Home', path: '/' },
  { label: 'Blog', path: '/blog' },
  { label: categoryName.value },
])
</script>

<style scoped lang="scss">
@use '@/assets/styles/_variables.scss' as *;
@use '@/assets/styles/_mixins.scss' as *;

.blog-category-page {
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

// Main Category Content
.category-content {
  background: $white;
  padding: 3rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  @include mobile {
    padding: 1.5rem;
  }
}

.category-header {
  text-align: center;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid $light-01;
}

.category-title {
  font-size: 3rem;
  line-height: 1.2;
  margin: 1.5rem 0 1rem;
  color: $dark-01;

  @include mobile {
    font-size: 2rem;
  }
}

.category-description {
  color: $dark-02;
}

.posts-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;

  @include mobile {
    gap: 1.5rem;
  }
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;

  p {
    margin-bottom: 2rem;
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

// Category Stats
.category-stats {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  background: rgba($green-01, 0.05);
  border-radius: 8px;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: $font-weight-extrabold;
  color: $green-01;
  line-height: 1;
}

.stat-label {
  font-size: 0.9rem;
  color: $dark-02;
  margin-top: 0.5rem;
}

// Sidebar Categories
.sidebar-categories {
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

      span {
        color: #999;
        font-size: 0.85rem;
      }
    }
  }
}

// Sidebar Articles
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
  font-size: 0.9rem;
  font-weight: 600;
  color: $dark-01;
  line-height: 1.3;
}

.sidebar-article-date {
  font-size: 0.8rem;
  color: $dark-02;
}

// Sidebar Tags
.sidebar-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

// Footer Links
.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
</style>
