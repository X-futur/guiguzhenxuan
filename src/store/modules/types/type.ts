// 引入路由对象类型
import type { CategoryObj } from '@/api/product/attr/type'
import type { RouteRecordRaw } from 'vue-router'

// 定义小仓库数据类型
export interface UserState {
  token: string | null
  menuRoutes: RouteRecordRaw[] // 菜单路由
  username: string
  avatar: string
  buttons: string[]
}

export interface CategoryState {
  c1Id: string | number
  c2Id: string | number
  c3Id: string | number
  c1Arr: CategoryObj[]
  c2Arr: CategoryObj[]
  c3Arr: CategoryObj[]
}
