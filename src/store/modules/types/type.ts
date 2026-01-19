// 引入路由对象类型
import type { RouteRecordRaw } from 'vue-router'

// 定义小仓库数据类型
export interface UserState {
  token: string | null
  menuRoutes: RouteRecordRaw[] // 菜单路由
  username: string
  avatar: string
}
