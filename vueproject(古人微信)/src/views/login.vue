<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { login,parseTokenServer } from '@/api/user.js'

const router = useRouter()

// 登录表单
const loginForm = ref({
  username: '',
  password: ''
})

// 验证规则
const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 16, message: '长度3-16个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '长度6-20个字符', trigger: 'blur' }
  ]
}

// 处理登录
const handleLogin = async () => {
  try {
    const res = await login(loginForm.value)
    // 确保token存储方式正确
    if (res?.data) {
      localStorage.setItem('Authorization', res.data)
      const parseToken = async () =>{
        const res2 = await parseTokenServer()
        if (res2?.data) {
          console.log(res2.data)
          console.log(res2.data)
          console.log(res2.data)
          console.log(res2.data)
          if( res2.data.group === 'admin'){
            ElMessage.success('登录成功')
            router.push('/')
            return
          }else{
            ElMessage.error('您不是管理员，无法登录')
            localStorage.removeItem('Authorization')
            router.push('/login')
            return
          }
        } else {
          throw new Error('登录凭证获取失败')
          return
        }
      }
      parseToken()
      // ElMessage.success('登录成功')
      // router.push('/')
    } else {
      throw new Error('登录凭证获取失败')
    }
  } catch (error) {
    ElMessage.error(error.message || '登录失败')
  }
}
</script>

<template>
  <div class="auth-container">
    <div class="background-wrapper">
      <div class="gradient-bg"></div>
    </div>
    
    <el-card class="auth-card">
      <div class="header">
        <h1 class="title">欢迎回来</h1>
        <p class="subtitle">请输入您的登录信息</p>
      </div>

      <el-form 
        :model="loginForm" 
        :rules="rules"
        label-position="top"
        @submit.prevent="handleLogin"
      >
        <el-form-item label="用户名" prop="username">
          <el-input
            v-model="loginForm.username"
            :prefix-icon="User"
            placeholder="请输入用户名"
            size="large"
            class="custom-input"
          />
        </el-form-item>

        <el-form-item label="密码" prop="password">
          <el-input
            v-model="loginForm.password"
            :prefix-icon="Lock"
            type="password"
            placeholder="请输入密码"
            show-password
            size="large"
            class="custom-input"
          />
        </el-form-item>

        <el-button 
          type="primary" 
          class="submit-btn"
          native-type="submit"
          size="large"
        >
          立即登录
        </el-button>
      </el-form>

      <div class="footer">
        <span class="tip">忘记密码？</span>
        <el-link type="primary" :underline="false">联系管理员</el-link>
      </div>
    </el-card>
  </div>
</template>

<style lang="scss" scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  position: relative;
  overflow: hidden;

  .background-wrapper {
    position: absolute;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    z-index: 0;
    
    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.05);
    }
  }

  .auth-card {
    width: 420px;
    padding: 40px;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
    position: relative;
    z-index: 1;
    background: rgba(255, 255, 255, 0.98);

    .header {
      text-align: center;
      margin-bottom: 36px;

      .title {
        font-size: 24px;
        color: #303133;
        margin-bottom: 8px;
        font-weight: 600;
      }

      .subtitle {
        color: #909399;
        font-size: 14px;
        margin: 0;
      }
    }

    .custom-input {
      :deep(.el-input__inner) {
        height: 48px;
        border-radius: 8px;
        transition: all 0.3s ease;

        &:focus {
          border-color: #409eff;
          box-shadow: 0 2px 8px rgba(64, 158, 255, 0.2);
        }
      }

      :deep(.el-input__prefix) {
        display: flex;
        align-items: center;
        padding-left: 12px;
      }
    }

    .submit-btn {
      width: 100%;
      margin-top: 24px;
      font-size: 16px;
      height: 48px;
      border-radius: 8px;
      letter-spacing: 2px;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(64, 158, 255, 0.3);
      }
    }

    .footer {
      margin-top: 24px;
      text-align: center;
      font-size: 14px;
      color: #909399;

      .tip {
        margin-right: 8px;
      }

      .el-link {
        font-weight: 500;
      }
    }
  }
}
</style>