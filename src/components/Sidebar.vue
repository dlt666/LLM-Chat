<template>
  <el-aside width="300px" class="sidebar">
    <el-menu
      default-active="/back/dashboard"
      background-color="#ffffff"
      text-color="#333333"
      active-text-color="#409eff"
      @open="handleOpen"
      @close="handleClose"
      @select="handleMenuItemClick"
      class="sidebar-menu"
    >
    <div class="brand">
        <el-image :src=iconUrl alt="Logo" />
        <div class="info-card">
            <h1 class="brand-title">心理健康AI助手</h1>
            <p class="brand-subtitle">管理后台</p>
        </div>
    </div>
      <el-menu-item 
        v-for="item in backendRoutes" 
        :key="item.path" 
        :index="'/back/' + item.path"
      >
        <el-icon>
          <component :is="getIconComponent(item.meta.icon)" />
        </el-icon>
        <span>{{ item.meta.title }}</span>
      </el-menu-item>
    </el-menu>
  </el-aside>
</template>

<script setup>
import {
  Document,
  Menu as IconMenu,
  Location,
  Setting,
  PieChart,
  DataLine,
  Message,
  User,
} from '@element-plus/icons-vue'

import { useRouter } from 'vue-router'

const iconUrl = new URL('/src/assets/images/机器人.png', import.meta.url).href
const router = useRouter()

// 获取后端路由配置
const backendRoutes = router.options.routes.find(route => route.path === '/back')?.children || []

// 图标映射函数
const getIconComponent = (iconName) => {
  const iconMap = {
    'PieChart': PieChart,
    'DataLine': DataLine,
    'Message': Message,
    'User': User,
    'ChartLineSquare': DataLine // 处理不存在的图标
  }
  return iconMap[iconName] || Document
}

const handleOpen = (key, keyPath) => {
  console.log('菜单展开:', key, keyPath)
}

const handleClose = (key, keyPath) => {
  console.log('菜单收起:', key, keyPath)
}

const handleMenuItemClick = (index) => {
  router.push(index)
}
</script>

<style lang="scss" scoped>
.sidebar {
  height: 100vh;
  box-shadow: 2px 0 12px rgba(0, 0, 0, 0.08);
  border-right: 1px solid #ebeef5;
  
  .brand {
    display: flex;
    align-items: center;
    padding: 22px 18px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    gap: 14px;
    
    ::v-deep(.el-image) {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
      padding: 4px;
    }
    
    .info-card {
      flex: 1;
    }
    
    .brand-title {
      margin: 0 0 5px 0;
      font-size: 19px;
      font-weight: 600;
      color: white;
      letter-spacing: 0.8px;
    }
    
    .brand-subtitle {
      margin: 0;
      font-size: 13.5px;
      color: rgba(255, 255, 255, 0.9);
      font-weight: 300;
    }
  }
  
  .sidebar-menu {
    height: calc(100% - 95px);
    
    ::v-deep(.el-menu) {
      border-right: none;
    }
    
    ::v-deep(.el-menu-item) {
      height: 50px;
      line-height: 50px;
      font-size: 14.5px;
      transition: all 0.3s ease;
      padding-left: 22px !important;
      
      &:hover {
        background-color: #f0f7ff !important;
        color: #409eff !important;
      }
      
      &.is-active {
        background-color: #ecf5ff !important;
        color: #409eff !important;
        border-right: 3px solid #409eff;
      }
      
      .el-icon {
        margin-right: 13px;
        font-size: 17px;
        width: 20px;
        text-align: center;
      }
    }
  }
}
</style>