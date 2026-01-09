module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    "eslint:recommended",
    "plugin:vue/vue3-essential", // 如果是 Vue2 使用 vue-essential
    "plugin:prettier/recommended", // 确保 prettier 规则覆盖 eslint
  ],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  rules: {
    "vue/multi-word-component-names": "off", // 允许单单词组件名
    "no-unused-vars": "warn",
  },
};
