<template>
  <div class="container p-6">
    <div class="mb-6">
      <h1 class="text-2xl font-bold mb-2">⚙️ 系统管理</h1>
      <p class="text-gray-400">用户管理和系统统计</p>
    </div>

    <!-- 统计卡片 -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div class="stat-card">
        <div class="stat-icon">👥</div>
        <div>
          <div class="stat-title">总用户数</div>
          <div class="stat-value">{{ stats.total_users }}</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">✅</div>
        <div>
          <div class="stat-title">活跃用户</div>
          <div class="stat-value">{{ stats.active_users }}</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🔬</div>
        <div>
          <div class="stat-title">总预测次数</div>
          <div class="stat-value">{{ stats.total_predictions }}</div>
        </div>
      </div>
    </div>

    <!-- 用户管理 -->
    <div class="card">
      <div class="card-header flex justify-between items-center">
        <div>
          <h2 class="card-title">用户管理</h2>
          <p class="card-subtitle">管理系统用户账户</p>
        </div>
        <button @click="loadUsers" class="btn btn-secondary" :disabled="loading">
          <span v-if="loading" class="loading"></span>
          <span v-else>🔄</span>
          刷新
        </button>
      </div>

      <div v-if="loading && users.length === 0" class="text-center py-8">
        <div class="loading mx-auto mb-4"></div>
        <p class="text-gray-400">加载中...</p>
      </div>

      <div v-else-if="users.length === 0" class="text-center py-8">
        <div class="text-6xl mb-4">👤</div>
        <p class="text-gray-400">暂无用户数据</p>
      </div>

      <div v-else class="overflow-x-auto">
        <table class="table">
          <thead>
          <tr>
            <th>ID</th>
            <th>用户名</th>
            <th>邮箱</th>
            <th>角色</th>
            <th>状态</th>
            <th>注册时间</th>
            <th>操作</th>
          </tr>
          </thead>
          <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>{{ user.id }}</td>
            <td>{{ user.username }}</td>
            <td>{{ user.email }}</td>
            <td>
                <span :class="['badge', user.role === 'admin' ? 'badge-primary' : 'badge-secondary']">
                  {{ user.role === 'admin' ? '管理员' : '普通用户' }}
                </span>
            </td>
            <td>
                <span :class="['badge', user.is_active ? 'badge-success' : 'badge-error']">
                  {{ user.is_active ? '正常' : '停用' }}
                </span>
            </td>
            <td class="text-sm">{{ formatDate(user.created_at) }}</td>
            <td>
              <button
                  @click="toggleUserStatus(user)"
                  :class="['btn', 'btn-sm', user.is_active ? 'btn-danger' : 'btn-success']"
                  :disabled="user.role === 'admin' && user.id !== currentUserId"
              >
                {{ user.is_active ? '停用' : '启用' }}
              </button>
            </td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 确认对话框 -->
    <div v-if="showConfirmDialog" class="modal-overlay" @click="closeConfirmDialog">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3 class="text-lg font-semibold">确认操作</h3>
          <button @click="closeConfirmDialog" class="text-gray-400 hover:text-gray-200">✕</button>
        </div>
        <div class="modal-body">
          <p class="mb-4">
            确定要{{ pendingAction?.user.is_active ? '停用' : '启用' }}用户
            <strong>{{ pendingAction?.user.username }}</strong> 吗？
          </p>
          <div class="flex gap-2 justify-end">
            <button @click="closeConfirmDialog" class="btn btn-secondary">取消</button>
            <button
                @click="confirmToggleUser"
                :class="['btn', pendingAction?.user.is_active ? 'btn-danger' : 'btn-success']"
                :disabled="operationLoading"
            >
              <span v-if="operationLoading" class="loading"></span>
              确认
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 操作结果提示 -->
    <div v-if="message" :class="['alert', messageType === 'success' ? 'alert-success' : 'alert-error']"
         style="position: fixed; top: 100px; right: 20px; z-index: 1001; min-width: 300px;">
      {{ message }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import axios from 'axios'

interface User {
  id: number
  username: string
  email: string
  role: string
  is_active: boolean
  created_at: string
}

interface Stats {
  total_users: number
  active_users: number
  total_predictions: number
}

const authStore = useAuthStore()
const loading = ref(false)
const operationLoading = ref(false)
const users = ref<User[]>([])
const stats = ref<Stats>({
  total_users: 0,
  active_users: 0,
  total_predictions: 0
})

const showConfirmDialog = ref(false)
const pendingAction = ref<{ user: User } | null>(null)
const message = ref('')
const messageType = ref<'success' | 'error'>('success')

const currentUserId = computed(() => authStore.user?.id)

const loadUsers = async () => {
  loading.value = true
  try {
    const response = await axios.get('http://localhost:8000/api/admin/users')
    users.value = response.data
  } catch (error) {
    console.error('加载用户列表失败:', error)
    showMessage('加载用户列表失败', 'error')
  } finally {
    loading.value = false
  }
}

const loadStats = async () => {
  try {
    const response = await axios.get('http://localhost:8000/api/admin/stats')
    stats.value = response.data
  } catch (error) {
    console.error('加载统计数据失败:', error)
  }
}

const toggleUserStatus = (user: User) => {
  pendingAction.value = { user }
  showConfirmDialog.value = true
}

const confirmToggleUser = async () => {
  if (!pendingAction.value) return

  operationLoading.value = true
  try {
    await axios.put(`http://localhost:8000/api/admin/users/${pendingAction.value.user.id}/toggle`)

    // 更新本地用户状态
    const userIndex = users.value.findIndex(u => u.id === pendingAction.value!.user.id)
    if (userIndex !== -1) {
      users.value[userIndex].is_active = !users.value[userIndex].is_active
    }

    // 更新统计数据
    loadStats()

    showMessage(`用户已${pendingAction.value.user.is_active ? '停用' : '启用'}`, 'success')
    closeConfirmDialog()
  } catch (error: any) {
    showMessage(error.response?.data?.detail || '操作失败', 'error')
  } finally {
    operationLoading.value = false
  }
}

const closeConfirmDialog = () => {
  showConfirmDialog.value = false
  pendingAction.value = null
}

const showMessage = (msg: string, type: 'success' | 'error') => {
  message.value = msg
  messageType.value = type
  setTimeout(() => {
    message.value = ''
  }, 3000)
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleString('zh-CN')
}

onMounted(() => {
  loadUsers()
  loadStats()
})
</script>

<style scoped>
.stat-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: rgba(31, 41, 55, 0.8);
  border: 1px solid var(--gray-700);
  border-radius: 0.75rem;
  backdrop-filter: blur(10px);
}

