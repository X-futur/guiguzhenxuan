import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import '@/styles/index.scss'
import ElementPlus from 'element-plus'

// 引入element-plus的样式，并配置国际化
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'

// 引入模板全局样式
import '@/styles/index.scss'

import 'virtual:svg-icons-register' // 引入svg图标注册脚本
import globalComponent from '@/components' // 引入自定义插件对象，注册整个项目全局组件

// 引入路由
import router from './router'

// 引入状态管理
import pinia from './store'

// 引入路由守卫
import '@/permission'

// 获取实例对象
const app = createApp(App)

// 使用element-plus插件，并设置语言为中文
app.use(ElementPlus, {
  locale: zhCn, // 设置语言
})

app.use(globalComponent) // 安装全局组件

app.use(router) // 使用路由

app.use(pinia) // 安装状态管理
// 挂载
app.mount('#app')
