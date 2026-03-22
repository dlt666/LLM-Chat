import { createRouter, createWebHistory } from 'vue-router'
import BackendLayout from '../components/BackendLayout.vue'
import FrontendLayout from '../views/FrontendLayout.vue'

//路由配置
const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/login.vue'),
    meta: {
      title: '登录/注册',
      public: true
    }
  },
  {
    path: '/',
    name: 'frontend',
    component: FrontendLayout,
    redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'home',
        component: () => import('@/views/home.vue'),
        meta: { 
          title: '首页',
          icon: 'Home'
        }
      },
      {
        path: 'ai-chat',
        name: 'ai-chat',
        component: () => import('@/views/ai-chat.vue'),
        meta: { 
          title: 'AI咨询',
          icon: 'Message'
        }
      },
      {
        path: 'emotional-journal',
        name: 'emotional-journal',
        component: () => import('@/views/emotional-journal.vue'),
        meta: { 
          title: '情绪日记',
          icon: 'User'
        }
      },
      {
        path: 'knowledge-base',
        name: 'knowledge-base',
        component: () => import('@/views/knowledge-base.vue'),
        meta: { 
          title: '知识库',
          icon: 'DataLine'
        }
      }

    ]
  },
  {
    path: '/back',
    name: 'backend',
    component: BackendLayout,
    children: [
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('@/views/dashboard.vue'),
        meta: { 
          title: '数据分析',
          icon: 'PieChart'
        }
      },
      {
        path: 'knowledge',
        name: 'knowledge',
        component: () => import('@/views/knowledge.vue'),
        meta: { 
          title: '知识文章',
          icon: 'DataLine'
        }
      },
      {
        path: 'consultations',
        name: 'consultations',
        component: () => import('@/views/consultations.vue'),
        meta: { 
          title: '咨询记录',
          icon: 'Message'
        }
      },
      {
        path: 'emotional',
        name: 'emotional',
        component: () => import('@/views/emotional.vue'),
        meta: { 
          title: '情绪日志',
          icon: 'User'
        }
      }
    ]
  }
]

const router = createRouter({ 
    history: createWebHistory(),
    routes: routes
})

export default router
