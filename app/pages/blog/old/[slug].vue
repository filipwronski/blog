<template>
  <div class="blog-post">
    <article v-if="post">
      <!-- Breadcrumbs -->
      <AppContainer>
        <NavBreadcrumbs
          :items="breadcrumbItems"
          class="breadcrumbs"
        />
      </AppContainer>

      <!-- Hero Header -->
      <AppSection spacing="large">
        <AppContainer>
          <header class="post-header">
            <TypoHeading
              :level="1"
              variant="title-1"
              sans-serif
            >
              {{ post.title }}
            </TypoHeading>

            <div class="post-meta">
              <TypoText
                variant="text-3"
                as="span"
                class="post-date"
              >
                {{ formatDate(post.date) }}
              </TypoText>
            </div>

            <TypoText
              v-if="post.description"
              variant="text-1"
              class="post-description"
            >
              {{ post.description }}
            </TypoText>
          </header>
        </AppContainer>
      </AppSection>

      <!-- Content -->
      <AppSection>
        <AppContainer>
          <div class="post-content">
            <ContentRenderer :value="post" />
          </div>
        </AppContainer>
      </AppSection>

      <!-- Footer Navigation -->
      <AppSection spacing="large">
        <AppContainer>
          <footer class="post-footer">
            <UiButton
              variant="outline"
              to="/blog"
            >
              ← Wszystkie wpisy
            </UiButton>
          </footer>
        </AppContainer>
      </AppSection>
    </article>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { data: post } = await useAsyncData(`blog-${route.params.slug}`, () =>
  queryContent(`/blog/${route.params.slug}`).findOne(),
)

if (!post.value) {
  throw createError({ statusCode: 404, message: 'Post nie został znaleziony' })
}

useHead({
  title: post.value.title,
  meta: [{ name: 'description', content: post.value.description }],
})

const breadcrumbItems = computed(() => [
  { label: 'Home', path: '/' },
  { label: 'Blog', path: '/blog' },
  { label: post.value?.title || '' },
])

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

.blog-post {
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

.post-header {
  text-align: center;

  h1 {
    margin-bottom: 1.5rem;

    @include mobile {
      margin-bottom: 1rem;
    }
  }
}

.post-meta {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;

  @include mobile {
    margin-bottom: 1.5rem;
  }
}

.post-date {
  color: $dark-02;
  opacity: $opacity-secondary-text;
}

.post-description {
  color: $dark-02;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
}

.post-content {
  // Clean, minimal content styles
  // All typography is handled by Prose components

  :deep(h2) {
    margin-top: 3rem;
    margin-bottom: 1.5rem;

    @include mobile {
      margin-top: 2.5rem;
      margin-bottom: 1.25rem;
    }
  }

  :deep(h3) {
    margin-top: 2.5rem;
    margin-bottom: 1.25rem;

    @include mobile {
      margin-top: 2rem;
      margin-bottom: 1rem;
    }
  }

  :deep(ul),
  :deep(ol) {
    margin-bottom: 1.5rem;
  }

  :deep(blockquote) {
    margin: 2.5rem 0;

    @include mobile {
      margin: 2rem 0;
    }
  }
}

.post-footer {
  display: flex;
  justify-content: center;
  padding-top: 3rem;
  margin-top: 3rem;
  border-top: 1px solid $light-01;

  @include mobile {
    padding-top: 2rem;
    margin-top: 2rem;
  }
}
</style>
