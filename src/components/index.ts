// 引入element-plus提供全部图标组件
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import Category from './Category/index.vue'
import SvgIcon from './SvgIcon/index.vue'

// 全局对象
const allGLobalComponents = { Category, SvgIcon }

// 默认导出一个对象，包含 install 方法用于 Vue.use()
export default {
  install(app: any) {
    // 注册项目的全局组件
    Object.keys(allGLobalComponents).forEach((key) => {
      app.component(key, allGLobalComponents[key as keyof typeof allGLobalComponents])
    })

    // 将element-plus图标组件注册为全局组件
    for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
      app.component(key, component)
    }
  },
}
