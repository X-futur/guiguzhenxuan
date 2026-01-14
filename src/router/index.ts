import { createRouter, createWebHashHistory } from 'vue-router'
import { constantRoute } from './routes'

const router = createRouter({
  history: createWebHashHistory(),
  routes: constantRoute,
  // 配置路由的滚动行为
  scrollBehavior() {
    return { top: 0, left: 0 }
  },
})

export default router
