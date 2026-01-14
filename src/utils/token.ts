// 封装本地读写数据的工具函数
// 获取token
export const SET_TOKEN = (token: string) => {
  localStorage.setItem('token', token)
}

// 读取token
export const GET_TOKEN = () => {
  return localStorage.getItem('token')
}
