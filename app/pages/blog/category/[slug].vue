<template>
  <BlogLayout>
    <BlogContentWrapper
      :breadcrumbs="breadcrumbItems"
      :show-breadcrumbs="true"
      :show-sidebar="true"
    >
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
          :key="post.path"
          :title="post.title || ''"
          :description="post.description || ''"
          :to="post.path || ''"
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

      <!-- Sidebar -->
      <template #sidebar>
        <!-- Licznik postów w kategorii -->
        <BlogSidebarSection
          title="W tej kategorii"
          :default-open="true"
        >
          <BlogStats :stats="statsData" />
        </BlogSidebarSection>

        <!-- Inne kategorie -->
        <BlogSidebarSection
          v-if="otherCategories && otherCategories.length > 0"
          title="Inne kategorie"
          :default-open="false"
        >
          <BlogCategoryList :categories="otherCategories" />
        </BlogSidebarSection>

        <!-- Ostatnio dodane posty -->
        <BlogSidebarSection
          v-if="recentPosts && recentPosts.length > 0"
          title="Ostatnio dodane"
          :default-open="false"
        >
          <BlogArticleList :articles="recentPosts" />
        </BlogSidebarSection>

        <!-- Popularne tagi z tej kategorii -->
        <BlogSidebarSection
          v-if="categoryTags && categoryTags.length > 0"
          title="Popularne tagi"
          :default-open="false"
        >
          <BlogTagList :tags="categoryTags" />
        </BlogSidebarSection>
      </template>
    </BlogContentWrapper>
  </BlogLayout>
</template>

<script setup lang="ts">
import { unslugify } from '~/utils/slug'

const route = useRoute()

const categorySlug = computed(() => route.params.slug as string)
const categoryName = computed(() => unslugify(categorySlug.value))

// Pobieranie postów z kategorii (case-insensitive)
const { data: categoryPosts } = await useAsyncData(`category-${categorySlug.value}`, () =>
  (queryCollection('content').where('path', 'LIKE', '/blog/%').order('date', 'DESC').all()).then(posts =>
    posts.filter(post => post.category?.toLowerCase() === categoryName.value.toLowerCase()),
  ),
)

// Wszystkie posty (dla sidebaru)
const { data: allPosts } = await useAsyncData('all-posts', () => queryCollection('content').where('path', 'LIKE', '/blog/%').all())

const categoryPostCount = computed(() => categoryPosts.value?.length || 0)

// Statystyki
const statsData = computed(() => [
  {
    value: categoryPostCount.value,
    label: categoryPostCount.value === 1 ? 'artykuł' : 'artykuły',
  },
])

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
function formatDate(date: string) {
  return new Date(date).toLocaleDateString('pl-PL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// SEO
watchEffect(() => {
  useSEO({
    title: `${categoryName.value}: artykuły i poradniki`,
    description: `Wszystkie artykuły z kategorii ${categoryName.value}. ${categoryPostCount.value} ${categoryPostCount.value === 1 ? 'artykuł' : 'artykuły'}.`,
    type: 'website',
  })
})

// Breadcrumbs
const breadcrumbItems = computed(() => [
  { label: 'Strona główna', path: '/' },
  { label: 'Blog', path: '/blog' },
  { label: categoryName.value },
])
</script>

<style scoped lang="scss">
@use '@/assets/styles/_variables.scss' as *;
@use '@/assets/styles/_mixins.scss' as *;

.category-header {
  text-align: center;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid $light-01;

  @include mobile {
    margin-bottom: 2rem;
    padding-bottom: 1.5rem;
  }
}

.category-title {
  font-size: 3rem;
  line-height: 1.2;
  margin: 1.5rem 0 1rem;
  color: $dark-01;

  @include mobile {
    font-size: 2rem;
    margin: 1rem 0 0.75rem;
  }

  @include small-mobile {
    font-size: 1.75rem;
  }
}

.category-description {
  color: $dark-02;

  @include small-mobile {
    font-size: 0.95rem;
  }
}

.posts-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;

  @include mobile {
    gap: 1.5rem;
  }

  @include small-mobile {
    gap: 1.25rem;
  }
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;

  p {
    margin-bottom: 2rem;
  }

  @include mobile {
    padding: 3rem 1.5rem;
  }

  @include small-mobile {
    padding: 2rem 1rem;
  }
}
</style>
