// 引入element-plus提供全部图标组件
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

// 默认导出一个对象，包含 install 方法用于 Vue.use()
export default {
  install(app: any) {
    // 将element-plus图标组件注册为全局组件
    for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
      app.component(key, component)
    }
  },
}
