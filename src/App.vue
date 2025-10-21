<template>
  <div id="app">
    <!-- 顶部导航栏 -->
    <nav class="navbar" v-if="authStore.isAuthenticated">
      <div class="nav-container">
        <!-- 左侧品牌和导航 -->
        <div class="nav-left">
          <!-- 品牌logo -->
          <div class="brand-icon">🔬</div>
          <div class="nav-brand">
            <div class="brand-text">
              <span class="brand-name">摩擦系数预测系统</span>
              <span class="brand-tagline">AI驱动的科学预测</span>
            </div>
          </div>

          <!-- 导航菜单 -->
          <div class="nav-menu">
            <router-link
                to="/dashboard"
                class="nav-link"
                :class="{ active: $route.name === 'Dashboard' }"
            >
              <span class="nav-icon">📊</span>
              <span class="nav-text">预测分析</span>
              <div class="nav-indicator"></div>
            </router-link>

            <router-link
                to="/history"
                class="nav-link"
                :class="{ active: $route.name === 'History' }"
            >
              <span class="nav-icon">📈</span>
              <span class="nav-text">历史记录</span>
              <div class="nav-indicator"></div>
            </router-link>

            <!-- 新增PDF提取功能链接 -->
            <a
                href="http://localhost:20003"
                target="_blank"
                class="nav-link external-link"
                title="打开PDF数据提取系统"
            >
              <span class="nav-icon">📄</span>
              <span class="nav-text">PDF提取</span>
              <span class="external-indicator">↗</span>
              <div class="nav-indicator"></div>
            </a>

            <router-link
                v-if="authStore.isAdmin"
                to="/admin"
                class="nav-link"
                :class="{ active: $route.name === 'Admin' }"
            >
              <span class="nav-icon">⚙️</span>
              <span class="nav-text">用户管理</span>
              <div class="nav-indicator"></div>
            </router-link>
          </div>
        </div>

        <!-- 右侧用户信息和操作 -->
        <div class="nav-right">
          <!-- 快速状态 -->
          <div class="status-indicator">
            <div class="status-dot online"></div>
            <span class="status-text">系统正常</span>
          </div>

          <!-- 用户菜单 -->
          <div class="user-menu" @click="toggleUserDropdown" ref="userMenuRef">
            <div class="user-avatar">
              <span class="avatar-text">{{ getUserInitials() }}</span>
            </div>
            <div class="user-info">
              <span class="user-name">{{ authStore.user?.username }}</span>
              <span class="user-role">{{ getUserRoleText() }}</span>
            </div>
            <div class="dropdown-arrow" :class="{ rotated: showUserDropdown }">▼</div>

            <!-- 下拉菜单 -->
            <transition name="dropdown">
              <div v-if="showUserDropdown" class="user-dropdown">
                <div class="dropdown-header">
                  <div class="user-avatar large">
                    <span class="avatar-text">{{ getUserInitials() }}</span>
                  </div>
                  <div class="user-details">
                    <div class="user-name">{{ authStore.user?.username }}</div>
                    <div class="user-email">{{ authStore.user?.email }}</div>
                    <div class="user-badge">{{ getUserRoleText() }}</div>
                  </div>
                </div>

                <div class="dropdown-divider"></div>

                <div class="dropdown-menu">
                  <router-link to="/profile" class="dropdown-item">
                    <span class="item-icon">👤</span>
                    <span class="item-text">个人资料</span>
                  </router-link>

                  <router-link to="/settings" class="dropdown-item">
                    <span class="item-icon">⚙️</span>
                    <span class="item-text">系统设置</span>
                  </router-link>

                  <div class="dropdown-divider"></div>

                  <button @click="handleLogout" class="dropdown-item logout">
                    <span class="item-icon">🚪</span>
                    <span class="item-text">退出登录</span>
                  </button>
                </div>
              </div>
            </transition>
          </div>
        </div>
      </div>

      <!-- 导航栏底部边框 -->
      <div class="nav-border"></div>
    </nav>

    <!-- 主要内容区域 -->
    <main class="main-content" :class="{ 'with-nav': authStore.isAuthenticated }">
      <router-view />
    </main>

    <!-- 全局加载遮罩 -->
    <transition name="fade">
      <div v-if="globalLoading" class="global-loading">
        <div class="loading-content">
          <div class="loading-spinner"></div>
          <div class="loading-text">系统初始化中...</div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from './stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const showUserDropdown = ref(false)
const userMenuRef = ref<HTMLElement>()
const globalLoading = ref(false)

const toggleUserDropdown = () => {
  showUserDropdown.value = !showUserDropdown.value
}

const closeUserDropdown = (event: Event) => {
  if (userMenuRef.value && !userMenuRef.value.contains(event.target as Node)) {
    showUserDropdown.value = false
  }
}

const handleLogout = () => {
  globalLoading.value = true
  setTimeout(() => {
    authStore.logout()
    router.push('/login')
    globalLoading.value = false
  }, 800)
}

const getUserInitials = () => {
  const username = authStore.user?.username || 'User'
  return username.substring(0, 2).toUpperCase()
}

const getUserRoleText = () => {
  return authStore.user?.role === 'admin' ? '管理员' : '普通用户'
}

onMounted(() => {
  document.addEventListener('click', closeUserDropdown)
})

onUnmounted(() => {
  document.removeEventListener('click', closeUserDropdown)
})
</script>

