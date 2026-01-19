// 封装本地读写数据的工具函数
// 获取token
export const SET_TOKEN = (token: string) => {
  localStorage.setItem('token', token)
}

// 读取token
export const GET_TOKEN = () => {
  return localStorage.getItem('token')
}

// 删除token
export const REMOVE_TOKEN = () => {
  localStorage.removeItem('token')
}

// 清空所有本地存储数据
export const CLEAR_ALL_STORAGE = () => {
  localStorage.clear()
}
