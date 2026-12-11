<template>
  <BlogLayout>
    <div class="container">
      <header class="home-hero">
        <span class="tag-chip">AI · kod · eksperymenty</span>
        <h1>Programowanie z AI, pokazane na żywo</h1>
        <p class="subtitle">
          Osobisty blog o technologii i programowaniu z AI. Artykuły, eksperymenty i interaktywne demo obok kodu.
        </p>
        <NuxtLink
          to="/blog"
          class="button-full home-hero__cta"
        >
          Czytaj wszystkie wpisy
        </NuxtLink>
      </header>

      <main class="main">
        <section class="hero">
          <h2>Najnowsze wpisy</h2>
          <div
            v-if="posts && posts.length > 0"
            class="posts-grid"
          >
            <NuxtLink
              v-for="post in posts"
              :key="post.path"
              :to="post.path"
              class="post-card"
            >
              <h3>{{ post.title }}</h3>
              <p class="post-description">
                {{ post.description }}
              </p>
              <time
                class="post-date"
                :datetime="post.date"
              >{{ formatDate(post.date) }}</time>
            </NuxtLink>
          </div>
          <div
            v-else
            class="no-posts"
          >
            <p>Wkrótce pojawią się tutaj pierwsze wpisy.</p>
          </div>
        </section>

        <section class="about">
          <h2>O blogu</h2>
          <p>
            Piszę o programowaniu z AI: agentach kodujących, Nuxt i Vue, wydajności (Core Web Vitals)
            i designie interfejsów. Każdy wpis stawia na praktykę i działające przykłady.
          </p>
        </section>
      </main>
    </div>
  </BlogLayout>
</template>

<script setup lang="ts">
useSEO({
  title: 'Programowanie z AI, Nuxt i wydajność',
  description: 'Osobisty blog o technologii i programowaniu z AI: praktyczne artykuły, eksperymenty z agentami, Nuxt, wydajność i design, z interaktywnymi demo obok kodu.',
  type: 'website',
})

const { data: posts } = await useAsyncData('posts', () =>
  queryCollection('content').where('path', 'LIKE', '/blog/%').order('date', 'DESC').limit(6).all(),
)

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('pl-PL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
</script>

<style scoped>
.container { min-height: 100vh; display: flex; flex-direction: column; }

.home-hero {
  position: relative;
  padding: 8rem 1.5rem 6rem;
  text-align: center;
  border-bottom: 1px solid var(--border);
  overflow: hidden;
}
.home-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 1px 1px, rgb(237 235 229 / 0.22) 1px, transparent 0) 0 0 / 10px 10px;
  mask-image: radial-gradient(ellipse 50% 60% at 50% 40%, #000, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse 50% 60% at 50% 40%, #000, transparent 70%);
  pointer-events: none;
}
.home-hero > * { position: relative; }
.home-hero h1 {
  font-size: var(--fs-display);
  line-height: var(--lh-tight);
  letter-spacing: var(--ls-h1);
  max-width: 18ch;
  margin: 0 auto 1.5rem;
  font-weight: 700;
  text-wrap: balance;
}
.tag-chip { display: inline-block; font: 400 var(--fs-mono-chip) / 1 var(--font-mono); letter-spacing: var(--ls-mono-chip); text-transform: uppercase; color: var(--text-muted); border: 1px solid var(--border); border-radius: var(--r-xs); padding: 0.5rem 0.75rem; margin-bottom: 1.5rem; }
.home-hero__cta { display: inline-flex; margin-top: 2rem; text-decoration: none; }
.subtitle { font-size: var(--fs-lead); color: var(--text-muted); max-width: 40ch; margin: 0 auto; }

.main { flex: 1; max-width: var(--container); width: 100%; margin: 0 auto; padding: 4rem 1.5rem; }
.hero { margin-bottom: 4rem; }
.hero h2 { font-size: var(--fs-h2); line-height: var(--lh-snug); letter-spacing: var(--ls-h1); margin-bottom: 2rem; }

.posts-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1rem; }

.post-card {
  background: var(--surface-1);
  border: 1px solid var(--border);
  padding: 1.5rem;
  border-radius: var(--r-md);
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  transition: transform var(--dur-slow) var(--ease-spring), border-color var(--dur-fast), background var(--dur-fast);
}
.post-card:hover { transform: translateY(-4px); border-color: var(--border-strong); background: var(--surface-2); }
.post-card:active { transform: scale(var(--scale-press)); }
.post-card h3 { font-size: var(--fs-h4); letter-spacing: -0.02em; line-height: 1.25; margin-bottom: 0.75rem; color: var(--text); }
.post-description { flex: 1; color: var(--text-muted); font-size: var(--fs-small); line-height: 1.5; margin-bottom: 1rem; }
.post-date { font: 400 var(--fs-mono-chip) / 1 var(--font-mono); letter-spacing: var(--ls-mono-chip); text-transform: uppercase; color: var(--text-faint); }

.no-posts { text-align: center; padding: 3rem; background: var(--surface-1); border: 1px solid var(--border); border-radius: var(--r-md); color: var(--text-muted); }

.about { background: var(--surface-1); border: 1px solid var(--border); padding: 2rem; border-radius: var(--r-md); }
.about h2 { font-size: var(--fs-h3); letter-spacing: var(--ls-h3); margin-bottom: 1rem; }
.about p { color: var(--text-muted); line-height: var(--lh-body); }

@media (max-width: 768px) {
  .home-hero { padding: 5rem 1rem 4rem; }
  .posts-grid { grid-template-columns: 1fr; }
}
</style>
