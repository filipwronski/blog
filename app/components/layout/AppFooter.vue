<script setup lang="ts">
const site = useSiteConfig()
const year = new Date().getFullYear()
</script>

<template>
  <AppContainer max-width="1400px">
    <footer class="footer">
      <div class="footer__wrapper">
        <div class="footer__brand">
          <NuxtLink
            to="/"
            class="footer__wordmark"
            :title="`${site.name}: strona główna`"
          >
            fw<span class="footer__slash">/</span>blog
          </NuxtLink>
          <p class="text-3 footer__about">
            {{ site.tagline }}. Osobisty blog o technologii i programowaniu z AI: artykuły, eksperymenty i interaktywne demo obok kodu.
          </p>
        </div>

        <nav
          class="footer__col"
          aria-label="Blog"
        >
          <span class="header-1 footer__title">Blog</span>
          <NuxtLink
            v-for="link in site.footer.blog"
            :key="link.to"
            class="footer__link"
            :to="link.to"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>

        <nav
          class="footer__col"
          aria-label="Strona"
        >
          <span class="header-1 footer__title">Strona</span>
          <NuxtLink
            v-for="link in site.footer.site"
            :key="link.to"
            class="footer__link"
            :to="link.to"
            :external="link.to.endsWith('.xml')"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
      </div>

      <p class="footer__legal">
        © {{ year }} {{ site.name }}. Wszystkie prawa zastrzeżone.
      </p>
    </footer>
  </AppContainer>
</template>

<style lang="scss">
.footer {
  margin-top: 6rem;
  padding: 3rem 0 2rem;
  border-top: 1px solid var(--border);

  &__wrapper {
    margin: 0 auto;
    display: grid;
    grid-template-columns: 6fr 3fr 3fr;
    gap: 2rem;

    @include mobile {
      grid-template-columns: 1fr 1fr;
    }
  }

  &__brand {
    display: flex;
    flex-direction: column;
    gap: 1rem;

    @include mobile {
      grid-column: 1 / 3;
    }
  }

  &__wordmark {
    font-weight: 700;
    font-size: 1.5rem;
    letter-spacing: -0.03em;
    color: $dark-01;
    width: fit-content;

    &,
    &.router-link-active {
      text-decoration: none;
    }
  }

  &__slash {
    color: $green-01;
  }

  &__about {
    max-width: 36ch;
    margin: 0;
    color: $dark-02;
  }

  &__col {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  &__title {
    color: $text-faint;
    margin-bottom: 0.5rem;
  }

  &__link {
    color: $dark-02;
    width: fit-content;
    padding: 0.125rem 0;
    transition: color var(--dur-fast);

    &,
    &.router-link-active {
      text-decoration: none;
    }

    &:hover,
    &.router-link-active {
      color: $dark-01;
    }
  }

  &__legal {
    margin: 3rem 0 0;
    font-size: var(--fs-small);
    color: $text-faint;
  }
}
</style>
