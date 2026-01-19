<template>
  <div>
    <!-- 静态图标 -->
    <el-icon style="margin-right: 10px; width: 25px; height: 25px" @click="changeIcon">
      <component :is="LayOutSettingStore.fold ? 'Expand' : 'Fold'" class="leftIcon"></component>
    </el-icon>
    <!-- 面包屑 -->
    <el-breadcrumb separator-icon="ArrowRight">
      <el-breadcrumb-item
        v-for="(item, index) in $route.matched"
        :key="index"
        v-show="item.meta.title"
        :to="item.path"
      >
        <!-- 图标 -->
        <el-icon style="margin-right: 5px">
          <component :is="item.meta.icon"></component>
        </el-icon>
        <!-- 面包屑展示匹配路由的标题 -->
        <span>{{ item.meta.title }}</span>
      </el-breadcrumb-item>
    </el-breadcrumb>
  </div>
</template>

<script setup lang="ts">
import { Expand, Fold, ArrowRight } from '@element-plus/icons-vue'
import useLayOutSettingStore from '@/store/modules/setting'
import { useRoute } from 'vue-router'

// 和layout配置相关的小仓库
let LayOutSettingStore = useLayOutSettingStore()
let $route = useRoute()

const changeIcon = () => {
  LayOutSettingStore.fold = !LayOutSettingStore.fold
}
</script>

<script lang="ts">
export default {
  name: 'Breadcrumb',
}
</script>

<style scoped lang="scss">
div {
  display: flex;
  align-items: center;
}

.leftIcon {
  width: 25px;
  height: 25px;
}
</style>
