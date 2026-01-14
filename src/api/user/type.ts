// 登录接口需要携带参数的类型
export interface loginForm {
  username: string
  password: string
}

// 登录接口返回数据的类型
interface dataType {
  token?: string
  message?: string
}
export interface loginResponseData {
  code: number
  data: dataType
}

// 获取用户信息接口返回的数据类型
interface userInfoType {
  userId: number
  avatar: string
  username: string
  password: string
  desc: string
  roles: string[]
  buttons: string[]
  resource: string[]
  token: string
}
export interface userInfoResponseData {
  code: number
  data: userInfoType
}
