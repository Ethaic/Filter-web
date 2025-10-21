<template>
  <div class="login-container">
    <!-- 背景装饰 -->
    <div class="bg-decoration">
      <div class="decoration-circle circle-1"></div>
      <div class="decoration-circle circle-2"></div>
      <div class="decoration-circle circle-3"></div>
    </div>

    <div class="login-wrapper">
      <div class="login-card">
        <!-- 品牌标识 -->
        <div class="brand-section">
          <div class="brand-icon">🔬</div>
          <h1 class="brand-title">摩擦系数预测系统</h1>
          <p class="brand-subtitle">基于机器学习的科学预测平台</p>
        </div>

        <!-- 表单切换器 -->
        <div class="form-toggle">
          <button
              @click="setMode(false)"
              :class="['toggle-btn', { active: !isRegister }]"
          >
            登录
          </button>
          <button
              @click="setMode(true)"
              :class="['toggle-btn', { active: isRegister }]"
          >
            注册
          </button>
        </div>

        <!-- 消息提示 -->
        <transition name="slide-down">
          <div v-if="message" :class="['message-alert', messageType]">
            <div class="message-icon">
              {{ messageType === 'success' ? '✅' : '⚠️' }}
            </div>
            <span>{{ message }}</span>
          </div>
        </transition>

        <!-- 登录/注册表单 -->
        <div class="form-container">
          <form @submit.prevent="handleSubmit" class="auth-form">
            <!-- 用户名输入 -->
            <div class="input-group">
              <label class="input-label">
                <span class="label-text">用户名</span>
                <span class="label-required">*</span>
              </label>
              <div class="input-wrapper">
                <div class="input-icon">👤</div>
                <input
                    v-model="form.username"
                    type="text"
                    class="form-input"
                    placeholder="请输入用户名"
                    required
                />
              </div>
            </div>

            <!-- 邮箱输入（仅注册时显示） -->
            <transition name="slide-down">
              <div v-if="isRegister" class="input-group">
                <label class="input-label">
                  <span class="label-text">邮箱地址</span>
                  <span class="label-required">*</span>
                </label>
                <div class="input-wrapper">
                  <div class="input-icon">📧</div>
                  <input
                      v-model="form.email"
                      type="email"
                      class="form-input"
                      placeholder="请输入邮箱地址"
                      required
                  />
                </div>
              </div>
            </transition>

            <!-- 密码输入 -->
            <div class="input-group">
              <label class="input-label">
                <span class="label-text">密码</span>
                <span class="label-required">*</span>
              </label>
              <div class="input-wrapper">
                <div class="input-icon">🔒</div>
                <input
                    v-model="form.password"
                    :type="showPassword ? 'text' : 'password'"
                    class="form-input"
                    placeholder="请输入密码"
                    required
                />
                <button
                    type="button"
                    @click="showPassword = !showPassword"
                    class="password-toggle"
                >
                  {{ showPassword ? '👁️' : '👁️‍🗨️' }}
                </button>
              </div>
            </div>

            <!-- 提交按钮 -->
            <button
                type="submit"
                class="submit-btn"
                :disabled="authStore.loading"
            >
              <span v-if="authStore.loading" class="loading-spinner"></span>
              <span v-else class="btn-icon">{{ isRegister ? '🚀' : '✨' }}</span>
              <span class="btn-text">{{ isRegister ? '创建账户' : '立即登录' }}</span>
            </button>
          </form>
        </div>

        <!-- 底部信息 -->
        <div class="footer-section">
          <div class="feature-list">
            <div class="feature-item">
              <span class="feature-icon">🎯</span>
              <span>智能预测</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">📊</span>
              <span>精准分析</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">🔬</span>
              <span>科学决策</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const isRegister = ref(false)
const showPassword = ref(false)
const message = ref('')
const messageType = ref<'success' | 'error'>('error')

const form = reactive({
  username: '',
  email: '',
  password: ''
})

const setMode = (register: boolean) => {
  isRegister.value = register
  message.value = ''
  form.email = ''
  form.password = ''
}

const handleSubmit = async () => {
  message.value = ''

  if (isRegister.value) {
    const result = await authStore.register(form)
    if (result.success) {
      message.value = '注册成功！请登录'
      messageType.value = 'success'
      setTimeout(() => {
        setMode(false)
      }, 1000)
    } else {
      message.value = result.message
      messageType.value = 'error'
    }
  } else {
    const result = await authStore.login({
      username: form.username,
      password: form.password
    })

    if (result.success) {
      router.push('/dashboard')
    } else {
      message.value = result.message
      messageType.value = 'error'
    }
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  position: relative;
  background: linear-gradient(135deg, #FEFDF8 0%, #FAF9F5 50%, #F5F4F0 100%);
  overflow: hidden;
}

/* 背景装饰 */
.bg-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 0;
}

.decoration-circle {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(217, 119, 6, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%);
  animation: float 6s ease-in-out infinite;
}

.circle-1 {
  width: 300px;
  height: 300px;
  top: -100px;
  right: -100px;
  animation-delay: 0s;
}

.circle-2 {
  width: 200px;
  height: 200px;
  bottom: -50px;
  left: -50px;
  animation-delay: 2s;
}

.circle-3 {
  width: 150px;
  height: 150px;
  top: 50%;
  left: 10%;
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(180deg); }
}

