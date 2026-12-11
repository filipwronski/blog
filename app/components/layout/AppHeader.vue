<script setup lang="ts">
const site = useSiteConfig()
const isMenuOpen = ref(false)

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}
function closeMenu() {
  isMenuOpen.value = false
}

// Zamknij menu po zmianie trasy i klawiszem Esc
const route = useRoute()
watch(() => route.path, closeMenu)
onMounted(() => {
  const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMenu()
  window.addEventListener('keydown', onKey)
  onUnmounted(() => window.removeEventListener('keydown', onKey))
})
</script>

<template>
  <header class="header">
    <a
      class="skip-to-main"
      href="#main"
    >Przejdź do treści</a>
    <AppContainer max-width="1400px">
      <div class="header__wrapper">
        <NuxtLink
          to="/"
          :title="`${site.name}: strona główna`"
          class="header__logo"
          @click="closeMenu()"
        >
          <span class="header__wordmark">fw<span class="header__slash">/</span>blog</span>
        </NuxtLink>

        <NuxtLink
          class="button-full header__contact"
          to="/blog"
        >
          Blog
        </NuxtLink>

        <button
          class="hamburger"
          :aria-label="isMenuOpen ? 'Zamknij menu' : 'Otwórz menu'"
          :aria-expanded="isMenuOpen"
          aria-controls="main-menu"
          @click="toggleMenu()"
        >
          <img
            src="~/assets/icons/hamburger.svg"
            alt=""
            width="24"
            height="24"
          >
        </button>

        <nav
          id="main-menu"
          class="header__menu"
          :class="{ active: isMenuOpen }"
          aria-label="Główna nawigacja"
        >
          <ul class="menu">
            <li
              v-for="item in site.nav"
              :key="item.to"
            >
              <NuxtLink
                class="menu__link"
                :to="item.to"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
            <li class="menu__cta">
              <UiButton
                class="contact-desktop"
                to="/blog"
              >
                Blog
              </UiButton>
            </li>
          </ul>
        </nav>
      </div>
    </AppContainer>
  </header>
</template>

<style lang="scss">
.hamburger {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
}

.menu {
  display: flex;
  flex-direction: row;
  list-style: none;
  justify-content: flex-end;
  align-items: center;
  min-height: 60px;
  margin: 0;
  padding: 0;

  li {
    padding-left: 30px;
  }

  a,
  a.router-link-active {
    text-decoration: none;
    transition: color var(--dur-fast), border-color var(--dur-fast);
  }

  &__link {
    color: $dark-02;
    font-size: 0.9375rem;
    padding: 0.5rem 0;
    border-bottom: 1px solid transparent;

    &:hover {
      color: $dark-01;
    }

    &.router-link-active,
    &.router-link-exact-active {
      color: $dark-01;
      border-bottom-color: $green-01;
    }
  }
}

.header {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 200;
  width: 100%;
  box-sizing: border-box;
  background-color: rgb(8 8 8 / 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);

  &__menu {
    @include mobile {
      z-index: -1;
    }
  }

  &__logo {
    display: flex;
    width: fit-content;

    &,
    &.router-link-active {
      text-decoration: none;
    }
  }

  &__wordmark {
    font-weight: 700;
    font-size: 1.25rem;
    letter-spacing: -0.03em;
    color: $dark-01;
  }

  &__slash {
    color: $green-01;
  }

  &__wrapper {
    display: grid;
    grid-template-columns: 250px 1fr;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
  }

  &__contact.button-full {
    display: none;
  }
}

@include mobile {
  .hamburger {
    display: flex;
    justify-content: center;
    align-items: center;
    justify-self: flex-end;
    padding: 0.5rem;
    min-width: 44px;
    min-height: 44px;
  }

  .header {
    column-gap: 15px;
    padding: 0.75rem 0;

    &__wrapper {
      padding: 0;
      grid-template-columns: 1fr 88px 48px;
    }

    &__contact {
      &.button-full {
        display: flex;
        max-height: 2.5rem;
      }
    }

    nav {
      display: none;

      &.active {
        display: block;
      }
    }

    .menu {
      background: $cream-01;
      flex-direction: column;
      height: calc(100vh - 60px);
      justify-content: center;
      left: 0;
      margin: 0;
      padding: 0;
      position: fixed;
      bottom: 0;
      width: 100%;
      z-index: 20;
      gap: 1.5rem;

      li {
        padding-left: 0;
        margin: 10px 0;
        font-size: 20px;
      }

      &__link {
        font-size: 1.25rem;
      }
    }

    .menu__cta {
      display: none;
    }
  }
}
</style>
