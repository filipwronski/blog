<template>
  <div class="blog-index">
    <!-- Breadcrumbs -->
    <AppContainer>
      <NavBreadcrumbs
        :items="breadcrumbItems"
        class="breadcrumbs"
      />
    </AppContainer>

    <!-- Hero Header -->
    <AppSection spacing="large">
      <AppContainer max-width="900px">
        <header class="page-header">
          <TypoHeading
            :level="1"
            variant="title-1"
            sans-serif
          >
            Blog
          </TypoHeading>
          <TypoText
            variant="text-1"
            class="page-description"
          >
            Artykuły o programowaniu, technologii i najlepszych praktykach
          </TypoText>
        </header>
      </AppContainer>
    </AppSection>

    <!-- Posts List -->
    <AppSection>
      <AppContainer max-width="900px">
        <div
          v-if="posts && posts.length > 0"
          class="posts-grid"
        >
          <ContentCard
            v-for="post in posts"
            :key="post._path"
            :title="post.title || ''"
            :description="post.description || ''"
            :to="post._path || ''"
            :date="post.date ? formatDate(post.date) : ''"
          />
        </div>

        <div
          v-else
          class="no-posts"
        >
          <TypoText variant="text-2">
            Brak postów do wyświetlenia
          </TypoText>
        </div>
      </AppContainer>
    </AppSection>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Blog - Wszystkie wpisy',
  meta: [{ name: 'description', content: 'Pełna lista wszystkich artykułów blogowych' }],
})

const breadcrumbItems = [
  { label: 'Home', path: '/' },
  { label: 'Blog' },
]

const { data: posts } = await useAsyncData('all-posts', () =>
  queryContent('/blog').sort({ date: -1 }).find(),
)

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('pl-PL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
</script>

<style scoped lang="scss">
@use "@/assets/styles/_variables.scss" as *;
@use "@/assets/styles/_mixins.scss" as *;

.blog-index {
  background: $cream-01;
  min-height: 100vh;
  padding-top: $spacing-page-top-desktop;

  @include mobile {
    padding-top: $spacing-page-top-mobile;
  }
}

.breadcrumbs {
  margin-bottom: 2rem;

  @include mobile {
    margin-bottom: 1.5rem;
  }
}

.page-header {
  text-align: center;

  h1 {
    margin-bottom: 1.5rem;

    @include mobile {
      margin-bottom: 1rem;
    }
  }
}

.page-description {
  color: $dark-02;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
}

.posts-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;

  @include mobile {
    gap: 1.5rem;
  }
}

.no-posts {
  text-align: center;
  padding: 4rem 2rem;
  color: $dark-02;
}
</style>
