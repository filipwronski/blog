<template>
  <ul class="blog-article-list">
    <li
      v-for="article in articles"
      :key="article._path || ''"
    >
      <NuxtLink
        v-if="article._path"
        :to="article._path"
      >
        <div
          v-if="article.image"
          class="article-thumb"
        >
          <img
            :src="article.image"
            :alt="article.title || ''"
          >
        </div>
        <div class="article-info">
          <span class="article-title">{{ article.title || '' }}</span>
          <span
            v-if="article.date"
            class="article-date"
          >
            {{ formatDate(article.date) }}
          </span>
        </div>
      </NuxtLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
interface Article {
  _path?: string
  title?: string
  image?: string
  date?: string
}

interface Props {
  articles: Article[]
}

defineProps<Props>()

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'short',
  })
}
</script>

<style scoped lang="scss">
@use '@/assets/styles/_variables.scss' as *;
@use '@/assets/styles/_mixins.scss' as *;

.blog-article-list {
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

      @include small-mobile {
        gap: 0.75rem;
      }
    }
  }
}

.article-thumb {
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

  @include small-mobile {
    width: 60px;
    height: 40px;
  }
}

.article-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.article-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: $dark-01;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  @include small-mobile {
    font-size: 0.85rem;
  }
}

.article-date {
  font-size: 0.8rem;
  color: $dark-02;

  @include small-mobile {
    font-size: 0.75rem;
  }
}
</style>
