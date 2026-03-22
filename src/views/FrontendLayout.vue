<template>
    <div class="frontend-layout">
        <header class="frontend-header">
            <div class="header-content">
                <div class="logo">
                    <div class="logo-icon">
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                        </svg>
                    </div>
                    <span class="logo-text">MindCare AI</span>
                </div>
                <nav class="main-nav">
                    <router-link to="/home" class="nav-link" active-class="active">首页</router-link>
                    <!-- 登录后才显示的导航 -->
                    <template v-if="isLogged">
                        <router-link to="/ai-chat" class="nav-link" active-class="active">AI咨询</router-link>
                        <router-link to="/emotional-journal" class="nav-link" active-class="active">情绪日记</router-link>
                        <router-link to="/knowledge-base" class="nav-link" active-class="active">知识库</router-link>
                        <div class="user-menu">
                            <span class="username">{{ username }}</span>
                            <button class="logout-btn" @click="handleLogout">
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                                    <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
                                </svg>
                                退出登录
                            </button>
                        </div>
                    </template>
                    <!-- 未登录显示登录按钮 -->
                    <template v-else>
                        <button class="login-btn" @click="goToLogin">
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                            </svg>
                            登录 / 注册
                        </button>
                    </template>
                </nav>
            </div>
        </header>
        <main class="frontend-main">
            <router-view></router-view>
        </main>
        <footer class="frontend-footer">
            <div class="footer-content">
                <p class="footer-text">© 2026 MindCare AI. All rights reserved.</p>
            </div>
        </footer>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';

const router = useRouter();
const isLogged = ref(false);
const username = ref('');

// 检查登录状态
const checkLoginStatus = () => {
    const token = localStorage.getItem('token');
    isLogged.value = token !== null;
    if (isLogged.value) {
        const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
        username.value = userInfo.username || '用户';
    }
};

// 跳转到登录页
const goToLogin = () => {
    router.push('/login');
};

// 退出登录
const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
    isLogged.value = false;
    username.value = '';
    ElMessage.success('已退出登录');
    router.push('/home');
};

onMounted(() => {
    checkLoginStatus();
});

// 暴露方法供子组件调用刷新登录状态
defineExpose({
    checkLoginStatus
});
</script>

<style scoped>
.frontend-layout {
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.frontend-header {
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(10px);
    padding: 1rem 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.header-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    display: flex;
    align-items: center;
    gap: 0.8rem;
}

.logo-icon {
    width: 36px;
    height: 36px;
    background: linear-gradient(135deg, #fff 0%, #f0f0f0 100%);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.logo-icon svg {
    color: #667eea;
}

.logo-text {
    font-size: 1.4rem;
    font-weight: 700;
    color: white;
    letter-spacing: 0.5px;
}

.main-nav {
    display: flex;
    gap: 2rem;
    align-items: center;
}

.nav-link {
    color: rgba(255, 255, 255, 0.9);
    text-decoration: none;
    font-size: 1rem;
    font-weight: 500;
    padding: 0.5rem 1rem;
    border-radius: 8px;
    transition: all 0.3s ease;
    position: relative;
}

.nav-link:hover {
    color: white;
    background: rgba(255, 255, 255, 0.1);
}

.nav-link.active {
    color: white;
    background: rgba(255, 255, 255, 0.2);
}

.nav-link.active::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 4px;
    height: 4px;
    background: white;
    border-radius: 50%;
}

.user-menu {
    display: flex;
    align-items: center;
    gap: 0.8rem;

    .username {
        color: white;
        font-size: 0.9rem;
        font-weight: 500;
    }
}

.logout-btn {
    background: rgba(255, 255, 255, 0.2);
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 8px;
    padding: 0.6rem 1.2rem;
    color: white;
    font-size: 0.9rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.logout-btn:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.login-btn {
    background: linear-gradient(135deg, #fff 0%, #f0f0f0 100%);
    border: none;
    border-radius: 8px;
    padding: 0.6rem 1.2rem;
    color: #667eea;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.login-btn:hover {
    background: linear-gradient(135deg, #e0e0e0 0%, #d0d0d0 100%);
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(255, 255, 255, 0.3);
}

.frontend-main {
    flex: 1;
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
}

.frontend-footer {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-top: 1px solid rgba(255, 255, 255, 0.15);
    padding: 1.5rem 0;
    margin-top: auto;
}

.footer-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
    text-align: center;
}

.footer-text {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.85rem;
    font-weight: 400;
    letter-spacing: 0.5px;
    margin: 0;
}
</style>