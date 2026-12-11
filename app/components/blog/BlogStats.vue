<template>
  <div class="blog-stats">
    <div
      v-for="(stat, index) in stats"
      :key="index"
      class="stat-item"
    >
      <span class="stat-number">{{ stat.value }}</span>
      <span class="stat-label">{{ stat.label }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Stat {
  value: number | string
  label: string
}

interface Props {
  stats: Stat[]
}

defineProps<Props>()
</script>

<style scoped lang="scss">
@use '@/assets/styles/_variables.scss' as *;
@use '@/assets/styles/_mixins.scss' as *;

.blog-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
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
  font-size: 2rem;
  font-weight: $font-weight-extrabold;
  color: $green-01;
  line-height: 1;

  @include small-mobile {
    font-size: 1.75rem;
  }
}

.stat-label {
  font-size: 0.85rem;
  color: $dark-02;
  margin-top: 0.5rem;
  text-align: center;

  @include small-mobile {
    font-size: 0.8rem;
  }
}
</style>
