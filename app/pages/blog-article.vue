<template>
  <div class="blog-article-page">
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

    <!-- Main Content with Sidebar -->
    <AppSection spacing="large">
      <!-- Breadcrumbs -->
      <AppContainer max-width="1400px">
        <NavBreadcrumbs
          :items="[
            { label: 'Home', path: '/' },
            { label: 'Landing Pages', path: '/category/landing-pages' },
            { label: '18 Best Blog Designs You Need To See In 2025' },
          ]"
          show-home
          separator="/"
        />
      </AppContainer>

      <AppContainer max-width="1400px">
        <div class="article-layout">
          <!-- Main Article Content -->
          <article class="article-content">
            <!-- Category Badge -->
            <div class="category-badge">
              <UiBadge
                variant="default"
                size="default"
              >
                Landing Pages
              </UiBadge>
            </div>

            <!-- Article Header -->
            <TypoHeading
              :level="1"
              class="article-title"
            >
              18 Best Blog Designs You Need To See In 2025
            </TypoHeading>

            <!-- Meta Information -->
            <div class="article-meta">
              <span class="meta-item">Last Updated: March 4, 2025</span>
              <span class="meta-separator">by</span>
              <span class="meta-item">Editorial Team</span>
              <span class="meta-separator">|</span>
              <span class="meta-item">Reviewed by: James Dyson</span>
            </div>

            <!-- Featured Image -->
            <div class="featured-image">
              <img
                src="https://placehold.co/1200x600/e8f5e8/2d5f2d?text=Best+Blog+Designs+2025"
                alt="18 Best Blog Designs You Need To See In 2025"
              >
            </div>

            <!-- Introduction -->
            <div class="article-intro">
              <p>Thinking of reinventing your blog and looking for new blog design ideas in 2025?</p>
              <p>The best blog designs are a mix of beautiful design and functionality so readers stay engaged and can navigate with ease.</p>
              <p>In this post, we'll share 18 of the best blog designs we've been following in 2025.</p>
              <p>From minimalist to bold, these trends will inspire your next website refresh and show you how to create a user focussed experience that increases engagement.</p>
            </div>

            <!-- Table of Contents -->
            <div class="table-of-contents">
              <h2>Table of contents</h2>
              <ul class="toc-list">
                <li>
                  <IconChevronRight
                    size="16"
                    stroke="2"
                  />
                  <a href="#what-makes-great-blog">What Makes a Great Blog Design?</a>
                </li>
                <li>
                  <IconChevronRight
                    size="16"
                    stroke="2"
                  />
                  <a href="#minimalist-approach">The Minimalist Approach</a>
                </li>
                <li>
                  <IconChevronRight
                    size="16"
                    stroke="2"
                  />
                  <a href="#bold-typography">Bold Typography Trends</a>
                </li>
                <li>
                  <IconChevronRight
                    size="16"
                    stroke="2"
                  />
                  <a href="#visual-storytelling">Visual Storytelling</a>
                </li>
                <li>
                  <IconChevronRight
                    size="16"
                    stroke="2"
                  />
                  <a href="#top-18-designs">18 Best Blog Designs</a>
                </li>
              </ul>
            </div>

            <!-- Section 1 -->
            <section
              id="what-makes-great-blog"
              class="article-section"
            >
              <h2>What Makes a Great Blog Design?</h2>
              <p>A great blog design balances aesthetics with functionality. It's not just about looking good – it's about creating an experience that keeps readers engaged and coming back for more.</p>

              <p>Here are the key elements that define exceptional blog design in 2025:</p>

              <ul class="icon-list">
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Clear Typography:</strong> Readable fonts with proper hierarchy make content easy to scan and digest
                  </div>
                </li>
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Whitespace Usage:</strong> Generous spacing prevents overwhelm and guides the eye naturally through content
                  </div>
                </li>
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Visual Hierarchy:</strong> Strategic use of size, color, and placement to emphasize important information
                  </div>
                </li>
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Mobile Responsiveness:</strong> Seamless experience across all devices with touch-friendly navigation
                  </div>
                </li>
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Fast Loading Times:</strong> Optimized images and clean code ensure readers don't bounce before content loads
                  </div>
                </li>
              </ul>

              <div class="content-image">
                <img
                  src="https://placehold.co/1000x500/f0f4f8/3d5a80?text=Great+Blog+Design+Elements"
                  alt="Elements of great blog design"
                >
              </div>

              <p>The best blog designs in 2025 understand that readers have limited attention spans. They prioritize content discoverability through intuitive navigation, related post suggestions, and clear calls-to-action.</p>
            </section>

            <!-- Section 2 -->
            <section
              id="minimalist-approach"
              class="article-section"
            >
              <h2>The Minimalist Approach</h2>
              <p>Minimalism continues to dominate blog design trends in 2025. This approach strips away unnecessary elements, focusing readers' attention on what truly matters: your content.</p>

              <blockquote class="article-quote">
                "Simplicity is the ultimate sophistication. In blog design, less is often more."
                <cite>— Design principle adopted by leading blogs</cite>
              </blockquote>

              <p>Key characteristics of minimalist blog design include:</p>

              <ul class="icon-list">
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Limited Color Palette:</strong> Using 2-3 primary colors creates visual cohesion and reduces distraction
                  </div>
                </li>
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Clean Layouts:</strong> Grid-based designs with ample whitespace allow content to breathe
                  </div>
                </li>
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Simple Navigation:</strong> Streamlined menus with only essential links prevent decision paralysis
                  </div>
                </li>
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Focused Content:</strong> Each page has a single, clear purpose without competing elements
                  </div>
                </li>
              </ul>
            </section>

            <!-- Section 3 -->
            <section
              id="bold-typography"
              class="article-section"
            >
              <h2>Bold Typography Trends</h2>
              <p>Typography has evolved from a supporting role to a star player in modern blog design. In 2025, we're seeing blogs use typography as a primary design element that creates personality and impact.</p>

              <p>Here's how leading blogs are using typography creatively:</p>

              <ul class="icon-list">
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Oversized Headlines:</strong> Extra-large titles (80px+) create immediate visual impact and establish hierarchy
                  </div>
                </li>
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Font Pairing:</strong> Combining serif headlines with sans-serif body text adds visual interest
                  </div>
                </li>
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Variable Fonts:</strong> Dynamic typography that adjusts weight and width for different contexts
                  </div>
                </li>
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Kinetic Typography:</strong> Subtle animations on scroll that bring text to life without distraction
                  </div>
                </li>
              </ul>

              <div class="content-image">
                <img
                  src="https://placehold.co/1000x500/fef3e2/8b6914?text=Typography+Trends+2025"
                  alt="Typography trends in blog design"
                >
              </div>
            </section>

            <!-- Section 4 -->
            <section
              id="visual-storytelling"
              class="article-section"
            >
              <h2>Visual Storytelling</h2>
              <p>The most engaging blogs in 2025 don't just tell stories with words – they use visuals to create immersive experiences that resonate with readers on an emotional level.</p>

              <ul class="icon-list">
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Hero Images:</strong> Full-width, high-quality images that immediately set the tone and context
                  </div>
                </li>
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Infographics:</strong> Data visualization that makes complex information digestible and shareable
                  </div>
                </li>
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Custom Illustrations:</strong> Unique artwork that reinforces brand identity and breaks up text
                  </div>
                </li>
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Video Integration:</strong> Embedded videos that complement written content and increase time on page
                  </div>
                </li>
                <li>
                  <IconCircleCheck
                    size="20"
                    stroke="2"
                    class="list-icon"
                  />
                  <div class="list-content">
                    <strong>Interactive Elements:</strong> Scrollytelling, parallax effects, and interactive graphics that engage readers
                  </div>
                </li>
              </ul>
            </section>

            <!-- Section 5 - Main List -->
            <section
              id="top-18-designs"
              class="article-section"
            >
              <h2>18 Best Blog Designs of 2025</h2>
              <p>Now let's dive into our curated list of the 18 best blog designs that are setting the standard in 2025. Each example demonstrates unique approaches to solving common design challenges.</p>

              <!-- Blog Design Examples -->
              <div class="blog-examples">
                <div class="blog-example">
                  <div class="example-header">
                    <div class="example-number">
                      1
                    </div>
                    <h3>The Minimalist Magazine</h3>
                  </div>
                  <div class="example-image">
                    <img
                      src="https://placehold.co/800x450/e8f5e9/1b5e20?text=Minimalist+Magazine"
                      alt="The Minimalist Magazine"
                    >
                  </div>
                  <p>A perfect example of less-is-more philosophy, using generous whitespace and a limited color palette to let content shine. Features a clean grid layout with beautiful typography.</p>
                  <ul class="icon-list small">
                    <li>
                      <IconCircleCheck
                        size="16"
                        stroke="2"
                        class="list-icon"
                      />
                      <div class="list-content">
                        Generous whitespace creates breathing room
                      </div>
                    </li>
                    <li>
                      <IconCircleCheck
                        size="16"
                        stroke="2"
                        class="list-icon"
                      />
                      <div class="list-content">
                        Serif typography for elegance
                      </div>
                    </li>
                    <li>
                      <IconCircleCheck
                        size="16"
                        stroke="2"
                        class="list-icon"
                      />
                      <div class="list-content">
                        Grid-based layout for consistency
                      </div>
                    </li>
                  </ul>
                </div>

                <div class="blog-example">
                  <div class="example-header">
                    <div class="example-number">
                      2
                    </div>
                    <h3>Bold & Colorful</h3>
                  </div>
                  <div class="example-image">
                    <img
                      src="https://placehold.co/800x450/fff3e0/e65100?text=Bold+%26+Colorful"
                      alt="Bold & Colorful"
                    >
                  </div>
                  <p>Breaking the minimalist mold, this blog uses vibrant colors and playful typography to create an energetic, memorable brand experience that stands out.</p>
                  <ul class="icon-list small">
                    <li>
                      <IconCircleCheck
                        size="16"
                        stroke="2"
                        class="list-icon"
                      />
                      <div class="list-content">
                        Vibrant color blocking
                      </div>
                    </li>
                    <li>
                      <IconCircleCheck
                        size="16"
                        stroke="2"
                        class="list-icon"
                      />
                      <div class="list-content">
                        Playful typography choices
                      </div>
                    </li>
                    <li>
                      <IconCircleCheck
                        size="16"
                        stroke="2"
                        class="list-icon"
                      />
                      <div class="list-content">
                        Strong brand personality
                      </div>
                    </li>
                  </ul>
                </div>

                <div class="blog-example">
                  <div class="example-header">
                    <div class="example-number">
                      3
                    </div>
                    <h3>Dark Mode First</h3>
                  </div>
                  <div class="example-image">
                    <img
                      src="https://placehold.co/800x450/263238/eceff1?text=Dark+Mode+First"
                      alt="Dark Mode First"
                    >
                  </div>
                  <p>Designed with dark mode as the primary experience, this blog reduces eye strain while creating a sophisticated, modern aesthetic that appeals to tech-savvy readers.</p>
                  <ul class="icon-list small">
                    <li>
                      <IconCircleCheck
                        size="16"
                        stroke="2"
                        class="list-icon"
                      />
                      <div class="list-content">
                        Reduced eye strain for readers
                      </div>
                    </li>
                    <li>
                      <IconCircleCheck
                        size="16"
                        stroke="2"
                        class="list-icon"
                      />
                      <div class="list-content">
                        Modern, sophisticated aesthetic
                      </div>
                    </li>
                    <li>
                      <IconCircleCheck
                        size="16"
                        stroke="2"
                        class="list-icon"
                      />
                      <div class="list-content">
                        Strategic use of accent colors
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div class="blog-examples">
                <div class="blog-example">
                  <div class="example-header">
                    <div class="example-number">
                      4
                    </div>
                    <h3>The Story-Driven Layout</h3>
                  </div>
                  <div class="example-image">
                    <img
                      src="https://placehold.co/800x450/fce4ec/880e4f?text=Story-Driven+Layout"
                      alt="Story-Driven Layout"
                    >
                  </div>
                  <p>This design prioritizes narrative flow with full-screen sections, parallax scrolling, and seamless transitions that guide readers through content like chapters in a book.</p>
                </div>

                <div class="blog-example">
                  <div class="example-header">
                    <div class="example-number">
                      5
                    </div>
                    <h3>Magazine-Style Grid</h3>
                  </div>
                  <div class="example-image">
                    <img
                      src="https://placehold.co/800x450/f3e5f5/4a148c?text=Magazine-Style+Grid"
                      alt="Magazine-Style Grid"
                    >
                  </div>
                  <p>Inspired by print magazines, this layout uses a dynamic grid system with varying card sizes to create visual interest and hierarchy on the homepage.</p>
                </div>

                <div class="blog-example">
                  <div class="example-header">
                    <div class="example-number">
                      6
                    </div>
                    <h3>Brutalist Approach</h3>
                  </div>
                  <div class="example-image">
                    <img
                      src="https://placehold.co/800x450/fffde7/f57f17?text=Brutalist+Approach"
                      alt="Brutalist Approach"
                    >
                  </div>
                  <p>Raw, unpolished aesthetics with bold typography and unconventional layouts. This anti-design approach creates a memorable, rebellious brand identity.</p>
                </div>
              </div>
            </section>

            <!-- Conclusion -->
            <section class="article-section">
              <h2>Conclusion</h2>
              <p>The best blog designs of 2025 share common threads: they prioritize user experience, embrace bold creative choices, and understand that design serves the content, not the other way around.</p>

              <p>Whether you're drawn to minimalism or maximalism, dark mode or bright colors, the key is consistency and intentionality in your design choices.</p>

              <p>Use these examples as inspiration for your own blog redesign, but remember to stay true to your brand identity and audience needs.</p>
            </section>

            <!-- Call to Action -->
            <div class="article-cta">
              <h3>Ready to redesign your blog?</h3>
              <p>Get in touch with our design team to create a stunning, conversion-focused blog that stands out in 2025.</p>
              <UiButton
                variant="full"
                size="large"
              >
                Start Your Project
              </UiButton>
            </div>

            <!-- Article Footer -->
            <div class="article-footer">
              <div class="article-tags">
                <span class="tags-label">Tags:</span>
                <UiBadge variant="default">
                  Web Design
                </UiBadge>
                <UiBadge variant="default">
                  Blog Design
                </UiBadge>
                <UiBadge variant="default">
                  UI/UX
                </UiBadge>
                <UiBadge variant="default">
                  2025 Trends
                </UiBadge>
              </div>

              <div class="article-share">
                <span class="share-label">Share this article:</span>
                <div class="share-buttons">
                  <UiButton
                    variant="outline"
                    size="small"
                  >
                    Twitter
                  </UiButton>
                  <UiButton
                    variant="outline"
                    size="small"
                  >
                    LinkedIn
                  </UiButton>
                  <UiButton
                    variant="outline"
                    size="small"
                  >
                    Facebook
                  </UiButton>
                </div>
              </div>
            </div>
          </article>

          <!-- Floating Sidebar -->
          <aside class="floating-sidebar">
            <div class="sidebar-sticky">
              <!-- Quick Navigation -->
              <div
                class="sidebar-section"
                :class="{ 'is-open': openSection === 'on-this-page' }"
              >
                <button
                  class="sidebar-title"
                  @click="toggleSection('on-this-page')"
                >
                  <span>Na tej stronie</span>
                  <IconChevronRight class="sidebar-icon" />
                </button>
                <div class="sidebar-content">
                  <ul class="sidebar-links">
                    <li><a href="#what-makes-great-blog">What Makes a Great Blog Design?</a></li>
                    <li><a href="#minimalist-approach">The Minimalist Approach</a></li>
                    <li><a href="#bold-typography">Bold Typography Trends</a></li>
                    <li><a href="#visual-storytelling">Visual Storytelling</a></li>
                    <li><a href="#top-18-designs">18 Best Blog Designs</a></li>
                  </ul>
                </div>
              </div>

              <!-- Related Articles -->
              <div
                class="sidebar-section"
                :class="{ 'is-open': openSection === 'related' }"
              >
                <button
                  class="sidebar-title"
                  @click="toggleSection('related')"
                >
                  <span>Powiązane artykuły</span>
                  <IconChevronRight class="sidebar-icon" />
                </button>
                <div class="sidebar-content">
                  <ul class="sidebar-articles">
                    <li>
                      <a href="#">
                        <div class="sidebar-article-thumb">
                          <img
                            src="https://placehold.co/100x60/9ca3af/ffffff?text=Article"
                            alt=""
                          >
                        </div>
                        <div class="sidebar-article-info">
                          <span class="sidebar-article-title">10 Web Design Trends for 2025</span>
                          <span class="sidebar-article-date">Mar 1, 2025</span>
                        </div>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <div class="sidebar-article-thumb">
                          <img
                            src="https://placehold.co/100x60/9ca3af/ffffff?text=Article"
                            alt=""
                          >
                        </div>
                        <div class="sidebar-article-info">
                          <span class="sidebar-article-title">Typography Best Practices</span>
                          <span class="sidebar-article-date">Feb 28, 2025</span>
                        </div>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <div class="sidebar-article-thumb">
                          <img
                            src="https://placehold.co/100x60/9ca3af/ffffff?text=Article"
                            alt=""
                          >
                        </div>
                        <div class="sidebar-article-info">
                          <span class="sidebar-article-title">Creating Engaging Content</span>
                          <span class="sidebar-article-date">Feb 25, 2025</span>
                        </div>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <!-- Categories -->
              <div
                class="sidebar-section"
                :class="{ 'is-open': openSection === 'categories' }"
              >
                <button
                  class="sidebar-title"
                  @click="toggleSection('categories')"
                >
                  <span>Kategorie</span>
                  <IconChevronRight class="sidebar-icon" />
                </button>
                <div class="sidebar-content">
                  <ul class="sidebar-categories">
                    <li><a href="#">Design <span>(24)</span></a></li>
                    <li><a href="#">Development <span>(18)</span></a></li>
                    <li><a href="#">Marketing <span>(15)</span></a></li>
                    <li><a href="#">Business <span>(12)</span></a></li>
                    <li><a href="#">Technology <span>(20)</span></a></li>
                  </ul>
                </div>
              </div>

              <!-- Popular Tags -->
              <div
                class="sidebar-section"
                :class="{ 'is-open': openSection === 'tags' }"
              >
                <button
                  class="sidebar-title"
                  @click="toggleSection('tags')"
                >
                  <span>Popularne tagi</span>
                  <IconChevronRight class="sidebar-icon" />
                </button>
                <div class="sidebar-content">
                  <div class="sidebar-tags">
                    <UiBadge
                      variant="default"
                      size="small"
                      clickable
                    >
                      Web Design
                    </UiBadge>
                    <UiBadge
                      variant="default"
                      size="small"
                      clickable
                    >
                      UI/UX
                    </UiBadge>
                    <UiBadge
                      variant="default"
                      size="small"
                      clickable
                    >
                      CSS
                    </UiBadge>
                    <UiBadge
                      variant="default"
                      size="small"
                      clickable
                    >
                      JavaScript
                    </UiBadge>
                    <UiBadge
                      variant="default"
                      size="small"
                      clickable
                    >
                      React
                    </UiBadge>
                    <UiBadge
                      variant="default"
                      size="small"
                      clickable
                    >
                      Vue.js
                    </UiBadge>
                    <UiBadge
                      variant="default"
                      size="small"
                      clickable
                    >
                      Typography
                    </UiBadge>
                    <UiBadge
                      variant="default"
                      size="small"
                      clickable
                    >
                      Responsive
                    </UiBadge>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </AppContainer>
    </AppSection>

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
            to="/category/design"
          >
            Design
          </UiLink>
          <UiLink
            variant="footer"
            to="/category/development"
          >
            Development
          </UiLink>
          <UiLink
            variant="footer"
            to="/category/marketing"
          >
            Marketing
          </UiLink>
          <UiLink
            variant="footer"
            to="/category/business"
          >
            Business
          </UiLink>
        </div>
      </template>
    </AppFooter>
  </div>