.login-wrapper {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 440px;
}

.login-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(217, 119, 6, 0.1);
  border-radius: 24px;
  box-shadow:
      0 20px 25px -5px rgba(0, 0, 0, 0.1),
      0 10px 10px -5px rgba(0, 0, 0, 0.04),
      0 0 0 1px rgba(217, 119, 6, 0.05);
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.login-card:hover {
  box-shadow:
      0 25px 50px -12px rgba(0, 0, 0, 0.15),
      0 0 0 1px rgba(217, 119, 6, 0.1);
  transform: translateY(-4px);
}

/* 品牌区域 */
.brand-section {
  text-align: center;
  padding: 3rem 2rem 2rem;
  background: linear-gradient(135deg, rgba(217, 119, 6, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%);
}

.brand-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  display: inline-block;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.brand-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
  background: linear-gradient(135deg, #D97706 0%, #3B82F6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.brand-subtitle {
  color: var(--text-secondary);
  font-size: 0.875rem;
  font-weight: 500;
}

/* 表单切换器 */
.form-toggle {
  display: flex;
  padding: 0.5rem;
  margin: 2rem;
  background: var(--bg-tertiary);
  border-radius: 16px;
  gap: 0.5rem;
}

.toggle-btn {
  flex: 1;
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 12px;
  font-weight: 500;
  font-size: 0.875rem;
  color: var(--text-secondary);
  background: transparent;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.toggle-btn.active {
  background: var(--bg-elevated);
  color: var(--primary);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transform: translateY(-1px);
}

/* 消息提示 */
.message-alert {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  margin: 0 2rem 1rem;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 500;
  border: 1px solid;
}

.message-alert.success {
  background: rgba(16, 185, 129, 0.1);
  border-color: #10B981;
  color: #047857;
}

.message-alert.error {
  background: rgba(239, 68, 68, 0.1);
  border-color: #EF4444;
  color: #B91C1C;
}

.message-icon {
  font-size: 1.25rem;
}

/* 表单容器 */
.form-container {
  padding: 0 2rem 2rem;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* 输入组 */
.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.input-label {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-primary);
}

.label-required {
  color: var(--error);
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 1rem;
  z-index: 1;
  font-size: 1.125rem;
  color: var(--text-tertiary);
}

.form-input {
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  border: 1px solid var(--border-medium);
  border-radius: 12px;
  background: var(--bg-elevated);
  color: var(--text-primary);
  font-size: 0.875rem;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.form-input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow:
      0 0 0 3px rgba(217, 119, 6, 0.1),
      0 4px 6px -1px rgba(0, 0, 0, 0.1);
  background: var(--bg-elevated);
}

.form-input:focus + .input-icon {
  color: var(--primary);
}

.password-toggle {
  position: absolute;
  right: 1rem;
  background: none;
  border: none;
  color: var(--text-tertiary);
  cursor: pointer;
  font-size: 1.125rem;
  padding: 0.5rem;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.password-toggle:hover {
  color: var(--primary);
  background: rgba(217, 119, 6, 0.1);
}

/* 提交按钮 */
.submit-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  width: 100%;
  padding: 1rem 1.5rem;
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow:
      0 4px 6px -1px rgba(217, 119, 6, 0.4),
      0 2px 4px -1px rgba(217, 119, 6, 0.2);
  position: relative;
  overflow: hidden;
}

.submit-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%);
  box-shadow:
      0 6px 20px -6px rgba(217, 119, 6, 0.5),
      0 4px 6px -1px rgba(217, 119, 6, 0.3);
  transform: translateY(-1px);
}

.submit-btn:active:not(:disabled) {
  transform: translateY(0);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 1s linear infinite;
}

.btn-icon {
  font-size: 1.125rem;
}

.btn-text {
  font-weight: 600;
}

/* 底部区域 */
.footer-section {
  padding: 1.5rem 2rem 2rem;
  background: linear-gradient(135deg, rgba(217, 119, 6, 0.02) 0%, rgba(59, 130, 246, 0.02) 100%);
  border-top: 1px solid var(--border-light);
}

.feature-list {
  display: flex;
  justify-content: space-around;
  gap: 1rem;
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: var(--text-secondary);
  font-weight: 500;
}

.feature-icon {
  font-size: 1.5rem;
  padding: 0.5rem;
  background: rgba(217, 119, 6, 0.1);
  border-radius: 8px;
}

/* 动画 */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
  max-height: 0;
  padding: 0;
  margin: 0;
}

.slide-down-enter-to,
.slide-down-leave-from {
  opacity: 1;
  transform: translateY(0);
  max-height: 100px;
}

/* 响应式设计 */
@media (max-width: 480px) {
  .login-container {
    padding: 1rem;
  }

  .brand-section {
    padding: 2rem 1.5rem 1.5rem;
  }

  .brand-title {
    font-size: 1.5rem;
  }

  .form-container {
    padding: 0 1.5rem 1.5rem;
  }

  .form-toggle {
    margin: 1.5rem;
  }

  .feature-list {
    flex-direction: column;
    gap: 1rem;
  }

  .feature-item {
    flex-direction: row;
    justify-content: flex-start;
  }
}
</style>