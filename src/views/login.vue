<template>
  <div class="login-container">
    <div class="login-box">
      <div class="login-header">
        <div class="logo-icon">
          <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
          </svg>
        </div>
        <h1 class="login-title">{{ isLogin ? '欢迎回来' : '创建账号' }}</h1>
        <p class="login-subtitle">{{ isLogin ? '登录您的 MindCare AI 账号' : '注册成为 MindCare AI 用户' }}</p>
      </div>

      <!-- 登录表单 -->
      <el-form
        v-if="isLogin"
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        class="login-form"
        @keyup.enter="handleLogin"
      >
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            size="large"
            :prefix-icon="User"
          />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            :prefix-icon="Lock"
            show-password
          />
        </el-form-item>
        <el-button
          type="primary"
          size="large"
          class="submit-btn"
          :loading="loading"
          @click="handleLogin"
        >
          登录
        </el-button>
      </el-form>

      <!-- 注册表单 -->
      <el-form
        v-else
        ref="registerFormRef"
        :model="registerForm"
        :rules="registerRules"
        class="login-form"
        @keyup.enter="handleRegister"
      >
        <el-form-item prop="username">
          <el-input
            v-model="registerForm.username"
            placeholder="请输入用户名"
            size="large"
            :prefix-icon="User"
          />
        </el-form-item>
        <el-form-item prop="email">
          <el-input
            v-model="registerForm.email"
            placeholder="请输入邮箱"
            size="large"
            :prefix-icon="Message"
          />
        </el-form-item>
        <el-form-item prop="nickname">
          <el-input
            v-model="registerForm.nickname"
            placeholder="请输入昵称（可选）"
            size="large"
            :prefix-icon="User"
          />
        </el-form-item>
        <el-form-item prop="phone">
          <el-input
            v-model="registerForm.phone"
            placeholder="请输入手机号（可选）"
            size="large"
            :prefix-icon="Phone"
          />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="registerForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            :prefix-icon="Lock"
            show-password
          />
        </el-form-item>
        <el-form-item prop="confirmPassword">
          <el-input
            v-model="registerForm.confirmPassword"
            type="password"
            placeholder="请确认密码"
            size="large"
            :prefix-icon="Lock"
            show-password
          />
        </el-form-item>
        <el-form-item prop="gender" class="gender-select">
          <el-radio-group v-model="registerForm.gender">
            <el-radio :label="1">男</el-radio>
            <el-radio :label="2">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-button
          type="primary"
          size="large"
          class="submit-btn"
          :loading="loading"
          @click="handleRegister"
        >
          注册
        </el-button>
      </el-form>

      <div class="switch-mode">
        <span>{{ isLogin ? '还没有账号？' : '已有账号？' }}</span>
        <el-button type="primary" link @click="switchMode">
          {{ isLogin ? '立即注册' : '立即登录' }}
        </el-button>
      </div>

      <div class="back-home">
        <el-button type="info" link @click="$router.push('/home')">
          ← 返回首页
        </el-button>
      </div>
      
      <!-- 调试用：直接测试接口 -->
      <div v-if="false" class="debug-section">
        <el-divider>调试区域</el-divider>
        <el-button size="small" @click="testRegisterAPI">测试注册接口</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Lock, Message, Phone } from '@element-plus/icons-vue'
import { userLogin, userRegister } from '../api/frontend'
import axios from 'axios'

const router = useRouter()
const isLogin = ref(true)
const loading = ref(false)
const loginFormRef = ref()
const registerFormRef = ref()

// 登录表单
const loginForm = reactive({
  username: '',
  password: ''
})

// 注册表单
const registerForm = reactive({
  "username": '',
  "email": '',
  "nickname": '',
  "Phone": '',
  "password": '',
  "confirmPassword": '',
  "gender": 1,  // 默认男
  "userType": 1 // 默认普通用户
})

// 登录表单验证规则
const loginRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度应为3-20个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度应为6-20个字符', trigger: 'blur' }
  ]
}

// 注册表单验证规则
const registerRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度应为3-20个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  nickname: [
    { max: 20, message: '昵称长度不应超过20个字符', trigger: 'blur' }
  ],
  phone: [
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号格式', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度应为6-20个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== registerForm.password) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  gender: [
    { required: true, message: '请选择性别', trigger: 'change' }
  ]
}

// 切换登录/注册模式
const switchMode = () => {
  isLogin.value = !isLogin.value
  // 重置表单
  if (isLogin.value) {
    registerFormRef.value?.resetFields()
  } else {
    loginFormRef.value?.resetFields()
  }
}

