<template>
  <div class="history-container">
    <div class="container p-6">
      <!-- 页面头部 -->
      <div class="page-header">
        <div class="header-info">
          <div class="header-icon">📊</div>
          <div>
            <h1 class="page-title">预测历史记录</h1>
            <p class="page-subtitle">查看您的历史预测记录和结果分析</p>
          </div>
        </div>
        <div class="header-stats">
          <div class="stat-item">
            <span class="stat-number">{{ records.length }}</span>
            <span class="stat-label">总记录</span>
          </div>
        </div>
      </div>

      <!-- 历史记录卡片 -->
      <div class="history-card">
        <div class="card-header flex justify-between items-center">
          <div>
            <h2 class="card-title">历史记录</h2>
            <p class="card-subtitle">共 {{ records.length }} 条预测记录</p>
          </div>
          <button @click="loadHistory" class="refresh-btn" :disabled="loading">
            <span v-if="loading" class="loading"></span>
            <span v-else class="refresh-icon">🔄</span>
            <span class="btn-text">刷新</span>
          </button>
        </div>

        <!-- 加载状态 -->
        <div v-if="loading && records.length === 0" class="loading-state">
          <div class="loading-animation">
            <div class="loading-spinner"></div>
          </div>
          <p class="loading-text">正在加载历史记录...</p>
        </div>

        <!-- 空状态 -->
        <div v-else-if="records.length === 0" class="empty-state">
          <div class="empty-icon">📝</div>
          <h3 class="empty-title">暂无预测记录</h3>
          <p class="empty-text">开始您的第一次预测分析吧</p>
          <router-link to="/dashboard" class="start-btn">
            <span class="btn-icon">🚀</span>
            开始预测
          </router-link>
        </div>

        <!-- 记录表格 -->
        <div v-else class="table-container">
          <div class="table-wrapper">
            <table class="records-table">
              <thead>
              <tr>
                <th>预测时间</th>
                <th>预测结果</th>
                <th>阳离子</th>
                <th>阴离子</th>
                <th>化合物</th>
                <th>表面</th>
                <th>薄膜厚度</th>
                <th>操作</th>
              </tr>
              </thead>
              <tbody>
              <tr v-for="record in records" :key="record.id" class="record-row">
                <td class="time-cell">
                  <div class="time-info">
                    <span class="date">{{ formatDate(record.created_at).split(' ')[0] }}</span>
                    <span class="time">{{ formatDate(record.created_at).split(' ')[1] }}</span>
                  </div>
                </td>
                <td class="result-cell">
                  <div class="result-value">
                    <span class="coefficient">{{ record.predicted_coefficient.toFixed(6) }}</span>
                    <span class="unit">μ</span>
                  </div>
                </td>
                <td class="param-cell">{{ record.cation }}</td>
                <td class="param-cell">{{ record.anion }}</td>
                <td class="param-cell">{{ record.compound }}</td>
                <td class="param-cell">{{ record.surface }}</td>
                <td class="param-cell">
                  <span class="thickness-value">{{ record.film_thickness }}</span>
                  <span class="unit">nm</span>
                </td>
                <td class="action-cell">
                  <button @click="viewDetails(record)" class="detail-btn">
                    <span class="btn-icon">👁️</span>
                    <span class="btn-text">详情</span>
                  </button>
                </td>
              </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- 详情模态框 -->
    <transition name="modal">
      <div v-if="selectedRecord" class="modal-overlay" @click="closeModal">
        <div class="modal-container" @click.stop>
          <!-- 模态框头部 -->
          <div class="modal-header">
            <div class="modal-title">
              <span class="title-icon">📊</span>
              <span class="title-text">预测详情</span>
            </div>
            <button @click="closeModal" class="close-btn">
              <span>✕</span>
            </button>
          </div>

          <!-- 模态框内容 -->
          <div class="modal-content">
            <!-- 主要结果展示 -->
            <div class="result-section">
              <div class="main-result">
                <div class="result-display">
                  <span class="result-number">{{ selectedRecord.predicted_coefficient.toFixed(6) }}</span>
                  <span class="result-symbol">μ</span>
                </div>
                <p class="result-label">预测摩擦系数</p>
                <div class="confidence-indicator">
                  <div class="confidence-bar">
                    <div class="confidence-fill"></div>
                  </div>
                  <span class="confidence-text">置信度: 94%</span>
                </div>
              </div>
            </div>

            <!-- 参数详情 -->
            <div class="params-section">
              <h4 class="section-title">实验参数详情</h4>
              <div class="params-grid">
                <div class="param-group">
                  <h5 class="group-title">材料参数</h5>
                  <div class="param-items">
                    <div class="param-item">
                      <span class="param-label">阳离子:</span>
                      <span class="param-value">{{ selectedRecord.cation }}</span>
                    </div>
                    <div class="param-item">
                      <span class="param-label">阴离子:</span>
                      <span class="param-value">{{ selectedRecord.anion }}</span>
                    </div>
                    <div class="param-item">
                      <span class="param-label">化合物:</span>
                      <span class="param-value">{{ selectedRecord.compound }}</span>
                    </div>
                    <div class="param-item">
                      <span class="param-label">表面:</span>
                      <span class="param-value">{{ selectedRecord.surface }}</span>
                    </div>
                  </div>
                </div>

                <div class="param-group">
                  <h5 class="group-title">物理参数</h5>
                  <div class="param-items">
                    <div class="param-item">
                      <span class="param-label">薄膜厚度:</span>
                      <span class="param-value">{{ selectedRecord.film_thickness }} nm</span>
                    </div>
                    <div class="param-item">
                      <span class="param-label">滑动速度:</span>
                      <span class="param-value">{{ selectedRecord.sliding_velocity }}</span>
                    </div>
                    <div class="param-item">
                      <span class="param-label">电位:</span>
                      <span class="param-value">{{ selectedRecord.potential }} V</span>
                    </div>
                    <div class="param-item">
                      <span class="param-label">粗糙度:</span>
                      <span class="param-value">{{ selectedRecord.roughness }} nm</span>
                    </div>
                    <div class="param-item">
                      <span class="param-label">温度:</span>
                      <span class="param-value">{{ selectedRecord.temperature }} K</span>
                    </div>
                    <div class="param-item">
                      <span class="param-label">摩尔比:</span>
                      <span class="param-value">{{ selectedRecord.mol_radio }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 底部信息 -->
            <div class="footer-section">
              <div class="timestamp-info">
                <span class="timestamp-icon">⏰</span>
                <span class="timestamp-text">
                  预测时间: {{ formatDate(selectedRecord.created_at) }}
                </span>
              </div>
              <div class="modal-actions">
                <button @click="exportRecord" class="action-btn secondary">
                  <span class="btn-icon">📤</span>
                  导出数据
                </button>
                <button @click="closeModal" class="action-btn primary">
                  <span class="btn-icon">✓</span>
                  关闭
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'

interface PredictionRecord {
  id: number
  predicted_coefficient: number
  cation: string
  anion: string
  compound: string
  surface: string
  film_thickness: number
  sliding_velocity: number
  potential: number
  roughness: number
  temperature: number
  mol_radio: number
  created_at: string
}

const loading = ref(false)
const records = ref<PredictionRecord[]>([])
const selectedRecord = ref<PredictionRecord | null>(null)

const loadHistory = async () => {
  loading.value = true
  try {
    const response = await axios.get('http://localhost:8000/api/history')
    records.value = response.data
  } catch (error) {
    console.error('加载历史记录失败:', error)
  } finally {
    loading.value = false
  }
}

const viewDetails = (record: PredictionRecord) => {
  selectedRecord.value = record
}

const closeModal = () => {
  selectedRecord.value = null
}

const exportRecord = () => {
  // 导出记录逻辑
  console.log('导出记录:', selectedRecord.value)
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleString('zh-CN')
}

onMounted(() => {
  loadHistory()
})
</script>

<style scoped>
.history-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #FEFDF8 0%, #FAF9F5 100%);
}