</template>

<script setup lang="ts">
import { IconChevronRight, IconCircleCheck } from '@tabler/icons-vue'

const isMobileMenuOpen = ref(false)
const openSection = ref('on-this-page')

const toggleSection = (section: string) => {
  openSection.value = openSection.value === section ? '' : section
}

useHead({
  title: '18 Best Blog Designs You Need To See In 2025',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' },
    { name: 'description', content: 'Discover the 18 best blog designs of 2025. From minimalist to bold, these trends will inspire your next website refresh.' },
  ],
})
</script>

<style scoped lang="scss">
@use "@/assets/styles/_variables.scss" as *;
@use "@/assets/styles/_mixins.scss" as *;

.blog-article-page {
  background: $cream-01;
  min-height: 100vh;
  padding-top: 5rem;

  @include mobile {
    padding-top: 4rem;
  }
}

.article-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 4rem;

  @include tablet {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

// Main Article Content
.article-content {
  background: $white;
  padding: 3rem;
  border-radius: 12px;
  box-shadow: none;

  @include mobile {
    padding: 1.5rem;
  }
}

.category-badge {
  margin-bottom: 1.5rem;
}

.article-title {
  font-size: 3rem;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  color: $dark-01;

  @include mobile {
    font-size: 2rem;
  }
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: 0.95rem;
  color: $dark-02;
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid $light-01;

  .meta-item {
    font-weight: 500;
  }

  .meta-separator {
    color: $text-faint;
  }
}

.featured-image {
  margin: 2rem 0 3rem;
  border-radius: 8px;
  overflow: hidden;

  img {
    width: 100%;
    height: auto;
    display: block;
  }
}

.article-intro {
  font-size: 1.25rem;
  line-height: 1.8;
  color: $dark-01;
  margin-bottom: 3rem;

  p {
    margin-bottom: 1rem;
  }

  @include mobile {
    font-size: 1.1rem;
  }
}

// Table of Contents
.table-of-contents {
  background: $surface-2;
  padding: 2rem;
  border-radius: 8px;
  margin: 3rem 0;
  border-left: 4px solid $green-01;

  h2 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: $dark-01;
  }

  .toc-list {
    list-style: none;
    padding: 0;
    margin: 0;

    li {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 0.75rem;

      &:last-child {
        margin-bottom: 0;
      }

      a {
        color: $dark-01;
        text-decoration: none;
        font-size: 1.05rem;
        transition: color 0.2s;

        &:hover {
          color: $green-01;
        }
      }
    }
  }
}

