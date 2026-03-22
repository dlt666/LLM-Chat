<template>
  <el-header class="navbar">
    <div class="menu-toggle">
        <el-icon size="20">
            <Expand />
        </el-icon>
    </div>
    <div class="navbar-content">
      <div class="logo">后台管理系统</div>
      <div class="user-info">
        <el-dropdown @command="handleCommand">
            <div class="user-trigger">
                <img 
                    src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" 
                    class="user-avatar"
                    alt="用户头像"
                />
                <span class="username">管理员</span>
                <el-icon class="dropdown-icon">
                    <arrow-down />
                </el-icon>
            </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item>个人设置</el-dropdown-item>
              <el-dropdown-item>退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  </el-header>
</template>

<script setup>
import { ArrowDown, Expand } from '@element-plus/icons-vue'
const handleCommand = (command) => {
  if (command === 'logout') {
    // 退出登录逻辑
  }
}
</script>

<style scoped>
.menu-toggle {
    width: 44px;
    height: 44px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    background: transparent;
}

.menu-toggle:hover {
    background-color: #f0f5ff;
    transform: scale(1.05);
}

.menu-toggle:active {
    transform: scale(0.95);
}
.navbar {
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  padding: 0;
  height: 100px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #f0f0f0;
}

.navbar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 0 32px;
  max-width: 1400px;
  margin: 0 auto;
}

.logo {
  font-size: 22px;
  font-weight: 600;
  color: #2d3748;
  letter-spacing: 1px;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

.user-info {
  display: flex;
  align-items: center;
}

.user-trigger {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 16px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: transparent;
}

.user-trigger:hover {
  background-color: #f8fafc;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid #e2e8f0;
  transition: all 0.3s ease;
}

.user-trigger:hover .user-avatar {
  border-color: #409eff;
  transform: scale(1.05);
}

.username {
  font-size: 15px;
  font-weight: 500;
  color: #4a5568;
  transition: color 0.3s ease;
}

.user-trigger:hover .username {
  color: #2d3748;
}

.dropdown-icon {
  color: #a0aec0;
  transition: all 0.3s ease;
  font-size: 14px;
}

.user-trigger:hover .dropdown-icon {
  color: #409eff;
  transform: translateY(1px);
}

/* 下拉菜单样式优化 */
:deep(.el-dropdown-menu) {
  border-radius: 8px;
  padding: 8px 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: 1px solid #f0f0f0;
  min-width: 120px;
}

:deep(.el-dropdown-menu__item) {
  padding: 12px 20px;
  font-size: 14px;
  color: #4a5568;
  transition: all 0.2s ease;
}

:deep(.el-dropdown-menu__item:hover) {
  background-color: #f8fafc;
  color: #409eff;
}

:deep(.el-dropdown-menu__item:not(:last-child)) {
  border-bottom: 1px solid #f5f5f5;
}
</style>