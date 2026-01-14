import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import process from 'process'
//引入svg需要用到插件
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import { viteMockServe } from 'vite-plugin-mock'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    createSvgIconsPlugin({
      iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
      symbolId: 'icon-[dir]-[name]',
    }),
    viteMockServe({
      // 1. 设置模拟数据的存储文件夹，默认为项目根目录下的 mock 文件夹
      mockPath: 'mock',
      // 2. 设置是否在开发环境启用
      enable: true,
      // 4. 是否在控制台显示请求日志
      logger: true,
    }),
  ],

  resolve: {
    alias: {
      '@': path.resolve('./src'), // 相对路径别名配置，使用 @ 代替 src
    },
  },
  //scss全局变量配置
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: '@import "@/styles/variable.scss";',
      },
    },
  },
})
