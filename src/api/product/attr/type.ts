export interface ResponseData {
  code: number
  message: string
  ok: boolean
}

export interface CategoryObj {
  id: number
  name: string
  category1Id?: number
  category2Id?: number
}

export interface CategoryResponseData extends ResponseData {
  data: CategoryObj[]
}

// 单个属性值的类型
export interface AttrValue {
  id?: number
  valueName: string
  attrId?: number // 属性值归属的属性的id
  flag?: boolean
}

// 属性值列表的类型
export type AttrValueList = AttrValue[]

// 属性对象的类型
export interface Attr {
  id?: number
  attrName: string
  categoryId: number | string
  categoryLevel: number
  attrValueList: AttrValueList
}

export type AttrList = Attr[]

export interface AttrResponseData extends ResponseData {
  data: Attr[]
}
