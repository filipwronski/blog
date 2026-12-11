<template>
  <div class="test-blog-page">
    <!-- Header -->
    <AppHeader
      logo-src="/logo.svg"
      logo-alt="Test Blog"
      logo-to="/"
    >
      <template #nav>
        <NavMenu>
          <NavLink to="/">
            Home
          </NavLink>
          <NavLink to="/blog">
            Blog
          </NavLink>
          <NavLink to="/test-blog">
            Test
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
      <NavLink to="/test-blog">
        Test
      </NavLink>
      <NavLink to="/about">
        About
      </NavLink>
    </AppMobileMenu>

    <!-- Breadcrumbs -->
    <AppContainer>
      <NavBreadcrumbs
        :items="[
          { label: 'Home', path: '/' },
          { label: 'Test Blog' },
        ]"
        show-home
        separator="/"
      />
    </AppContainer>

    <!-- Hero Jumbo -->
    <ContentJumbo centered>
      <TypoHeading
        :level="1"
        variant="title-1"
      >
        Component Library Test Page
      </TypoHeading>
      <TypoText variant="text-1">
        Kompletna demonstracja wszystkich komponentów z biblioteki Cutmakers Design System
      </TypoText>

      <template #actions>
        <UiButton
          variant="full"
          to="/blog"
        >
          Zobacz Blog
        </UiButton>
        <UiButton
          variant="outline"
          to="/"
        >
          Strona główna
        </UiButton>
      </template>
    </ContentJumbo>

    <!-- Typography Section -->
    <AppSection spacing="large">
      <AppContainer max-width="1200px">
        <TypoHeading
          :level="2"
          variant="title-2"
        >
          Typography Components
        </TypoHeading>

        <AppGrid
          columns="1"
          gap="2rem"
        >
          <!-- Headings -->
          <div>
            <TypoHeading
              :level="1"
              variant="title-1"
            >
              Title 1 - Serif (5rem)
            </TypoHeading>
            <TypoHeading
              :level="1"
              variant="title-1"
              sans-serif
            >
              Title 1 - Sans Serif (5rem)
            </TypoHeading>
            <TypoHeading
              :level="2"
              variant="title-2"
            >
              Title 2 - Główny nagłówek sekcji (4rem)
            </TypoHeading>
            <TypoHeading
              :level="3"
              variant="title-3"
            >
              Title 3 - Podsekcja (1.75rem)
            </TypoHeading>
          </div>

          <!-- Text Variants -->
          <div>
            <TypoText variant="text-1">
              Text 1 - Duży tekst dla leadów i wyróżnień (2.5rem)
            </TypoText>
            <TypoText variant="text-2">
              Text 2 - Standardowy tekst body, idealny dla długich treści (1.25rem)
            </TypoText>
            <TypoText variant="text-3">
              Text 3 - Mały tekst dla meta informacji i dodatkowych detali (1rem)
            </TypoText>
            <TypoText
              variant="text-3"
              as="span"
            >
              Text 3 jako span - inline element
            </TypoText>
          </div>

          <!-- Code -->
          <div>
            <TypoText variant="text-2">
              Kod inline: <TypoCode inline>
                const hello = 'world'
              </TypoCode> w środku tekstu.
            </TypoText>

            <TypoCode
              language="typescript"
              filename="example.ts"
            >
              function greet(name: string): string {
              return `Hello, ${name}!`;
              }

              const message = greet('World');
              console.log(message);
            </TypoCode>

            <TypoCode
              language="vue"
              filename="Component.vue"
            >
              &lt;template&gt;
              &lt;div class="component"&gt;
              &lt;h1&gt;{{ title }}&lt;/h1&gt;
              &lt;/div&gt;
              &lt;/template&gt;

              &lt;script setup&gt;
              const title = ref('Hello Vue!')
              &lt;/script&gt;
            </TypoCode>
          </div>

          <!-- Quote -->
          <div>
            <TypoQuote
              author="Steve Jobs"
              source="Stanford Commencement, 2005"
            >
              Your work is going to fill a large part of your life, and the only way to be truly satisfied is to do what you believe is great work.
            </TypoQuote>

            <TypoQuote author="Alan Kay">
              The best way to predict the future is to invent it.
            </TypoQuote>
          </div>
        </AppGrid>
      </AppContainer>
    </AppSection>

    <!-- Layout Components -->
    <AppSection spacing="default">
      <AppContainer max-width="1200px">
        <TypoHeading
          :level="2"
          variant="title-2"
        >
          Layout Components
        </TypoHeading>

        <div class="component-showcase">
          <TypoHeading
            :level="3"
            variant="title-3"
          >
            AppContainer - Max Width & Padding
          </TypoHeading>

          <TypoText variant="text-3">
            Default container (max-width: 1200px):
          </TypoText>
          <div class="container-demo">
            <AppContainer class="demo-container">
              <TypoText variant="text-3">
                To jest domyślny kontener z max-width: 1200px i padding: 0 1rem
              </TypoText>
            </AppContainer>
          </div>

          <TypoText variant="text-3">
            Container z custom max-width (900px):
          </TypoText>
          <div class="container-demo">
            <AppContainer
              max-width="900px"
              class="demo-container"
            >
              <TypoText variant="text-3">
                Ten kontener ma max-width: 900px
              </TypoText>
            </AppContainer>
          </div>

          <TypoText variant="text-3">
            Container bez paddingu (no-padding):
          </TypoText>
          <div class="container-demo">
            <AppContainer
              no-padding
              class="demo-container-no-padding"
            >
              <TypoText variant="text-3">
                Ten kontener ma noPadding - dotyka krawędzi
              </TypoText>
            </AppContainer>
          </div>

          <TypoText variant="text-3">
            Container jako &lt;article&gt;:
          </TypoText>
          <div class="container-demo">
            <AppContainer
              as="article"
              class="demo-container"
            >
              <TypoText variant="text-3">
                Ten kontener renderuje się jako &lt;article&gt; zamiast &lt;div&gt;
              </TypoText>
            </AppContainer>
          </div>
        </div>
      </AppContainer>
    </AppSection>

    <!-- Grid System -->
    <AppSection>
      <AppContainer max-width="1400px">
        <TypoHeading
          :level="3"
          variant="title-3"
        >
          AppGrid - Responsywny Grid System
        </TypoHeading>

        <!-- Grid examples without showcase padding -->
        <div class="grid-examples">
          <!-- Practical auto-fit grid -->
          <div class="grid-example-item">
            <TypoText variant="text-3">
              1. Auto-fit grid (min 220px - praktyczny przykład):
            </TypoText>
            <TypoText
              variant="text-3"
              as="p"
              style="font-size: 0.85rem; opacity: 0.7; margin: 0.5rem 0 1rem;"
            >
              Automatycznie dopasowuje ilość kolumn do dostępnej szerokości (min 220px na kolumnę)
            </TypoText>
            <AppGrid
              columns="repeat(auto-fit, minmax(220px, 1fr))"
              gap="1.5rem"
              class="grid-demo"
            >
              <div class="grid-item">
                Item 1
              </div>
              <div class="grid-item">
                Item 2
              </div>
              <div class="grid-item">
                Item 3
              </div>
              <div class="grid-item">
                Item 4
              </div>
            </AppGrid>
          </div>

          <!-- Auto-fit grid with smaller min -->
          <div class="grid-example-item">
            <TypoText variant="text-3">
              2. Auto-fit grid (min 180px - więcej kolumn):
            </TypoText>
            <AppGrid
              columns="repeat(auto-fit, minmax(180px, 1fr))"
              gap="1.5rem"
              class="grid-demo"
            >
              <div class="grid-item">
                Auto 1
              </div>
              <div class="grid-item">
                Auto 2
              </div>
              <div class="grid-item">
                Auto 3
              </div>
              <div class="grid-item">
                Auto 4
              </div>
              <div class="grid-item">
                Auto 5
              </div>
              <div class="grid-item">
                Auto 6
              </div>
            </AppGrid>
          </div>

          <!-- 3 columns -->
          <div class="grid-example-item">
            <TypoText variant="text-3">
              3. Fixed 3 kolumny (desktop), 1 kolumna (mobile):
            </TypoText>
            <AppGrid
              :columns="3"
              gap="1.5rem"
              class="grid-demo"
            >
              <div class="grid-item">
                Column 1
              </div>
              <div class="grid-item">
                Column 2
              </div>
              <div class="grid-item">
                Column 3
              </div>
            </AppGrid>
          </div>

          <!-- 4 columns to 2 -->
          <div class="grid-example-item">
            <TypoText variant="text-3">
              4. Fixed 4 kolumny (desktop), 2 kolumny (mobile):
            </TypoText>
            <AppGrid
              :columns="4"
              :mobile-columns="2"
              gap="1rem"
              class="grid-demo"
            >
              <div class="grid-item">
                1
              </div>
              <div class="grid-item">
                2
              </div>
              <div class="grid-item">
                3
              </div>
              <div class="grid-item">
                4
              </div>
            </AppGrid>
          </div>

          <!-- Custom fractional columns -->
          <div class="grid-example-item">
            <TypoText variant="text-3">
              5. Fractional grid (7fr 3fr 2fr desktop, 1fr 1fr mobile):
            </TypoText>
            <AppGrid
              columns="7fr 3fr 2fr"
              mobile-columns="1fr 1fr"
              gap="2rem"
              class="grid-demo"
            >
              <div class="grid-item">
                Main (7fr)
              </div>
              <div class="grid-item">
                Sidebar (3fr)
              </div>
              <div class="grid-item">
                Aside (2fr)
              </div>
            </AppGrid>
          </div>

          <!-- Custom pixel/percentage -->
          <div class="grid-example-item">
            <TypoText variant="text-3">
              6. Mixed units (250px + 1fr - fixed + flexible):
            </TypoText>
            <AppGrid
              columns="250px 1fr"
              mobile-columns="150px 1fr"
              gap="1.5rem"
              class="grid-demo"
            >
              <div class="grid-item">
                Fixed 250px
              </div>
              <div class="grid-item">
                Flex 1fr
              </div>
            </AppGrid>
          </div>

          <!-- Different row/column gaps -->
          <div class="grid-example-item">
            <TypoText variant="text-3">
              7. Custom gaps (row: 2rem, column: 1rem):
            </TypoText>
            <AppGrid
              :columns="3"
              row-gap="2rem"
              column-gap="1rem"
              class="grid-demo"
            >
              <div class="grid-item">
                Item 1
              </div>
              <div class="grid-item">
                Item 2
              </div>
              <div class="grid-item">
                Item 3
              </div>
              <div class="grid-item">
                Item 4
              </div>
              <div class="grid-item">
                Item 5
              </div>
              <div class="grid-item">
                Item 6
              </div>
            </AppGrid>
          </div>
        </div>
      </AppContainer>
    </AppSection>

    <!-- UI Components -->
    <AppSection spacing="large">
      <AppContainer max-width="1200px">
        <TypoHeading
          :level="2"
          variant="title-2"
        >
          UI Components
        </TypoHeading>

        <!-- Buttons -->
        <div class="component-showcase">
          <TypoHeading
            :level="3"
            variant="title-3"
          >
            UiButton - Warianty i rozmiary
          </TypoHeading>

          <div class="button-group">
            <TypoText variant="text-3">
              Variant: full
            </TypoText>
            <div class="buttons">
              <UiButton
                variant="full"
                size="small"
              >
                Small
              </UiButton>
              <UiButton
                variant="full"
                size="default"
              >
                Default
              </UiButton>
              <UiButton
                variant="full"
                size="large"
              >
                Large
              </UiButton>
            </div>
          </div>

          <div class="button-group">
            <TypoText variant="text-3">
              Variant: outline
            </TypoText>
            <div class="buttons">
              <UiButton
                variant="outline"
                size="small"
              >
                Small
              </UiButton>
              <UiButton
                variant="outline"
                size="default"
              >
                Default
              </UiButton>
              <UiButton
                variant="outline"
                size="large"
              >
                Large
              </UiButton>
            </div>
          </div>

          <div class="button-group">
            <TypoText variant="text-3">
              With icons
            </TypoText>
            <div class="buttons">
              <UiButton
                variant="full"
                icon-left="arrow-left"
              >
                Previous
              </UiButton>
              <UiButton
                variant="full"
                icon-right="arrow-right"
              >
                Next
              </UiButton>
              <UiButton
                variant="outline"
                icon-right="arrow-right"
              >
                Learn More
              </UiButton>
            </div>
          </div>

          <div class="button-group">
            <TypoText variant="text-3">
              States
            </TypoText>
            <div class="buttons">
              <UiButton
                variant="full"
                disabled
              >
                Disabled
              </UiButton>
              <UiButton
                variant="full"
                loading
              >
                Loading...
              </UiButton>
              <UiButton
                variant="outline"
                disabled
              >
                Disabled Outline
              </UiButton>
            </div>
          </div>

          <div class="button-group">
            <TypoText variant="text-3">
              As links
            </TypoText>
            <div class="buttons">
              <UiButton
                variant="full"
                to="/blog"
              >
                Internal Link
              </UiButton>
              <UiButton
                variant="outline"
                to="https://example.com"
                external
              >
                External Link
              </UiButton>
            </div>
          </div>
        </div>

        <!-- Links -->
        <div class="component-showcase">
          <TypoHeading
            :level="3"
            variant="title-3"
          >
            UiLink - Stylowane linki
          </TypoHeading>

          <div class="links-demo">
            <UiLink to="/blog">
              Default link
            </UiLink>
            <UiLink
              to="/blog"
              variant="nav"
            >
              Nav link
            </UiLink>
            <UiLink
              to="/privacy"
              variant="footer"
            >
              Footer link
            </UiLink>
            <UiLink
              to="https://example.com"
              external
              show-external-icon
            >
              External link with icon
            </UiLink>
          </div>
        </div>

        <!-- Badges -->
        <div class="component-showcase">
          <TypoHeading
            :level="3"
            variant="title-3"
          >
            UiBadge - Etykiety i tagi
          </TypoHeading>

          <div class="badges-demo">
            <TypoText variant="text-3">
              Variants:
            </TypoText>
            <div class="badges">
              <UiBadge variant="default">
                Default
              </UiBadge>
              <UiBadge variant="green">
                Green
              </UiBadge>
              <UiBadge variant="dark">
                Dark
              </UiBadge>
            </div>

            <TypoText variant="text-3">
              Sizes:
            </TypoText>
            <div class="badges">
              <UiBadge size="small">
                Small
              </UiBadge>
              <UiBadge size="default">
                Default
              </UiBadge>
              <UiBadge size="large">
                Large
              </UiBadge>
            </div>

            <TypoText variant="text-3">
              Clickable:
            </TypoText>
            <div class="badges">
              <UiBadge
                clickable
                @click="handleBadgeClick"
              >
                Click me
              </UiBadge>
              <UiBadge
                variant="green"
                clickable
                @click="handleBadgeClick"
              >
                Clickable Green
              </UiBadge>
            </div>
          </div>
        </div>

        <!-- Icons -->
        <div class="component-showcase">
          <TypoHeading
            :level="3"
            variant="title-3"
          >
            UiIcon - Ikony SVG
          </TypoHeading>

          <div class="icons-demo">
            <div class="icon-item">
              <UiIcon
                name="arrow-right"
                size="24"
              />
              <TypoText variant="text-3">
                arrow-right
              </TypoText>
            </div>
            <div class="icon-item">
              <UiIcon
                name="arrow-left"
                size="24"
              />
              <TypoText variant="text-3">
                arrow-left
              </TypoText>
            </div>
            <div class="icon-item">
              <UiIcon
                name="hamburger"
                size="24"
              />
              <TypoText variant="text-3">
                hamburger
              </TypoText>
            </div>
            <div class="icon-item">
              <UiIcon
                name="close"
                size="32"
                color="#204420"
              />
              <TypoText variant="text-3">
                close (32px, green)
              </TypoText>
            </div>
          </div>
        </div>
      </AppContainer>
    </AppSection>

    <!-- Content Components -->
    <AppSection spacing="large">
      <AppContainer max-width="1200px">
        <TypoHeading
          :level="2"
          variant="title-2"
        >
          Content Components
        </TypoHeading>

        <!-- Content Cards -->
        <div class="component-showcase">
          <TypoHeading
            :level="3"
            variant="title-3"
          >
            ContentCard - Karty dla postów blogowych
          </TypoHeading>

          <AppGrid
            columns="1"
            gap="2rem"
          >
            <!-- Card with all features -->
            <ContentCard
              title="Complete Blog Post Card"
              description="Ta karta zawiera wszystkie możliwe elementy: tytuł, opis, datę, czas czytania i tagi. Idealny przykład pełnej funkcjonalności komponentu."
              to="/blog/example"
              date="2025-01-16"
              :tags="['Vue', 'Nuxt', 'Design']"
              :read-time="5"
            />

            <!-- Card with image -->
            <ContentCard
              title="Card with Image"
              description="Karta z obrazem posiada aspect-ratio 16:9 i automatyczną optymalizację przez NuxtImg."
              image-src="/placeholder-image.jpg"
              image-alt="Example image"
              to="/blog/example"
              date="2025-01-15"
            />

            <!-- Simple card -->
            <ContentCard
              title="Simple Card"
              description="Minimalna karta z tylko tytułem i opisem, bez linku, daty czy tagów."
            />

            <!-- Card with date only -->
            <ContentCard
              title="Card with Date"
              description="Karta z datą publikacji ale bez czasu czytania."
              date="2025-01-14"
              to="/blog/example"
            />
          </AppGrid>
        </div>

        <!-- Service Cards -->
        <div class="component-showcase">
          <TypoHeading
            :level="3"
            variant="title-3"
          >
            ContentServiceCard - Karty usług
          </TypoHeading>

          <AppGrid
            :columns="3"
            :mobile-columns="1"
            gap="2rem"
          >
            <ContentServiceCard
              title="Web Development"
              description="Custom web applications built with modern frameworks"
              image-src="https://placehold.co/600x400/4a5568/ffffff?text=Web+Development"
              to="/services/web-dev"
            />

            <ContentServiceCard
              title="UI/UX Design"
              description="Beautiful and functional user interfaces"
              image-src="https://placehold.co/600x400/6b7280/ffffff?text=UI/UX+Design"
              to="/services/design"
            />

            <ContentServiceCard
              title="Consulting"
              description="Technical consulting and code review services"
              image-src="https://placehold.co/600x400/9ca3af/ffffff?text=Consulting"
              to="/services/consulting"
            />
          </AppGrid>
        </div>
      </AppContainer>
    </AppSection>

    <!-- Book Visit CTA -->
    <ContentBookVisit
      title="Ready to start your project?"
      description="Get in touch with us today and let's build something amazing together"
      primary-button-text="Contact Us"
      primary-button-to="/contact"
      secondary-button-text="View Portfolio"
      secondary-button-to="/portfolio"
    />

    <!-- Custom Book Visit with slots -->
    <AppSection>
      <AppContainer>
        <ContentBookVisit
          title="Custom CTA Section"
          description="Możesz użyć custom przycisków przez slot actions"
        >
          <template #actions>
            <UiButton
              variant="full"
              icon-right="arrow-right"
            >
              Custom Primary
            </UiButton>
            <UiButton variant="outline">
              Custom Secondary
            </UiButton>
            <UiButton variant="outline">
              Third Button
            </UiButton>
          </template>
        </ContentBookVisit>
      </AppContainer>
    </AppSection>

    <!-- Navigation Components -->
    <AppSection spacing="large">
      <AppContainer max-width="1200px">
        <TypoHeading
          :level="2"
          variant="title-2"
        >
          Navigation Components
        </TypoHeading>

        <!-- Nav Menu -->
        <div class="component-showcase">
          <TypoHeading
            :level="3"
            variant="title-3"
          >
            NavMenu - Menu nawigacji
          </TypoHeading>

          <TypoText variant="text-3">
            Horizontal layout (default):
          </TypoText>
          <NavMenu layout="horizontal">
            <NavLink to="/">
              Home
            </NavLink>
            <NavLink to="/blog">
              Blog
            </NavLink>
            <NavLink to="/about">
              About
            </NavLink>
            <NavLink to="/contact">
              Contact
            </NavLink>
          </NavMenu>

          <TypoText variant="text-3">
            Vertical layout:
          </TypoText>
          <NavMenu layout="vertical">
            <NavLink to="/">
              Home
            </NavLink>
            <NavLink to="/blog">
              Blog
            </NavLink>
            <NavLink to="/about">
              About
            </NavLink>
            <NavLink to="/contact">
              Contact
            </NavLink>
          </NavMenu>
        </div>

        <!-- Nav Links -->
        <div class="component-showcase">
          <TypoHeading
            :level="3"
            variant="title-3"
          >
            NavLink - Linki nawigacyjne
          </TypoHeading>

          <div class="nav-links-demo">
            <NavLink to="/">
              Home (active)
            </NavLink>
            <NavLink to="/blog">
              Blog
            </NavLink>
            <NavLink to="/about">
              About
            </NavLink>
            <NavLink
              to="https://example.com"
              external
            >
              External Link
            </NavLink>
            <NavLink
              to="/exact"
              exact
            >
              Exact match only
            </NavLink>
          </div>
        </div>

        <!-- Breadcrumbs -->
        <div class="component-showcase">
          <TypoHeading
            :level="3"
            variant="title-3"
          >
            NavBreadcrumbs - Breadcrumb navigation
          </TypoHeading>

          <TypoText variant="text-3">
            With home icon:
          </TypoText>
          <NavBreadcrumbs
            :items="[
              { label: 'Home', path: '/' },
              { label: 'Blog', path: '/blog' },
              { label: 'Post Title' },
            ]"
            show-home
          />

          <TypoText variant="text-3">
            Without home icon:
          </TypoText>
          <NavBreadcrumbs
            :items="[
              { label: 'Products', path: '/products' },
              { label: 'Category', path: '/products/category' },
              { label: 'Item Name' },
            ]"
            :show-home="false"
          />

          <TypoText variant="text-3">
            Custom separator:
          </TypoText>
          <NavBreadcrumbs
            :items="[
              { label: 'Home', path: '/' },
              { label: 'Docs', path: '/docs' },
              { label: 'Guide' },
            ]"
            separator=">"
          />
        </div>
      </AppContainer>
    </AppSection>

    <!-- Spacing Examples -->
    <AppSection>
      <AppContainer max-width="1200px">
        <TypoHeading
          :level="2"
          variant="title-2"
        >
          AppSection - Spacing Examples
        </TypoHeading>

        <TypoText variant="text-2">
          AppSection kontroluje vertical spacing między sekcjami.
        </TypoText>
      </AppContainer>
    </AppSection>

    <AppSection spacing="none">
      <AppContainer max-width="1200px">
        <div class="spacing-demo">
          spacing="none"
        </div>
      </AppContainer>
    </AppSection>

    <AppSection spacing="small">
      <AppContainer max-width="1200px">
        <div class="spacing-demo">
          spacing="small"
        </div>
      </AppContainer>
    </AppSection>

    <AppSection spacing="default">
      <AppContainer max-width="1200px">
        <div class="spacing-demo">
          spacing="default"
        </div>
      </AppContainer>
    </AppSection>

    <AppSection spacing="large">
      <AppContainer max-width="1200px">
        <div class="spacing-demo">
          spacing="large"
        </div>
      </AppContainer>
    </AppSection>

    <!-- Footer -->
    <AppFooter>
      <template #column-1>
        <TypoHeading
          :level="3"
          variant="title-3"
        >
          About Us
        </TypoHeading>
        <TypoText variant="text-3">
          We create beautiful, functional web experiences using modern technologies and design principles.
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
        </div>
      </template>

      <template #column-3>
        <TypoHeading
          :level="3"
          variant="title-3"
        >
          Legal
        </TypoHeading>
        <div class="footer-links">
          <UiLink
            variant="footer"
            to="/privacy"
          >
            Privacy
          </UiLink>
          <UiLink
            variant="footer"
            to="/terms"
          >
            Terms
          </UiLink>
        </div>
      </template>
    </AppFooter>
  </div>
