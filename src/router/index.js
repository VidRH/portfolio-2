import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { useWorks } from '../modules/useWorks'

const { works } = useWorks()

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: "Home - My Portfolio",
      },
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: {
        title: "About - My Portfolio",
      },
    },
    {
      path: '/work',
      name: 'work',
      component: () => import('../views/WorkView.vue'),
      meta: {
        title: "Work - My Portfolio",
      },
    },
    {
      // :slug matches whatever comes after /work/, e.g. /work/wearit-promo-video
      path: '/work/:slug',
      name: 'work-detail',
      component: () => import('../views/WorkDetailView.vue'),
      meta: {
        title: "Work - My Portfolio",
      },
    }
  ],
  // Open new pages at the top (but keep the position when using the browser back/forward buttons)
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 }
  },
})


router.beforeEach((to, from, next) => {
  if (to.name === 'work-detail') {
    const work = works.value.find((w) => w.slug === to.params.slug)
    document.title = work ? `${work.name} - My Portfolio` : "Project not found - My Portfolio"
  } else {
    document.title = `${to.meta.title}`
  }
  next()
})


export default router
