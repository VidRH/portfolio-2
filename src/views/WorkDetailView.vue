<script setup>
import { computed } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { useWorks } from '@/modules/useWorks';
import ImageCarousel from '@/components/ImageCarousel.vue';

const route = useRoute();
const { works } = useWorks();

// Only works that have a slug can have a detail page
const linkedWorks = computed(() => works.value.filter((w) => w.slug));

// Computed so it updates if the slug in the URL changes while this page is open
// (e.g. when clicking "Next project")
const work = computed(() => linkedWorks.value.find((w) => w.slug === route.params.slug));

// Turns a YouTube link (youtu.be/ID or youtube.com/watch?v=ID) into an embeddable URL.
// Returns null for anything that isn't a YouTube video.
const youtubeEmbedURL = computed(() => {
  const link = work.value?.link;
  if (!link) return null;
  const match = link.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=)([\w-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
});

// Button text for the external link, based on where it points
const linkLabel = computed(() => {
  const link = work.value?.link ?? '';
  if (youtubeEmbedURL.value) return 'Watch on YouTube';
  if (link.includes('github.com')) return 'View code on GitHub';
  return 'Visit project';
});

// Previous / next project, wrapping around at the ends of the list
const currentIndex = computed(() => linkedWorks.value.findIndex((w) => w.slug === route.params.slug));
const total = computed(() => linkedWorks.value.length);
const previousWork = computed(() => linkedWorks.value[(currentIndex.value - 1 + total.value) % total.value]);
const nextWork = computed(() => linkedWorks.value[(currentIndex.value + 1) % total.value]);
</script>

<template>
  <main class="bg-tertiary text-secondary min-h-[60vh]">
    <div class="xl:grid xl:grid-cols-12 w-full">
      <div class="xl:col-start-2 xl:col-span-10 px-4 py-10">

        <RouterLink :to="{ name: 'work' }" class="underline hover:text-primary duration-300">&larr; Back to all works</RouterLink>

        <!-- Found -->
        <article v-if="work" class="pt-6">
          <header class="border-b-2 border-primary pb-4">
            <p class="text-sm uppercase tracking-wide">{{ work.type }} · {{ work.time }}</p>
            <h1 class="text-4xl font-bold">{{ work.name }}</h1>
          </header>

          <div class="flex flex-col lg:flex-row gap-10 pt-8">
            <!-- Media -->
            <div class="lg:w-3/5 w-full flex flex-col gap-6">
              <iframe
                v-if="youtubeEmbedURL"
                :src="youtubeEmbedURL"
                :title="work.name"
                class="w-full aspect-video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
              ></iframe>
              <!-- Video projects: only show the carousel once there are extra stills beyond the cover -->
              <ImageCarousel
                v-if="work.images?.length && (!youtubeEmbedURL || work.images.length > 1)"
                :images="work.images"
                :alt="work.name"
              />
            </div>

            <!-- Text -->
            <div class="lg:w-2/5 w-full flex flex-col gap-6">
              <section>
                <h2 class="text-2xl font-bold pb-2">About the project</h2>
                <p class="text-lg">{{ work.slugdescription }}</p>
              </section>

              <section v-if="work.tools?.length">
                <h2 class="text-2xl font-bold pb-2">Tools</h2>
                <ul class="flex flex-wrap gap-2">
                  <li v-for="tool in work.tools" :key="tool" class="border-2 border-secondary rounded-sm px-3 py-1 text-sm">{{ tool }}</li>
                </ul>
              </section>

              <div v-if="work.link">
                <a :href="work.link" target="_blank" rel="noopener" class="inline-block font-bold bg-secondary text-primary rounded-sm shadow-xl px-4 py-2 hover:bg-primary hover:text-secondary transition-colors duration-300">{{ linkLabel }} &rarr;</a>
              </div>
            </div>
          </div>

          <!-- Previous / next project -->
          <nav v-if="total > 1" class="flex justify-between gap-4 border-t-2 border-primary mt-10 pt-6">
            <RouterLink :to="{ name: 'work-detail', params: { slug: previousWork.slug } }" class="hover:text-primary duration-300">
              <span class="block text-sm">&larr; Previous</span>
              <span class="font-bold">{{ previousWork.name }}</span>
            </RouterLink>
            <RouterLink :to="{ name: 'work-detail', params: { slug: nextWork.slug } }" class="text-right hover:text-primary duration-300">
              <span class="block text-sm">Next &rarr;</span>
              <span class="font-bold">{{ nextWork.name }}</span>
            </RouterLink>
          </nav>
        </article>

        <!-- Not found: someone typed or followed a slug that doesn't exist -->
        <div v-else class="pt-6">
          <h1 class="text-4xl font-bold">Project not found</h1>
          <p class="text-lg">There is no project at this address. It may have been renamed or removed.</p>
        </div>

      </div>
    </div>
  </main>
</template>