// Article Sections
.article-section {
  margin: 4rem 0;

  h2 {
    font-size: 2.25rem;
    line-height: 1.3;
    margin-bottom: 1.5rem;
    color: $dark-01;

    @include mobile {
      font-size: 1.75rem;
    }
  }

  h3 {
    font-size: 1.75rem;
    line-height: 1.4;
    margin-bottom: 1rem;
    color: $dark-01;

    @include mobile {
      font-size: 1.4rem;
    }
  }

  p {
    font-size: 1.125rem;
    line-height: 1.8;
    color: $dark-01;
    margin-bottom: 1.5rem;

    @include mobile {
      font-size: 1.05rem;
    }
  }
}

// Icon Lists
.icon-list {
  list-style: none;
  padding: 0;
  margin: 2rem 0;

  li {
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;
    align-items: flex-start;

    .list-icon {
      flex-shrink: 0;
      margin-top: 0.25rem;
      color: $green-01;
    }

    .list-content {
      flex: 1;
      font-size: 1.125rem;
      line-height: 1.7;
      color: $dark-01;

      strong {
        color: $dark-01;
        font-weight: 600;
      }
    }
  }

  &.small {
    li {
      margin-bottom: 0.75rem;

      .list-content {
        font-size: 1rem;
      }
    }
  }
}