</template>

<script setup lang="ts">
const isMobileMenuOpen = ref(false)

useHead({
  title: 'Component Test Page',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' },
    { name: 'description', content: 'Complete showcase of the component library elements' },
  ],
})

const handleBadgeClick = () => {
  console.log('Badge clicked!')
}
</script>

<style lang="scss">
  @use "@/assets/styles/_variables.scss" as *;
  @use "@/assets/styles/_mixins.scss" as *;
</style>

<style scoped lang="scss">
.test-blog-page {
  background: $cream-01;
  min-height: 100vh;
  padding-top: 5rem;

  @include mobile {
    padding-top: 4rem;
  }
}

// Container demos
.container-demo {
  margin: 1rem 0 2rem;
  background: rgba($light-01, 0.3);
  padding: 1rem;
  border-radius: $border-radius-image;
}

.demo-container {
  background: $white;
  padding: 1.5rem;
  border-radius: $border-radius-button;
  border: 2px solid $green-01;
  text-align: center;
}

.demo-container-no-padding {
  background: $white;
  padding: 1.5rem; // Visual padding for demo purposes
  border-radius: $border-radius-button;
  border: 2px dashed $green-01;
  text-align: center;
}

// Grid examples container
.grid-examples {
  display: flex;
  flex-direction: column;
  gap: 3rem;
  margin-top: 2rem;
}

