<template>
  <header class="header">
    <AppContainer max-width="1400px">
      <div class="header__wrapper">
        <NuxtLink
          to="/"
          title="Strona główna"
          class="header__logo"
          @click="closeMenu()"
        >
          <img
            src="/logo.svg"
            alt="Logo Cutmakers"
            class="logo"
            width="216"
            height="24"
          >
        </NuxtLink>

        <NuxtLink
          class="button-full header__contact"
          to="/kontakt/"
        >
          Kontakt
        </NuxtLink>

        <button
          class="hamburger"
          aria-label="Otwórz menu"
          @click="toggleMenu()"
        >
          <img
            src="~/assets/icons/hamburger.svg"
            alt="Otwórz menu"
            width="24"
            height="24"
          >
        </button>
        <nav
          class="header__menu"
          :class="{ active: isMenuOpen }"
        >
          <div class="menu">
            <li
              @click="closeMenu()"
            >
              <NuxtLink
                class="menu__link"
                to="/uslugi/"
              >
                Usługi
              </NuxtLink>
            </li>
            <li
              @click="closeMenu()"
            >
              <NuxtLink
                class="menu__link"
                to="/nasze-prace/"
              >
                Nasze prace
              </NuxtLink>
            </li>
            <li
              @click="closeMenu()"
            >
              <NuxtLink
                class="menu__link"
                to="/cennik/"
              >
                Cennik
              </NuxtLink>
            </li>
            <li
              @click="closeMenu()"
            >
              <NuxtLink
                class="menu__link"
                to="/kariera/"
              >
                Pracuj z nami
              </NuxtLink>
            </li>
            <li
              @click="closeMenu()"
            >
              <UiButton
                class="contact-desktop"
                to="/kontakt/"
              >
                Kontakt
              </UiButton>
            </li>
          </div>
        </nav>
      </div>
    </AppContainer>
  </header>
</template>

<script setup lang="ts">
const isMenuOpen = ref(false)

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}
function closeMenu() {
  isMenuOpen.value = false
}
</script>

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
      &__link {
          color: $dark-01;
      }
      li {
          padding-left: 30px;
      }
      a {
          text-decoration: none;
          transition: all .3s;
          &:hover {
              opacity: .6;
          }
          &.router-link-active {
              text-decoration: underline;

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
      background-color: $cream-01;

      &__menu {
          @include mobile {
              z-index: -1;
          }
      }

      &__logo {
          display: flex;
          width: fit-content;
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
          padding: 0;
          svg {
              width: 24px;
              height: 24px;
          }
      }
      .header {
          column-gap: 15px;
          padding: .75rem 0;

          &__wrapper {
              padding: 0;
              grid-template-columns: 1fr 105px 48px;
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
          }
          .logo {
              width: 144px;
              height: 16px;
              max-width: 13.5rem;

          }

          .contact-desktop {
              display: none;;
          }
      }
  }
  </style>