// Images
.content-image {
  margin: 2.5rem 0;
  border-radius: 8px;
  overflow: hidden;

  img {
    width: 100%;
    height: auto;
    display: block;
  }
}

.content-image-large {
  margin: 4rem -3rem;

  @include mobile {
    margin: 3rem -1.5rem;
  }

  img {
    width: 100%;
    height: auto;
    display: block;
  }

  .image-caption {
    text-align: center;
    font-size: 0.95rem;
    color: $dark-02;
    font-style: italic;
    margin-top: 1rem;
    padding: 0 3rem;

    @include mobile {
      padding: 0 1.5rem;
    }
  }
}

// Quote
.article-quote {
  background: $surface-2;
  border-left: 4px solid $green-01;
  padding: 2rem 2rem 2rem 2.5rem;
  margin: 3rem 0;
  font-size: 1.3rem;
  line-height: 1.7;
  font-style: italic;
  color: $dark-01;

  cite {
    display: block;
    margin-top: 1rem;
    font-size: 1rem;
    color: $dark-02;
    font-style: normal;
  }

  @include mobile {
    font-size: 1.15rem;
    padding: 1.5rem 1.5rem 1.5rem 2rem;
  }
}

// Blog Examples
.blog-examples {
  display: grid;
  gap: 3rem;
  margin: 3rem 0;
}

