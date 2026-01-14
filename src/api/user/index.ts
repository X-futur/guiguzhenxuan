// 用于封装用户相关的API请求
import request from '@/utils/request'
import type { loginForm, loginResponseData, userInfoResponseData } from './type'

// API 地址常量
const API = {
  LOGIN_URL: '/user/login',
  USERINFO_URL: '/user/info',
} as const

// 对外暴露登录接口、获取用户信息接口
export const reqLogin = (data: loginForm) =>
  request.post<any, loginResponseData>(API.LOGIN_URL, data)
export const reqUserInfo = () => request.get<any, userInfoResponseData>(API.USERINFO_URL)