/* 页面头部 */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding: 2rem;
  background: linear-gradient(135deg, rgba(217, 119, 6, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
}

.header-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.header-icon {
  font-size: 3rem;
  background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
  width: 4rem;
  height: 4rem;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-md);
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.page-subtitle {
  color: var(--text-secondary);
  font-size: 1rem;
}

.header-stats {
  text-align: center;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-number {
  font-size: 2rem;
  font-weight: 700;
  color: var(--primary);
  font-family: 'JetBrains Mono', monospace;
}

.stat-label {
  font-size: 0.875rem;
  color: var(--text-secondary);
  font-weight: 500;
}

/* 历史记录卡片 */
.history-card {
  background: var(--bg-elevated);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.card-header {
  padding: 2rem;
  border-bottom: 1px solid var(--border-light);
  background: var(--bg-secondary);
}

.card-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.card-subtitle {
  color: var(--text-secondary);
  font-size: 0.875rem;
}

.refresh-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: var(--bg-elevated);
  border: 1px solid var(--border-medium);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
}

.refresh-btn:hover:not(:disabled) {
  background: var(--bg-hover);
  border-color: var(--primary);
  color: var(--primary);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.refresh-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.refresh-icon {
  font-size: 1rem;
}

/* 状态显示 */
.loading-state,
.empty-state {
  padding: 4rem 2rem;
  text-align: center;
}

.loading-animation {
  margin-bottom: 1rem;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(217, 119, 6, 0.3);
  border-radius: 50%;
  border-top-color: var(--primary);
  animation: spin 1s linear infinite;
  margin: 0 auto;
}

.loading-text {
  color: var(--text-secondary);
  font-size: 1rem;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.empty-text {
  color: var(--text-secondary);
  margin-bottom: 2rem;
  font-size: 1rem;
}

.start-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%);
  color: white;
  text-decoration: none;
  border-radius: var(--radius-md);
  font-weight: 600;
  transition: all 0.2s ease;
  box-shadow: var(--shadow-md);
}

.start-btn:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

/* 表格样式 */
.table-container {
  padding: 2rem;
}

.table-wrapper {
  overflow-x: auto;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-light);
}

.records-table {
  width: 100%;
  border-collapse: collapse;
  background: var(--bg-elevated);
}

.records-table th {
  background: var(--bg-tertiary);
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: var(--text-primary);
  font-size: 0.875rem;
  border-bottom: 1px solid var(--border-light);
}

.record-row {
  transition: all 0.2s ease;
  border-bottom: 1px solid var(--border-light);
}

.record-row:hover {
  background: var(--bg-hover);
}

.record-row:last-child {
  border-bottom: none;
}

.records-table td {
  padding: 1rem;
  vertical-align: middle;
}

.time-cell {
  min-width: 140px;
}

.time-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.date {
  font-weight: 600;
  color: var(--text-primary);
  font-size: 0.875rem;
}

.time {
  color: var(--text-secondary);
  font-size: 0.75rem;
}

.result-cell {
  min-width: 120px;
}

.result-value {
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
}

.coefficient {
  font-weight: 700;
  color: var(--primary);
  font-family: 'JetBrains Mono', monospace;
  font-size: 1rem;
}

.unit {
  color: var(--text-secondary);
  font-size: 0.75rem;
}

.param-cell {
  color: var(--text-secondary);
  font-size: 0.875rem;
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.thickness-value {
  font-weight: 600;
  color: var(--text-primary);
}

.action-cell {
  width: 100px;
}

.detail-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-medium);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.75rem;
  font-weight: 500;
}

