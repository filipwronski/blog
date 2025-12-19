<template>
  <div
    class="sidebar-section"
    :class="{ 'is-open': isOpen }"
  >
    <button
      class="sidebar-title"
      @click="toggle"
    >
      <span>{{ title }}</span>
      <IconChevronRight class="sidebar-icon" />
    </button>
    <div class="sidebar-content">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { IconChevronRight } from '@tabler/icons-vue'

interface Props {
  title: string
  modelValue?: boolean
  defaultOpen?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  defaultOpen: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const isOpen = ref(props.modelValue ?? props.defaultOpen)

watch(() => props.modelValue, (newValue) => {
  if (newValue !== undefined) {
    isOpen.value = newValue
  }
})

const toggle = () => {
  isOpen.value = !isOpen.value
  emit('update:modelValue', isOpen.value)
}
</script>

<style scoped lang="scss">
@use '@/assets/styles/_variables.scss' as *;
@use '@/assets/styles/_mixins.scss' as *;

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

  @include small-mobile {
    font-size: 1rem;
    padding: 1rem 1.25rem;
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

  @include small-mobile {
    padding: 0 1.25rem;
  }
}

.sidebar-section.is-open .sidebar-content {
  max-height: 1000px;
  padding: 0 1.5rem 1.5rem;

  @include small-mobile {
    padding: 0 1.25rem 1.25rem;
  }
}
</style>
