<template>
    <div class="backend-layout">
        <el-container class="main-container">
            <Sidebar /> 
            <el-container>
                <el-header class="navbar-wrapper"><Navbar /></el-header>
                <el-main>
                    <router-view></router-view>
                </el-main>
            </el-container>
        </el-container>
    </div>
</template>

<script setup>
import Sidebar from './Sidebar.vue'
import Navbar from './Navbar.vue'
</script>
<style scoped>
.backend-layout {
  height: 100vh;
  .main-container {
    height: 100%;
  }
}
</style>

<style>
/* 全局样式覆盖 Element Plus 默认高度 */
.el-header.navbar-wrapper {
  height: 100px !important;
  line-height: 100px !important;
  padding: 0 !important;
}
</style>