.stat-icon {
  font-size: 2rem;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  width: 4rem;
  height: 4rem;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-title {
  font-size: 0.875rem;
  color: var(--gray-400);
  margin-bottom: 0.25rem;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--gray-100);
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
}

.badge-primary {
  background: rgba(59, 130, 246, 0.2);
  color: var(--primary);
  border: 1px solid var(--primary);
}

.badge-secondary {
  background: rgba(107, 114, 128, 0.2);
  color: var(--gray-400);
  border: 1px solid var(--gray-600);
}

.badge-success {
  background: rgba(16, 185, 129, 0.2);
  color: var(--success);
  border: 1px solid var(--success);
}

.badge-error {
  background: rgba(239, 68, 68, 0.2);
  color: var(--error);
  border: 1px solid var(--error);
}

.btn-sm {
  padding: 0.375rem 0.75rem;
  font-size: 0.75rem;
}

.btn-success {
  background: var(--success);
  color: white;
}

.btn-success:hover:not(:disabled) {
  background: #059669;
}

.grid {
  display: grid;
}

.grid-cols-1 {
  grid-template-columns: repeat(1, minmax(0, 1fr));
}

@media (min-width: 768px) {
  .md\:grid-cols-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.gap-4 {
  gap: 1rem;
}

.overflow-x-auto {
  overflow-x: auto;
}

/* 模态框样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.modal-content {
  background: var(--gray-800);
  border: 1px solid var(--gray-700);
  border-radius: 1rem;
  max-width: 500px;
  width: 100%;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid var(--gray-700);
}

.modal-body {
  padding: 1.5rem;
}
</style>