import { reqGetC1, reqGetC2, reqGetC3 } from '@/api/product/attr'
import { defineStore } from 'pinia'
import type { CategoryState } from './types/type'
import type { CategoryResponseData } from '@/api/product/attr/type'

const useCategoryStore = defineStore('category', {
  state: (): CategoryState => {
    return {
      c1Id: '',
      c1Arr: [],
      c2Id: '',
      c2Arr: [],
      c3Id: '',
      c3Arr: [],
    }
  },
  actions: {
    // 获取一级分类
    async getC1() {
      const result: CategoryResponseData = await reqGetC1()
      if (result.code == 200) {
        this.c1Arr = result.data
      }
    },

    // 获取二级分类
    async getC2() {
      const result: CategoryResponseData = await reqGetC2(this.c1Id)
      if (result.code == 200) {
        this.c2Arr = result.data
      }
    },

    // 获取三级分类
    async getC3() {
      const result: CategoryResponseData = await reqGetC3(this.c2Id)
      if (result.code == 200) {
        this.c3Arr = result.data
      }
    },
  },
  getters: {},
})

export default useCategoryStore
