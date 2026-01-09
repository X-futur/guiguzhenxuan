import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import pluginVue from 'eslint-plugin-vue'
import { defineConfig } from 'eslint/config'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

export default defineConfig([
  // 1. 设置全局忽略目录 (相当于以前的 .eslintignore)
  {
    // 忽略这些配置文件，因为它们运行在 Node 环境而非浏览器环境
    ignores: [
      '**/dist/**',
      '**/node_modules/**',
      '.eslintrc.cjs',
      '.stylelintrc.cjs',
      'commitlint.config.cjs',
    ],
  },
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.browser },
  },
  tseslint.configs.recommended,
  pluginVue.configs['flat/essential'],
  { files: ['**/*.vue'], languageOptions: { parserOptions: { parser: tseslint.parser } } },
  // 2. 基础 JS 规则
  js.configs.recommended,

  // 3. Vue 规则配置
  ...pluginVue.configs['flat/essential'],

  // 4. 自定义规则
  {
    files: ['**/*.{js,mjs,cjs,vue}'],
    rules: {
      'no-unused-vars': 'warn',
      'vue/multi-word-component-names': 'off',
    },
  },

  // 5. 排除与 Prettier 冲突的规则 (必须放在最后)
  skipFormatting,
])