// 处理登录
const handleLogin = async () => {
  try {
    await loginFormRef.value.validate()
    loading.value = true
    
    const res = await userLogin({
      username: loginForm.username,
      password: loginForm.password
    })
    
    // 兼容字符串和数字类型的code
    if (res.code === 200 || res.code === '200' || res.success === true) {
      // 保存token到localStorage
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('userInfo', JSON.stringify(res.data.userInfo || {}))
      ElMessage.success('登录成功')
      router.push('/home')
    } else {
      ElMessage.error(res.message || '登录失败')
    }
  } catch (error) {
    console.error('登录错误:', error)
    ElMessage.error(error.response?.data?.message || '登录失败，请检查网络')
  } finally {
    loading.value = false
  }
}

// 处理注册
const handleRegister = async () => {
  try {
    await registerFormRef.value.validate()
    loading.value = true
    
    // 构建请求数据
    const requestData = {
      username: registerForm.username,
      email: registerForm.email,
      nickname: registerForm.nickname || registerForm.username,
      phone: registerForm.phone || '',
      password: registerForm.password,
      confirmPassword: registerForm.confirmPassword,
      gender: Number(registerForm.gender),
      userType: Number(registerForm.userType)
    }
    
    console.log('注册请求数据:', JSON.stringify(requestData, null, 2))
    
    const res = await userRegister(requestData)
    
    console.log('注册响应:', res)
    
    // 根据后端返回格式判断成功/失败
    if (res.code === 200 || res.code === "200" || res.success === true) {
      ElMessage.success('注册成功，请登录')
      isLogin.value = true
      registerFormRef.value.resetFields()
    } else {
      ElMessage.error(res.message || res.msg || '注册失败')
    }
  } catch (error) {
    console.error('注册错误详情:', error)
    if (error.response) {
      // 服务器返回了错误响应
      console.error('错误状态:', error.response.status)
      console.error('错误数据:', error.response.data)
      const errorMsg = error.response.data?.message || error.response.data?.msg || `注册失败: ${error.response.status}`
      ElMessage.error(errorMsg)
    } else if (error.request) {
      // 请求发送了但没有收到响应
      console.error('没有收到响应:', error.request)
      ElMessage.error('无法连接到服务器，请检查网络或联系管理员')
    } else {
      // 其他错误
      ElMessage.error('注册失败: ' + error.message)
    }
  } finally {
    loading.value = false
  }
}

// 调试：直接测试注册接口
const testRegisterAPI = async () => {
  try {
    const testData = {
      username: 'testuser' + Date.now(),
      email: 'test' + Date.now() + '@example.com',
      password: '123456',
      confirmPassword: '123456',
      gender: 1,
      userType: 1
    }
    
    console.log('测试数据:', testData)
    
    // 使用axios直接请求，绕过拦截器
    const res = await axios.post('/api/user/add', testData, {
      headers: {
        'Content-Type': 'application/json'
      }
    })
    
    console.log('测试响应:', res.data)
    ElMessage.info('测试完成，查看控制台')
  } catch (error) {
    console.error('测试错误:', error)
    ElMessage.error('测试失败: ' + error.message)
  }
}
</script>

<style scoped lang="scss">
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
}

.login-box {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 3rem;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;

  .logo-icon {
    width: 64px;
    height: 64px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
    box-shadow: 0 8px 24px rgba(102, 126, 234, 0.3);

    svg {
      color: white;
    }
  }

  .login-title {
    font-size: 1.8rem;
    font-weight: 700;
    color: #333;
    margin-bottom: 0.5rem;
  }

  .login-subtitle {
    font-size: 1rem;
    color: #666;
  }
}

.login-form {
  .el-form-item {
    margin-bottom: 1.25rem;
  }

  :deep(.el-input__wrapper) {
    border-radius: 12px;
    padding: 0.5rem 1rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
    border: 1px solid #e4e7ed;

    &:hover, &:focus {
      border-color: #667eea;
    }
  }

  :deep(.el-input__inner) {
    font-size: 1rem;
  }
}

.submit-btn {
  width: 100%;
  height: 48px;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  margin-top: 0.5rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
  }
}

.gender-select {
  :deep(.el-radio-group) {
    display: flex;
    justify-content: center;
    gap: 2rem;
  }

  :deep(.el-radio) {
    margin-right: 0;
  }
}

.switch-mode {
  text-align: center;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e4e7ed;

  span {
    color: #666;
    font-size: 0.95rem;
  }
}

.back-home {
  text-align: center;
  margin-top: 1rem;
}

@media (max-width: 480px) {
  .login-box {
    padding: 2rem;
  }

  .login-header {
    .login-title {
      font-size: 1.5rem;
    }
  }
}
</style>
