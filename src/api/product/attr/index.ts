import request from '@/utils/request'
import { id } from 'element-plus/es/locales.mjs'
import type { CategoryResponseData, AttrResponseData, Attr } from './type'

enum API {
  C1_URL = '/admin/product/getCategory1',
  C2_URL = '/admin/product/getCategory2/',
  C3_URL = '/admin/product/getCategory3/',
  GET_ATTR_URL = '/admin/product/attrInfoList/',
  DELETE_ATTR_URL = '/admin/product/deleteAttr/',
  ADD_OR_UPDATE_ATTR_URL = '/admin/product/saveAttrInfo',
}

// 获取一级分类
export const reqGetC1 = () => request.get<any, CategoryResponseData>(API.C1_URL)
// 获取二级分类
export const reqGetC2 = (category1Id: number | string) =>
  request.get<any, CategoryResponseData>(API.C2_URL + category1Id)
// 获取三级分类
export const reqGetC3 = (category2Id: number | string) =>
  request.get<any, CategoryResponseData>(API.C3_URL + category2Id)

// 获取属性
export const reqGetAttr = (
  category1Id: number | string,
  category2Id: number | string,
  category3Id: number | string,
) =>
  request.get<any, AttrResponseData>(
    API.GET_ATTR_URL + `${category1Id}/${category2Id}/${category3Id}`,
  )

// 删除属性
export const reqDeleteAttr = (attrId: number | string) =>
  request.delete(API.DELETE_ATTR_URL + attrId)

// 添加或修改属性
export const reqAddOrUpdateAttr = (data: Attr) => request.post(API.ADD_OR_UPDATE_ATTR_URL, data)
