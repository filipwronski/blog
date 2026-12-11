<template>
  <BlogLayout>
    <BlogContentWrapper
      :breadcrumbs="breadcrumbItems"
      :show-breadcrumbs="true"
      :show-sidebar="true"
    >
      <!-- Header z nazwą tagu i licznikiem -->
      <header class="tag-header">
        <UiBadge
          variant="green"
          size="large"
        >
          Tag
        </UiBadge>
        <TypoHeading
          :level="1"
          class="tag-title"
        >
          {{ tagName }}
        </TypoHeading>
        <TypoText
          variant="text-2"
          class="tag-description"
        >
          {{ tagPostCount }} {{ tagPostCount === 1 ? 'artykuł' : 'artykuły' }} oznaczone tym tagiem
        </TypoText>
      </header>

      <!-- Grid postów -->
      <div
        v-if="tagPosts && tagPosts.length > 0"
        class="posts-grid"
      >
        <ContentCard
          v-for="post in tagPosts"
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
          Brak postów z tym tagiem.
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
        <!-- Licznik postów z tagiem -->
        <BlogSidebarSection
          title="Z tym tagiem"
          :default-open="true"
        >
          <BlogStats :stats="statsData" />
        </BlogSidebarSection>

        <!-- Powiązane tagi -->
        <BlogSidebarSection
          v-if="relatedTags && relatedTags.length > 0"
          title="Powiązane tagi"
          :default-open="false"
        >
          <BlogTagList :tags="relatedTags" />
        </BlogSidebarSection>

        <!-- Kategorie z tym tagiem -->
        <BlogSidebarSection
          v-if="tagCategories && tagCategories.length > 0"
          title="Kategorie"
          :default-open="false"
        >
          <BlogCategoryList :categories="tagCategories" />
        </BlogSidebarSection>

        <!-- Ostatnio dodane posty -->
        <BlogSidebarSection
          v-if="recentPosts && recentPosts.length > 0"
          title="Ostatnio dodane"
          :default-open="false"
        >
          <BlogArticleList :articles="recentPosts" />
        </BlogSidebarSection>
      </template>
    </BlogContentWrapper>
  </BlogLayout>
</template>

<script setup lang="ts">
import { unslugify } from '~/utils/slug'

const route = useRoute()

const tagSlug = computed(() => route.params.slug as string)
const tagName = computed(() => unslugify(tagSlug.value))

// Pobieranie postów z tagiem (case-insensitive search)
const { data: tagPosts } = await useAsyncData(`tag-${tagSlug.value}`, () =>
  (queryCollection('content').where('path', 'LIKE', '/blog/%').order('date', 'DESC').all()).then(posts =>
    posts.filter(post => post.tags?.some(tag => tag.toLowerCase() === tagName.value.toLowerCase())),
  ),
)

// Wszystkie posty (dla sidebaru)
const { data: allPosts } = await useAsyncData('all-posts', () => queryCollection('content').where('path', 'LIKE', '/blog/%').all())

const tagPostCount = computed(() => tagPosts.value?.length || 0)

// Statystyki
const statsData = computed(() => [
  {
    value: tagPostCount.value,
    label: tagPostCount.value === 1 ? 'artykuł' : 'artykuły',
  },
])

// Powiązane tagi (tagi które występują w postach z aktualnym tagiem)
const relatedTags = computed(() => {
  if (!tagPosts.value) return []
  const tagMap = new Map<string, number>()

  tagPosts.value.forEach((post) => {
    if (post.tags && Array.isArray(post.tags)) {
      post.tags.forEach((tag: string) => {
        if (tag !== tagName.value) {
          // Pomijamy aktualny tag
          tagMap.set(tag, (tagMap.get(tag) || 0) + 1)
        }
      })
    }
  })

  return Array.from(tagMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([tag]) => tag)
})

// Kategorie z postów z tym tagiem
const tagCategories = computed(() => {
  if (!tagPosts.value) return []
  const categoryMap = new Map<string, number>()

  tagPosts.value.forEach((post) => {
    if (post.category) {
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
    title: `Tag ${tagName.value}: wszystkie artykuły`,
    description: `Wszystkie artykuły oznaczone tagiem ${tagName.value}. ${tagPostCount.value} ${tagPostCount.value === 1 ? 'artykuł' : 'artykuły'}.`,
    type: 'website',
  })
})

// Breadcrumbs
const breadcrumbItems = computed(() => [
  { label: 'Strona główna', path: '/' },
  { label: 'Blog', path: '/blog' },
  { label: `Tag: ${tagName.value}` },
])
</script>

<style scoped lang="scss">
@use '@/assets/styles/_variables.scss' as *;
@use '@/assets/styles/_mixins.scss' as *;

.tag-header {
  text-align: center;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid $light-01;

  @include mobile {
    margin-bottom: 2rem;
    padding-bottom: 1.5rem;
  }
}

.tag-title {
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

.tag-description {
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
