import { defineStore } from 'pinia'
// 引入登录接口
import { reqLogin } from '@/api/user'
// 引入类型
import type { loginForm, loginResponseData } from '@/api/user/type'
import type { UserState } from './types/type'
import { SET_TOKEN, GET_TOKEN } from '@/utils/token'
// 引入静态路由
import { constantRoute } from '@/router/routes'

// 创建用户小仓库
const useUserStore = defineStore('user', {
  // 存放数据
  state: (): UserState => {
    return {
      token: GET_TOKEN(),
      menuRoutes: constantRoute, // 菜单路由（根据路由动态生成菜单）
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
        this.token = result.data.token as string
        // 持久化存储token
        SET_TOKEN(result.data.token as string)
      } else {
        // 登录失败，返回错误信息
        return Promise.reject(new Error(result.data.message))
      }
    },
  },
  // 取值，计算和筛选
  getters: {},
})

export default useUserStore
