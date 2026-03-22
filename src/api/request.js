import axios from 'axios'
import { ElMessage } from 'element-plus'

// API 基础地址 - 生产环境使用完整URL，开发环境使用代理
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

// 创建 axios 实例
const service = axios.create({
    baseURL: API_BASE_URL, // 设置基础URL
    timeout: 30000, // 请求超时时间 30 秒
    headers: {
        'Content-Type': 'application/json'
    }
})

// 请求拦截器
service.interceptors.request.use(
    config => {
        // 从 localStorage 获取 token
        const token = localStorage.getItem('token')
        // 如果有token，添加到请求头（登录和注册接口不需要token）
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`
        }
        return config
    },
    error => {
        console.error('请求错误:', error)
        return Promise.reject(error)
    }
)

// 响应拦截器
service.interceptors.response.use(
    response => {
        const res = response.data
        // 如果返回的状态码不是 200 或 "200"，说明接口有问题
        // 兼容数字和字符串类型的code
        if (res.code && res.code !== 200 && res.code !== '200') {
            ElMessage.error(res.message || res.msg || '请求失败')
            return Promise.reject(new Error(res.message || res.msg || '请求失败'))
        }
        return res
    },
    error => {
        console.error('响应错误:', error)
        const message = error.response?.data?.message || error.message || '网络错误'
        ElMessage.error(message)
        return Promise.reject(error)
    }
)

export default service