.blog-example {
  .example-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .example-number {
    width: 48px;
    height: 48px;
    background: $green-01;
    color: $on-accent;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    font-weight: bold;
    flex-shrink: 0;
  }

  h3 {
    font-size: 1.75rem;
    margin: 0;
  }

  .example-image {
    margin: 1.5rem 0;
    border-radius: 8px;
    overflow: hidden;

    img {
      width: 100%;
      height: auto;
      display: block;
    }
  }

  p {
    font-size: 1.125rem;
    line-height: 1.7;
    color: $dark-01;
  }
}

// Article CTA
.article-cta {
  background: $purple-01;
  color: $dark-01;
  padding: 3rem;
  border-radius: 12px;
  text-align: center;
  margin: 4rem 0;

  h3 {
    font-size: 2rem;
    margin-bottom: 1rem;
    color: $dark-01;
  }

  p {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    color: $dark-02;
  }

}

// Article Footer
.article-footer {
  margin-top: 4rem;
  padding-top: 3rem;
  border-top: 2px solid $light-01;
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 2rem;

  .tags-label {
    font-weight: 600;
    color: $dark-01;
  }
}

.article-share {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;

  .share-label {
    font-weight: 600;
    color: $dark-01;
  }

  .share-buttons {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
  }
}

// Floating Sidebar
.floating-sidebar {
  @include tablet {
    display: none;
  }
}

