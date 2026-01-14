<template>
  <div class="layout_container">
    <!-- 左侧菜单栏 -->
    <div class="layout_slider">
      <logo></logo>
      <!-- 展示菜单栏和滚动组件 -->
      <el-scrollbar class="scrollbar">
        <el-menu
          background-color="$base-menu-background"
          text-color="white"
          active-text-color="#bfa"
        >
          <Menu :menuList="userStore.menuRoutes"></Menu>
        </el-menu>
      </el-scrollbar>
    </div>
    <!-- 顶部导航 -->
    <div class="layout_tabbar"></div>
    <!-- 内容区域 -->
    <div class="layout_content">
      <Main></Main>
    </div>
  </div>
</template>

<script lang="ts" setup>
import logo from './logo/index.vue'
import Menu from './menu/index.vue'
import Main from './main/index.vue'

// 获取用户相关的小仓库
import useUserStore from '@/store/modules/user'
let userStore = useUserStore()
</script>

<style lang="scss" scoped>
.layout_container {
  width: 100%;
  height: 100vh;
  background-color: #bfc;

  .layout_slider {
    color: white;
    width: $base-menu-width;
    height: 100vh;
    background: $base-menu-background;
    transition: all 0.3s;

    .scrollbar {
      height: calc(100vh - $base-menu-logo-height);
      .el-menu {
        border-right: none;
      }
    }
  }

  .layout_tabbar {
    position: fixed;
    top: 0;
    left: $base-menu-width;

    width: calc(100% - $base-menu-width);
    height: $base-tabbar-height;
    background-color: pink;

    transition: all 0.3s;
  }

  .layout_content {
    position: absolute;
    top: $base-tabbar-height;
    left: $base-menu-width;

    width: calc(100% - $base-menu-width);
    height: calc(100vh - $base-tabbar-height);
    background-color: #ffa;
    padding: 20px;
    overflow: auto;
    transition: all 0.3s;
  }
}
</style>
