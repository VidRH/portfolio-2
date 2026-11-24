<template>
    <div class="flex flex-col gap-3">
        <!-- Main image -->
        <div
            class="relative bg-secondary rounded-sm overflow-hidden aspect-video focus-visible:outline-2 focus-visible:outline-primary"
            tabindex="0"
            role="region"
            aria-roledescription="carousel"
            :aria-label="`${alt} images`"
            @keydown.left.prevent="previous"
            @keydown.right.prevent="next"
            @touchstart.passive="onTouchStart"
            @touchend="onTouchEnd"
        >
            <!-- :key makes Vue treat each image as a new element, so the fade plays on every change -->
            <Transition name="fade" mode="out-in">
                <img
                    :key="current"
                    :src="images[current]"
                    :alt="`${alt} – image ${current + 1} of ${count}`"
                    class="w-full h-full object-contain"
                />
            </Transition>

            <!-- Controls only make sense with more than one image -->
            <template v-if="count > 1">
                <button
                    type="button"
                    aria-label="Previous image"
                    class="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-secondary/70 text-primary text-2xl leading-none hover:bg-primary hover:text-secondary transition-colors duration-300"
                    @click="previous"
                >&lsaquo;</button>
                <button
                    type="button"
                    aria-label="Next image"
                    class="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-secondary/70 text-primary text-2xl leading-none hover:bg-primary hover:text-secondary transition-colors duration-300"
                    @click="next"
                >&rsaquo;</button>
                <span class="absolute bottom-2 right-2 text-xs bg-secondary/80 text-primary px-2 py-0.5 rounded-sm">
                    {{ current + 1 }} / {{ count }}
                </span>
            </template>
        </div>

        <!-- Thumbnails -->
        <div v-if="count > 1" class="flex gap-2 overflow-x-auto pb-1">
            <button
                v-for="(image, index) in images"
                :key="index"
                type="button"
                :aria-label="`Show image ${index + 1}`"
                :aria-current="index === current"
                class="shrink-0 w-20 aspect-video rounded-sm overflow-hidden border-2 transition-opacity duration-300"
                :class="index === current ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'"
                @click="goTo(index)"
            >
                <img :src="image" alt="" class="w-full h-full object-cover" />
            </button>
        </div>
    </div>
</template>


<script setup>
import { ref, computed, watch } from 'vue';

const props = defineProps({
    images: { type: Array, required: true },
    alt: { type: String, default: '' },
});

// Index of the image being shown
const current = ref(0);
const count = computed(() => props.images.length);

// Adding count before % keeps "previous" from going negative, so it loops 0 -> last
const next = () => { current.value = (current.value + 1) % count.value; };
const previous = () => { current.value = (current.value - 1 + count.value) % count.value; };
const goTo = (index) => { current.value = index; };

// Start from the first image whenever a different set of images is passed in (e.g. "Next project")
watch(() => props.images, () => { current.value = 0; });

// Swipe left/right on touch screens
let touchStartX = null;
const onTouchStart = (event) => { touchStartX = event.changedTouches[0].clientX; };
const onTouchEnd = (event) => {
    if (touchStartX === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (distance < -50) next();      // swiped left
    else if (distance > 50) previous(); // swiped right
    touchStartX = null;
};
</script>


<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
