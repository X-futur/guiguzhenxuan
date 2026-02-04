<template>
  <div class="login_container">
    <el-row>
      <el-col :span="12" :xs="0"></el-col>
      <el-col :span="12" :xs="24">
        <el-form class="login_form" :model="loginForm" :rules="rules" ref="loginForms">
          <h1>Hello</h1>
          <h2>欢迎来到硅谷甄选</h2>
          <el-form-item prop="username">
            <el-input :prefix-icon="User" v-model="loginForm.username"></el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              type="password"
              :prefix-icon="Lock"
              v-model="loginForm.password"
              show-password
            ></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" style="width: 100%" @click="login" :loading="loading"
              >登录</el-button
            >
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </div>
</template>

<script lang="ts" setup>
import { User, Lock } from '@element-plus/icons-vue'
import { reactive, ref } from 'vue'
import useUserStore from '@/store/modules/user'
// 引入路由跳转方法
import { useRouter } from 'vue-router'
// 引入提示框组件
import { ElNotification } from 'element-plus'
import { getCurrentTime } from '@/utils/time'
import { useRoute } from 'vue-router'

let loading = ref(false)
let router = useRouter()
let route = useRoute()
let useStore = useUserStore()

let loginForm = reactive({
  username: 'admin',
  password: '111111',
})

// 用户名自定义校验规则
const validatorUserName = (_rule: any, value: any, callback: any) => {
  if (!value) {
    callback(new Error('用户名不能为空'))
  } else if (value.length < 3 || value.length > 10) {
    callback(new Error('用户名长度应该在3-10位之间'))
  } else {
    callback()
  }
}

// 密码自定义校验规则
const validatorPassword = (_rule: any, value: any, callback: any) => {
  if (!value) {
    callback(new Error('密码不能为空'))
  } else if (value.length < 6 || value.length > 15) {
    callback(new Error('密码长度应该在6-15位之间'))
  } else {
    callback()
  }
}

let rules = {
  username: [{ validator: validatorUserName, trigger: 'change' }],
  password: [{ validator: validatorPassword, trigger: 'change' }],
}

let loginForms = ref() // 获取表单实例el-form组件
// 点击登录按钮执行的回调
const login = async () => {
  // 保证所有条件都校验成功才发送请求
  await loginForms.value.validate()

  loading.value = true
  try {
    await useStore.userLogin(loginForm)
    // 一登录成功自动刷新页面，进行路由鉴权
    window.location.reload()

    let redirect: any = route.query.redirect
    router.push({ path: redirect || '/' })
    ElNotification({
      title: '登录成功',
      message: `${getCurrentTime()}好，欢迎来到硅谷甄选`,
      type: 'success',
    })
    loading.value = false
  } catch (error) {
    loading.value = false
    ElNotification({
      title: '登录失败',
      message: (error as Error).message,
      type: 'error',
    })
  }
}
</script>

<style lang="scss" scoped>
.login_container {
  width: 100%;
  height: 100vh;
  background: url('@/assets/images/background.jpg') no-repeat;
  background-size: cover;

  .login_form {
    position: relative;
    width: 80%;
    top: 30vh;
    background: url('@/assets/images/login_form.png') no-repeat;
    background-size: cover;
    padding: 40px;
  }

  h1 {
    color: #fff;
    font-size: 40px;
    text-align: left;
  }

  h2 {
    color: #fff;
    font-size: 20px;
    margin: 20px 0;
    text-align: left;
  }
}
</style>
