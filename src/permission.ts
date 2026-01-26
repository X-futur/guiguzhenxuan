// 路由鉴权：判断每个路由在什么时候可以访问，什么时候不可以访问
import router from '@/router'

import nprogress from 'nprogress' // 引入进度条插件
import 'nprogress/nprogress.css' // 引入进度条样式

import useUserStore from '@/store/modules/user'
import setting from '@/setting'

nprogress.configure({ showSpinner: false }) // 取消进度条之后的小球

// 路由前置守卫
router.beforeEach(async (to, _from, next) => {
  nprogress.start() // 开启进度条
  // 获取到用户仓库相关数据
  const userStore = useUserStore()
  const token = userStore.token
  const username = userStore.username

  // 设置页面标题
  document.title = setting.title + '-' + to.meta.title

  // 判断用户是否已经登录
  if (token) {
    // 登录成功不能访问登录页，要重定向到首页
    if (to.path == '/login') {
      next('/')
    } else {
      // 要访问其余路由，需要有用户信息
      if (username) {
        next()
      } else {
        try {
          await userStore.userInfo()
          next({ ...to, replace: true })
        } catch (error) {
          // 获取不到用户信息:token过期、用户手动修改token
          await userStore.userLogout()
          next({ path: '/login', query: { redirect: to.path } })
        }
      }
    }
  } else {
    if (to.path == '/login') {
      next()
    } else {
      next({ path: '/login', query: { redirect: to.path } })
    }
  }
})

// 路由后置守卫
router.afterEach(() => {
  nprogress.done()
})
