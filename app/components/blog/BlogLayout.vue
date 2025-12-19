<template>
  <div class="blog-layout-wrapper">
    <!-- Header -->
    <AppHeader
      logo-src="/logo.svg"
      logo-alt="FW Blog"
      logo-to="/"
      max-width="1400px"
    >
      <template #nav>
        <NavMenu>
          <NavLink to="/">
            Home
          </NavLink>
          <NavLink to="/blog">
            Blog
          </NavLink>
          <NavLink
            to="/about"
            external
          >
            About
          </NavLink>
        </NavMenu>
      </template>
      <template #mobile-cta>
        <UiButton
          variant="full"
          to="/contact"
        >
          Contact
        </UiButton>
      </template>
    </AppHeader>

    <!-- Mobile Menu -->
    <AppMobileMenu v-model="isMobileMenuOpen">
      <NavLink to="/">
        Home
      </NavLink>
      <NavLink to="/blog">
        Blog
      </NavLink>
      <NavLink to="/about">
        About
      </NavLink>
    </AppMobileMenu>

    <!-- Main Content -->
    <slot />

    <!-- Footer -->
    <AppFooter max-width="1400px">
      <template #column-1>
        <TypoHeading
          :level="3"
          variant="title-3"
        >
          About FW Blog
        </TypoHeading>
        <TypoText variant="text-3">
          We create beautiful, functional web experiences using modern technologies and design principles. Stay updated with the latest trends in web design and development.
        </TypoText>
      </template>

      <template #column-2>
        <TypoHeading
          :level="3"
          variant="title-3"
        >
          Quick Links
        </TypoHeading>
        <div class="footer-links">
          <UiLink
            variant="footer"
            to="/"
          >
            Home
          </UiLink>
          <UiLink
            variant="footer"
            to="/blog"
          >
            Blog
          </UiLink>
          <UiLink
            variant="footer"
            to="/about"
          >
            About
          </UiLink>
          <UiLink
            variant="footer"
            to="/contact"
          >
            Contact
          </UiLink>
          <UiLink
            variant="footer"
            to="/services"
          >
            Services
          </UiLink>
        </div>
      </template>

      <template #column-3>
        <TypoHeading
          :level="3"
          variant="title-3"
        >
          Categories
        </TypoHeading>
        <div class="footer-links">
          <UiLink
            variant="footer"
            to="/blog/category/design"
          >
            Design
          </UiLink>
          <UiLink
            variant="footer"
            to="/blog/category/programming"
          >
            Programming
          </UiLink>
          <UiLink
            variant="footer"
            to="/blog/category/performance"
          >
            Performance
          </UiLink>
        </div>
      </template>
    </AppFooter>
  </div>
</template>

<script setup lang="ts">
const isMobileMenuOpen = ref(false)
</script>

<style scoped lang="scss">
@use '@/assets/styles/_variables.scss' as *;
@use '@/assets/styles/_mixins.scss' as *;

.blog-layout-wrapper {
  background: $cream-01;
  min-height: 100vh;
  padding-top: 5rem;

  @include mobile {
    padding-top: 4rem;
  }
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1rem;
}
</style>