.grid-example-item {
  background: $white;
  padding: 2rem;
  border-radius: $border-radius-image;
  border: 1px solid $light-01;
}

// Grid wrapper for full-width demo
.grid-wrapper {
  margin: 1.5rem 0 3rem;
}

// Grid demo
.grid-demo {
  margin: 1rem 0 0;

  .grid-item {
    background: $green-01;
    color: $white;
    padding: 2rem;
    border-radius: $border-radius-button;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 0.5rem;
    font-weight: $font-weight-semibold;
    min-height: 100px;
    text-align: center;

    small {
      font-size: 0.75rem;
      opacity: 0.8;
      font-weight: $font-weight-regular;
    }

    @include mobile {
      padding: 1.5rem;
      min-height: 80px;
      font-size: 0.9rem;
    }
  }
}

// Component showcase
.component-showcase {
  margin: 3rem 0;
  padding: 2rem;
  background: $white;
  border-radius: $border-radius-image;
  border: 1px solid $light-01;

  h3 {
    margin-bottom: 2rem;
  }
}

// Button groups
.button-group {
  margin: 2rem 0;

  .buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin-top: 0.75rem;
  }
}

// Links demo
.links-demo {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: flex-start;
}

// Badges demo
.badges-demo {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  .badges {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-top: 0.5rem;
  }
}

// Icons demo
.icons-demo {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;

  .icon-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
  }
}

// Nav links demo
.nav-links-demo {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: flex-start;
}

// Footer links
.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1rem;
}

// Spacing demo
.spacing-demo {
  background: rgba($green-01, 0.1);
  padding: 2rem;
  border-radius: $border-radius-button;
  text-align: center;
  font-weight: $font-weight-semibold;
  color: $green-01;
  border: 2px dashed $green-01;
}

// Responsive
@include mobile {
  .component-showcase {
    padding: 1.5rem;
  }

  .button-group .buttons {
    flex-direction: column;
    align-items: stretch;

    button, a {
      width: 100%;
    }
  }

  .icons-demo {
    gap: 1.5rem;
  }
}
</style>
