import { defineStore } from 'pinia'
// 引入登录接口
import { reqLogin, reqUserInfo, reqLogout } from '@/api/user'
// 引入类型
import type { loginForm, loginResponseData, userInfoResponseData } from '@/api/user/type'
import type { UserState } from './types/type'
// 引入路由
import { constantRoute, asyncRoute, anyRoute } from '@/router/routes'
import { SET_TOKEN, GET_TOKEN, REMOVE_TOKEN, CLEAR_ALL_STORAGE } from '@/utils/token'

//引入深拷贝方法
import cloneDeep from 'lodash/cloneDeep'
import router from '@/router'

function filterAsyncRoute(asnycRoute: any, routes: any) {
  return asnycRoute.filter((item: any) => {
    // console.log(item.name, routes)
    if (routes.includes(item.name)) {
      if (item.children && item.children.length > 0) {
        //硅谷333账号:product\trademark\attr\sku
        item.children = filterAsyncRoute(item.children, routes)
      }
      return true
    }
    // console.log(asyncRoute)
  })
}

// 创建用户小仓库
const useUserStore = defineStore('user', {
  // 存放数据
  state: (): UserState => {
    return {
      token: GET_TOKEN(),
      menuRoutes: constantRoute, // 菜单路由（根据路由动态生成菜单）
      username: '',
      avatar: '',
      buttons: [],
    }
  },

  // 方法
  // 处理业务逻辑和异步操作
  actions: {
    async userLogin(data: loginForm) {
      const result: loginResponseData = await reqLogin(data)
      console.log(result)

      // 登录成功，获取token
      if (result.code == 200) {
        this.token = result.data as string
        // 持久化存储token
        SET_TOKEN(result.data as string)
      } else {
        // 登录失败，返回错误信息
        return Promise.reject(new Error(result.message))
      }
    },

    async userInfo() {
      const result: userInfoResponseData = await reqUserInfo()
      if (result.code == 200) {
        this.username = result.data.name
        this.avatar = result.data.avatar
        this.buttons = result.data.buttons
        // 1. 计算异步路由
        const userAsyncRoute = filterAsyncRoute(cloneDeep(asyncRoute), result.data.routes)

        // 2. 合并菜单展示需要的路由 (anyRoute 是数组，需要展开)
        this.menuRoutes = [...constantRoute, ...userAsyncRoute, ...anyRoute]

        // 3. 动态追加路由到路由器
        // 注意：anyRoute 是数组，也要遍历添加，且必须在异步路由之后
        const dynamicRoutes = [...userAsyncRoute, ...anyRoute]
        dynamicRoutes.forEach((route: any) => {
          router.addRoute(route)
        })

        return 'ok'
      } else {
        return Promise.reject(new Error(result.message))
      }
    },
    // 获取用户信息

    // 退出登录，清除数据
    async userLogout() {
      // 发送退出登录请求
      const result: any = await reqLogout()
      if (result.code == 200) {
        this.token = ''
        this.username = ''
        this.avatar = ''
        REMOVE_TOKEN()
        CLEAR_ALL_STORAGE()
        return 'ok'
      } else {
        return Promise.reject(new Error(result.message))
      }
    },
  },
  // 取值，计算和筛选
  getters: {},
})

export default useUserStore