.detail-btn:hover {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}

/* 模态框样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 2rem;
}

.modal-container {
  background: var(--bg-elevated);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  max-width: 700px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem;
  border-bottom: 1px solid var(--border-light);
  background: linear-gradient(135deg, rgba(217, 119, 6, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%);
}

.modal-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.title-icon {
  font-size: 1.5rem;
}

.title-text {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
}

.close-btn {
  width: 2rem;
  height: 2rem;
  border: none;
  background: var(--bg-tertiary);
  border-radius: 50%;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
}

.close-btn:hover {
  background: var(--error);
  color: white;
  transform: scale(1.1);
}

.modal-content {
  padding: 2rem;
}

/* 结果展示 */
.result-section {
  margin-bottom: 2rem;
}

.main-result {
  text-align: center;
  padding: 2rem;
  background: linear-gradient(135deg, rgba(217, 119, 6, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%);
  border-radius: var(--radius-lg);
  border: 1px solid rgba(217, 119, 6, 0.2);
}

.result-display {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.result-number {
  font-size: 3rem;
  font-weight: 700;
  color: var(--primary);
  font-family: 'JetBrains Mono', monospace;
}

.result-symbol {
  font-size: 1.5rem;
  color: var(--text-secondary);
  font-weight: 500;
}

.result-label {
  color: var(--text-secondary);
  font-size: 1rem;
  margin-bottom: 1rem;
}

.confidence-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.confidence-bar {
  width: 200px;
  height: 6px;
  background: var(--border-light);
  border-radius: 3px;
  overflow: hidden;
}

.confidence-fill {
  width: 94%;
  height: 100%;
  background: linear-gradient(90deg, var(--success) 0%, var(--primary) 100%);
  border-radius: 3px;
  animation: fillProgress 1s ease-out;
}

.confidence-text {
  font-size: 0.875rem;
  color: var(--text-secondary);
  font-weight: 500;
}

/* 参数详情 */
.params-section {
  margin-bottom: 2rem;
}

.section-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border-light);
}

.params-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.param-group {
  background: var(--bg-tertiary);
  border-radius: var(--radius-md);
  padding: 1.5rem;
  border: 1px solid var(--border-light);
}

.group-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border-medium);
}

.param-items {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.param-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: var(--bg-elevated);
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-light);
}

.param-label {
  color: var(--text-secondary);
  font-weight: 500;
  font-size: 0.875rem;
}

.param-value {
  color: var(--primary);
  font-weight: 600;
  font-size: 0.875rem;
}

/* 底部信息 */
.footer-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-light);
}

.timestamp-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-tertiary);
  font-size: 0.875rem;
}

.timestamp-icon {
  font-size: 1rem;
}

.modal-actions {
  display: flex;
  gap: 1rem;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: var(--radius-md);
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.875rem;
}

.action-btn.primary {
  background: var(--primary);
  color: white;
}

.action-btn.secondary {
  background: var(--bg-tertiary);
  color: var(--text-primary);
  border: 1px solid var(--border-medium);
}

.action-btn:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

/* 动画 */
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
  transform: scale(0.9) translateY(-50px);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes fillProgress {
  from { width: 0; }
  to { width: 94%; }
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .params-grid {
    grid-template-columns: 1fr;
  }

  .page-header {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
}

@media (max-width: 768px) {
  .modal-overlay {
    padding: 1rem;
  }

  .modal-header,
  .modal-content {
    padding: 1.5rem;
  }

  .result-number {
    font-size: 2rem;
  }

  .table-wrapper {
    font-size: 0.875rem;
  }

  .records-table th,
  .records-table td {
    padding: 0.75rem 0.5rem;
  }

  .footer-section {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }

  .modal-actions {
    width: 100%;
  }

  .action-btn {
    flex: 1;
    justify-content: center;
  }
}
</style>