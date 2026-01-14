<template>
  <div>
    <router-view></router-view>
  </div>
</template>

<script setup lang="ts">
import request from '@/utils/request'
import { onMounted } from 'vue'

onMounted(() => {
  console.log('组件挂载，即将发送请求')
  request({
    url: '/user/login',
    method: 'post',
    data: {
      username: 'admin',
      password: '111111',
    },
  })
    .then((res) => {
      console.log('请求成功响应:', res)
    })
    .catch((error) => {
      console.log('请求失败:', error)
    })
})
</script>

<style lang="scss"></style>
