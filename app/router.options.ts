export default {
  routes: () => [
    {
      name: 'index',
      path: '/',
      component: () => import('~/pages/index.vue')
    },
    {
      name: 'note-id',
      path: '/note/:id',
      component: () => import('~/pages/note/index.vue')
    }
  ]
}
