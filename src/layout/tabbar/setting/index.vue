<template>
  <el-button size="small" icon="Refresh" circle @click="updateRefsh"></el-button>
  <el-button size="small" icon="FullScreen" circle @click="fullScreen"></el-button>
  <el-popover placement="bottom" title="主题设置" :width="300" trigger="hover">
    <!-- 表单元素 -->
    <el-form>
      <el-form-item label="主题颜色">
        <el-color-picker @change="setColor" v-model="color" size="small" show-alpha />
      </el-form-item>
      <el-form-item label="暗黑模式">
        <el-switch
          @change="changeDark"
          v-model="dark"
          class="mt-2"
          style="margin-left: 24px"
          inline-prompt
          active-icon="MoonNight"
          inactive-icon="Sunny"
        />
      </el-form-item>
    </el-form>
    <template #reference>
      <el-button size="small" icon="Setting" circle></el-button>
    </template>
  </el-popover>
  <img
    :src="userStore.avatar"
    style="width: 24px; height: 24px; margin: 0px 10px; border-radius: 50%"
  />
  <!-- 下拉菜单 -->
  <el-dropdown>
    <span class="el-dropdown-link">
      {{ userStore.username }}
      <el-icon class="el-icon--right">
        <ArrowDown />
      </el-icon>
    </span>

    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
//获取用户相关的小仓库
import useUserStore from '@/store/modules/user'
//获取骨架的小仓库
import useLayOutSettingStore from '@/store/modules/setting'
let layoutSettingStore = useLayOutSettingStore()
let userStore = useUserStore()
//获取路由器对象
let router = useRouter()
//获取路由对象
let $route = useRoute()
//收集开关的数据
let dark = ref<boolean>(false)
//刷新按钮点击回调
const updateRefsh = () => {
  layoutSettingStore.refsh = !layoutSettingStore.refsh
}
//全屏按钮点击的回调
const fullScreen = () => {
  //DOM对象的一个属性:可以用来判断当前是不是全屏模式[全屏:true,不是全屏:false]
  let full = document.fullscreenElement
  //切换为全屏模式
  if (!full) {
    //文档根节点的方法requestFullscreen,实现全屏模式
    document.documentElement.requestFullscreen()
  } else {
    //变为不是全屏模式->退出全屏模式
    document.exitFullscreen()
  }
}

const logout = async () => {
  // 1.向服务器发送请求，退出登录
  // 2.清除仓库本地数据
  // 3.跳转到登录界面
  await userStore.userLogout()
  router.push({ path: '/login', query: { redirect: $route.path } })
}

const changeDark = (val: boolean) => {
  const html = document.documentElement
  if (val) {
    html.classList.add('dark')
  } else {
    html.classList.remove('dark')
  }
}

const color = ref('')
const setColor = () => {
  const html = document.documentElement
  const primaryColor = color.value

  // 1. 设置主色
  html.style.setProperty('--el-color-primary', primaryColor)

  // 2. 生成 light-1 到 light-9 的颜色梯度
  // 核心逻辑：将主色与白色 (#ffffff) 进行不同比例的混合
  for (let i = 1; i <= 9; i++) {
    // 这里使用纯 CSS 的 color-mix 实现（现代浏览器支持极好）
    // 如果需要兼容极老版本浏览器，则需要写个 JS 函数算 RGB
    html.style.setProperty(
      `--el-color-primary-light-${i}`,
      `color-mix(in srgb, ${primaryColor}, white ${i * 10}%)`,
    )
  }

  // 3. 设置暗色（用于 Hover 时的深色效果，通常混合黑色）
  html.style.setProperty(
    '--el-color-primary-dark-2',
    `color-mix(in srgb, ${primaryColor}, black 20%)`,
  )
}
</script>

<style lang="scss"></style>
