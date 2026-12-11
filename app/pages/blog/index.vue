<template>
  <BlogLayout>
    <BlogContentWrapper
      :breadcrumbs="breadcrumbItems"
      :show-breadcrumbs="true"
      :show-sidebar="true"
    >
      <!-- Header -->
      <header class="blog-header">
        <TypoHeading
          :level="1"
          class="blog-title"
        >
          Blog
        </TypoHeading>
        <TypoText
          variant="text-2"
          class="blog-description"
        >
          Wszystkie artykuły o programowaniu, designie i wydajności ({{ totalPostCount }})
        </TypoText>
      </header>

      <!-- Grid postów -->
      <div
        v-if="posts && posts.length > 0"
        class="posts-grid"
      >
        <ContentCard
          v-for="post in posts"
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
          Brak postów do wyświetlenia.
        </TypoText>
      </div>

      <!-- Sidebar -->
      <template #sidebar>
        <!-- Statystyki bloga -->
        <BlogSidebarSection
          title="Statystyki"
          :default-open="true"
        >
          <BlogStats :stats="statsData" />
        </BlogSidebarSection>

        <!-- Wszystkie kategorie -->
        <BlogSidebarSection
          v-if="categories && categories.length > 0"
          title="Kategorie"
          :default-open="false"
        >
          <BlogCategoryList :categories="categories" />
        </BlogSidebarSection>

        <!-- Ostatnio dodane posty -->
        <BlogSidebarSection
          v-if="recentPosts && recentPosts.length > 0"
          title="Ostatnio dodane"
          :default-open="false"
        >
          <BlogArticleList :articles="recentPosts" />
        </BlogSidebarSection>

        <!-- Popularne tagi -->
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
// Pobieranie wszystkich postów
const { data: posts } = await useAsyncData('all-posts', () =>
  queryCollection('content').where('path', 'LIKE', '/blog/%').order('date', 'DESC').all(),
)

const totalPostCount = computed(() => posts.value?.length || 0)

// Wszystkie kategorie z licznikami
const categories = computed(() => {
  if (!posts.value) return []
  const categoryMap = new Map<string, number>()
  posts.value.forEach((post) => {
    if (post.category) {
      categoryMap.set(post.category, (categoryMap.get(post.category) || 0) + 1)
    }
  })
  return Array.from(categoryMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
})

// Ostatnio dodane posty (top 5)
const recentPosts = computed(() => {
  if (!posts.value) return []
  return posts.value.slice(0, 5)
})

// Popularne tagi (top 10)
const popularTags = computed(() => {
  if (!posts.value) return []
  const tagMap = new Map<string, number>()
  posts.value.forEach((post) => {
    if (post.tags && Array.isArray(post.tags)) {
      post.tags.forEach((tag: string) => {
        tagMap.set(tag, (tagMap.get(tag) || 0) + 1)
      })
    }
  })
  return Array.from(tagMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([tag]) => tag)
})

// Statystyki
const statsData = computed(() => [
  { value: totalPostCount.value, label: 'artykuły' },
  { value: categories.value.length, label: 'kategorie' },
])

// Funkcje pomocnicze
function formatDate(date: string) {
  return new Date(date).toLocaleDateString('pl-PL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// SEO
useSEO({
  title: 'Blog o programowaniu z AI, designie i wydajności',
  description: 'Wszystkie artykuły: programowanie z AI, Nuxt i Vue, design interfejsów oraz wydajność i Core Web Vitals, z działającymi przykładami kodu.',
  type: 'website',
})

// Breadcrumbs
const breadcrumbItems = [
  { label: 'Strona główna', path: '/' },
  { label: 'Blog' },
]
</script>

<style scoped lang="scss">
@use '@/assets/styles/_variables.scss' as *;
@use '@/assets/styles/_mixins.scss' as *;

.blog-header {
  text-align: center;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid $light-01;

  @include mobile {
    margin-bottom: 2rem;
    padding-bottom: 1.5rem;
  }
}

.blog-title {
  font-size: 3rem;
  line-height: 1.2;
  margin-bottom: 1rem;
  color: $dark-01;

  @include mobile {
    font-size: 2rem;
  }

  @include small-mobile {
    font-size: 1.75rem;
  }
}

.blog-description {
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

  @include mobile {
    padding: 3rem 1.5rem;
  }

  @include small-mobile {
    padding: 2rem 1rem;
  }
}
</style>
