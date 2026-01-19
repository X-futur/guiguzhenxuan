<template>
  <template v-for="(item, index) in menuList" :key="item.path">
    <!-- 没有子路由的情况 -->
    <template v-if="!item.children">
      <el-menu-item :index="item.path" v-if="!item.meta.hidden" @click="goRoute">
        <el-icon>
          <component :is="item.meta.icon"></component>
        </el-icon>
        <template #title>
          <span>{{ item.meta.title }}</span>
        </template>
      </el-menu-item>
    </template>

    <!-- 有一个子路由的情况 -->
    <template v-if="item.children && item.children.length == 1">
      <el-menu-item
        :index="item.children[0].path"
        v-if="!item.children[0].meta.hidden"
        @click="goRoute"
      >
        <el-icon>
          <component :is="item.children[0].meta.icon"></component>
        </el-icon>
        <template #title>
          <span>{{ item.children[0].meta.title }}</span>
        </template>
      </el-menu-item>
    </template>

    <!-- 有多个子路由的情况 -->
    <el-sub-menu :index="item.path" v-if="item.children && item.children.length > 1">
      <template #title>
        <el-icon>
          <component :is="item.meta.icon"></component>
        </el-icon>
        <span>{{ item.meta.title }}</span>
      </template>
      <Menu :menuList="item.children"></Menu>
    </el-sub-menu>
  </template>
</template>

<script lang="ts">
export default {
  name: 'Menu',
}
</script>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
defineProps(['menuList'])

let $route = useRouter()
const goRoute = (vc: any) => {
  $route.push(vc.index)
}
</script>

<style lang="scss">
// 修改折叠状态下二级菜单的背景色
.el-menu--popup {
  background-color: #001529 !important;
  min-width: 200px !important;
}

.el-menu--popup .el-menu-item,
.el-menu--popup .el-sub-menu__title {
  background-color: #001529 !important;
  color: white !important;
}

.el-menu--popup .el-menu-item:hover,
.el-menu--popup .el-sub-menu__title:hover {
  background-color: #0c2135 !important;
  color: #bfa !important;
}

// 修改不折叠状态下菜单的hover样式
.el-menu:not(.el-menu--collapse) .el-menu-item:hover,
.el-menu:not(.el-menu--collapse) .el-sub-menu__title:hover {
  color: #bfa !important;
}
</style>
