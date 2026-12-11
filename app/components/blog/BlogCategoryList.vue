<template>
  <ul class="blog-category-list">
    <li
      v-for="category in categories"
      :key="category.name"
    >
      <NuxtLink :to="`/blog/category/${slugify(category.name)}`">
        {{ category.name }} <span>({{ category.count }})</span>
      </NuxtLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { slugify } from '~/utils/slug'

interface Category {
  name: string
  count: number
}

interface Props {
  categories: Category[]
}

defineProps<Props>()
</script>

<style scoped lang="scss">
@use '@/assets/styles/_variables.scss' as *;
@use '@/assets/styles/_mixins.scss' as *;

.blog-category-list {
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
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.5rem 0;

      &:hover {
        color: $green-01;
      }

      span {
        color: $text-faint;
        font-size: 0.85rem;
      }

      @include small-mobile {
        font-size: 0.9rem;

        span {
          font-size: 0.8rem;
        }
      }
    }
  }
}
</style>