.sidebar-sticky {
  position: sticky;
  top: 6rem;
  align-self: flex-start;
}

.sidebar-section {
  background: $white;
  border-radius: 8px;
  margin-bottom: 1rem;
  box-shadow: none;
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
    background-color: $surface-2;
  }

  .sidebar-icon {
    flex-shrink: 0;
    transition: transform 0.3s ease;
    color: $dark-02;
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
}

.sidebar-section.is-open .sidebar-content {
  max-height: 1000px;
  padding: 0 1.5rem 1.5rem;
}

.sidebar-links {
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
      display: block;

      &:hover {
        color: $green-01;
      }
    }
  }
}

.sidebar-articles {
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
    }
  }
}

.sidebar-article-thumb {
  width: 80px;
  height: 50px;
  flex-shrink: 0;
  border-radius: 4px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
}

.sidebar-article-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.sidebar-article-title {
  color: $dark-01;
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.sidebar-article-date {
  color: $text-faint;
  font-size: 0.8rem;
}

.sidebar-categories {
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    margin-bottom: 0.5rem;

    &:last-child {
      margin-bottom: 0;
    }

    a {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: $dark-02;
      text-decoration: none;
      font-size: 0.95rem;
      padding: 0.5rem 0;
      transition: color 0.2s;

      &:hover {
        color: $green-01;
      }

      span {
        color: $text-faint;
        font-size: 0.85rem;
      }
    }
  }
}

.sidebar-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

// Footer Links
.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1rem;
}
</style>
