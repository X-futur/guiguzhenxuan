module.exports = {
  extends: [
    'stylelint-config-standard-scss', // 如果是 CSS 使用 standard
    'stylelint-config-recess-order', // 自动排序属性
    'stylelint-prettier/recommended',
    'stylelint-config-standard',
    'stylelint-config-standard-vue',
  ],
  rules: {
    'no-empty-source': null,
    'unit-no-unknown': [true, { ignoreUnits: ['rpx'] }], // 针对小程序等特殊单位
    'selector-class-pattern': '^[a-z][a-z0-9-_]*$',
  },
}