<style scoped>
/* 导航栏样式 */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  height: 4rem;
  position: relative;
}

/* 左侧导航 */
.nav-left {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-icon {
  font-size: 2rem;
  background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-md);
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
}

.brand-tagline {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  font-weight: 500;
}

/* 导航菜单 */
.nav-menu {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
}

.nav-link {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  color: var(--text-secondary);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  font-weight: 500;
  font-size: 0.875rem;
}

.nav-link:hover {
  color: var(--primary);
  background: rgba(217, 119, 6, 0.1);
  transform: translateY(-1px);
}

.nav-link.active {
  color: var(--primary);
  background: rgba(217, 119, 6, 0.1);
  font-weight: 600;
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: -0.5rem;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  height: 3px;
  background: linear-gradient(90deg, var(--primary) 0%, var(--accent) 100%);
  border-radius: 2px;
}

/* 外部链接特殊样式 */
.nav-link.external-link {
  position: relative;
}

.nav-link.external-link:hover {
  background: rgba(59, 130, 246, 0.1);
  color: var(--accent);
}

.external-indicator {
  font-size: 0.75rem;
  margin-left: 0.25rem;
  opacity: 0.7;
  transition: all 0.2s ease;
}

.nav-link.external-link:hover .external-indicator {
  opacity: 1;
  transform: translateY(-1px);
}

.nav-icon {
  font-size: 1rem;
}

.nav-text {
  font-size: 0.875rem;
}

.nav-indicator {
  display: none;
}

/* 右侧导航 */
.nav-right {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.2);
  border-radius: 2rem;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
  animation: pulse 2s infinite;
}

.status-text {
  font-size: 0.75rem;
  color: #047857;
  font-weight: 500;
}

/* 用户菜单 */
.user-menu {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid transparent;
}

.user-menu:hover {
  background: var(--bg-hover);
  border-color: var(--border-medium);
}

.user-avatar {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 0.75rem;
  box-shadow: var(--shadow-sm);
}

.user-avatar.large {
  width: 3rem;
  height: 3rem;
  font-size: 1rem;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.user-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.2;
}

.user-role {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  font-weight: 500;
}

.dropdown-arrow {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  transition: transform 0.2s ease;
}

.dropdown-arrow.rotated {
  transform: rotate(180deg);
}

/* 用户下拉菜单 */
.user-dropdown {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  width: 280px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  overflow: hidden;
  z-index: 100;
}

.dropdown-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, rgba(217, 119, 6, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%);
}

.user-details {
  flex: 1;
}

.user-details .user-name {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.user-email {
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-bottom: 0.5rem;
}

.user-badge {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  background: rgba(217, 119, 6, 0.1);
  color: var(--primary);
  border: 1px solid rgba(217, 119, 6, 0.2);
  border-radius: 1rem;
  font-size: 0.625rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.025em;
}

.dropdown-divider {
  height: 1px;
  background: var(--border-light);
  margin: 0;
}

.dropdown-menu {
  padding: 0.5rem;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 0.75rem;
  border: none;
  background: none;
  color: var(--text-primary);
  text-decoration: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.875rem;
  font-weight: 500;
}

.dropdown-item:hover {
  background: var(--bg-hover);
  color: var(--primary);
}

.dropdown-item.logout {
  color: var(--error);
}

.dropdown-item.logout:hover {
  background: rgba(239, 68, 68, 0.1);
  color: var(--error);
}

.item-icon {
  font-size: 1rem;
  width: 1.25rem;
  text-align: center;
}

.item-text {
  flex: 1;
}

/* 导航栏边框 */
.nav-border {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, var(--primary) 50%, transparent 100%);
  opacity: 0.3;
}

/* 主内容区域 */
.main-content {
  min-height: 100vh;
  transition: padding-top 0.3s ease;
}

.main-content.with-nav {
  padding-top: 4rem;
}

/* 全局加载 */
.global-loading {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.loading-content {
  text-align: center;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(217, 119, 6, 0.3);
  border-radius: 50%;
  border-top-color: var(--primary);
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

.loading-text {
  color: var(--text-secondary);
  font-size: 0.875rem;
  font-weight: 500;
}

/* 动画 */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.95);
}

.dropdown-enter-to,
.dropdown-leave-from {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .nav-container {
    padding: 0 1rem;
  }

  .nav-left {
    gap: 1rem;
  }

  .brand-text {
    display: none;
  }

  .nav-text {
    display: none;
  }

  .nav-link {
    padding: 0.75rem;
  }

  .external-indicator {
    display: none;
  }
}

@media (max-width: 768px) {
  .nav-container {
    height: 3.5rem;
  }

  .main-content.with-nav {
    padding-top: 3.5rem;
  }

  .status-indicator {
    display: none;
  }

  .user-info {
    display: none;
  }

  .user-dropdown {
    width: 240px;
  }

  .nav-menu {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: var(--bg-elevated);
    border-top: 1px solid var(--border-light);
    padding: 0.5rem;
    justify-content: space-around;
    box-shadow: var(--shadow-lg);
  }

  .nav-link {
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.5rem;
    font-size: 0.75rem;
  }

  .nav-icon {
    font-size: 1.25rem;
  }

  .nav-text {
    display: block;
    font-size: 0.625rem;
  }

  .nav-indicator {
    display: none;
  }

  .main-content.with-nav {
    padding-bottom: 4rem;
  }

  .external-indicator {
    display: none;
  }
}
</style>