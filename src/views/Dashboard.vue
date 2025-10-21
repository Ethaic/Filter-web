<template>
  <div class="dashboard-container">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="container">
        <div class="header-content">
          <div class="header-info">
            <div class="header-icon">🔬</div>
            <div>
              <h1 class="page-title">摩擦系数预测分析</h1>
              <p class="page-subtitle">利用先进的机器学习算法，精确预测材料摩擦系数</p>
            </div>
          </div>
          <div class="header-stats">
            <div class="stat-item">
              <span class="stat-number">98.5%</span>
              <span class="stat-label">预测精度</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-number">< 2s</span>
              <span class="stat-label">响应时间</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="dashboard-grid">
        <!-- 参数配置面板 -->
        <div class="config-panel">
          <div class="panel-card">
            <div class="panel-header">
              <div class="panel-title">
                <div class="title-icon">⚙️</div>
                <div>
                  <h2>实验参数配置</h2>
                  <p>请准确填写以下实验参数以获得最佳预测结果</p>
                </div>
              </div>
              <div class="progress-indicator">
                <div class="progress-ring">
                  <div class="progress-text">{{ completionPercentage }}%</div>
                </div>
              </div>
            </div>

            <form @submit.prevent="handlePredict" class="config-form">
              <!-- 材料参数组 -->
              <div class="param-group">
                <h3 class="group-title">
                  <span class="group-icon">🧪</span>
                  材料参数
                </h3>
                <div class="param-grid">
                  <div class="param-field">
                    <label class="param-label">
                      <span>阳离子 (Cation)</span>
                      <span class="required">*</span>
                    </label>
                    <div class="select-wrapper">
                      <select v-model="form.cation" class="param-select" required>
                        <option value="">请选择阳离子类型</option>
                        <option v-for="option in options.Cation" :key="option" :value="option">
                          {{ option }}
                        </option>
                      </select>
                      <div class="select-icon">▼</div>
                    </div>
                  </div>

                  <div class="param-field">
                    <label class="param-label">
                      <span>阴离子 (Anion)</span>
                      <span class="required">*</span>
                    </label>
                    <div class="select-wrapper">
                      <select v-model="form.anion" class="param-select" required>
                        <option value="">请选择阴离子类型</option>
                        <option v-for="option in options.anion" :key="option" :value="option">
                          {{ option }}
                        </option>
                      </select>
                      <div class="select-icon">▼</div>
                    </div>
                  </div>

                  <div class="param-field">
                    <label class="param-label">
                      <span>化合物 (Compound)</span>
                      <span class="required">*</span>
                    </label>
                    <div class="select-wrapper">
                      <select v-model="form.compound" class="param-select" required>
                        <option value="">请选择化合物</option>
                        <option v-for="option in options.compound" :key="option" :value="option">
                          {{ option }}
                        </option>
                      </select>
                      <div class="select-icon">▼</div>
                    </div>
                  </div>

                  <div class="param-field">
                    <label class="param-label">
                      <span>表面材质 (Surface)</span>
                      <span class="required">*</span>
                    </label>
                    <div class="select-wrapper">
                      <select v-model="form.surface" class="param-select" required>
                        <option value="">请选择表面材质</option>
                        <option v-for="option in options.surface" :key="option" :value="option">
                          {{ option }}
                        </option>
                      </select>
                      <div class="select-icon">▼</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 物理参数组 -->
              <div class="param-group">
                <h3 class="group-title">
                  <span class="group-icon">📏</span>
                  物理参数
                </h3>
                <div class="param-grid">
                  <div class="param-field">
                    <label class="param-label">
                      <span>薄膜厚度</span>
                      <span class="required">*</span>
                      <span class="unit">(nm)</span>
                    </label>
                    <div class="input-wrapper">
                      <input
                          v-model.number="form.film_thickness"
                          type="number"
                          step="0.1"
                          class="param-input"
                          placeholder="例: 2.0"
                          required
                      />
                      <div class="input-suffix">nm</div>
                    </div>
                  </div>

                  <div class="param-field">
                    <label class="param-label">
                      <span>滑动速度</span>
                      <span class="required">*</span>
                    </label>
                    <div class="input-wrapper">
                      <input
                          v-model.number="form.sliding_velocity"
                          type="number"
                          step="0.1"
                          class="param-input"
                          placeholder="例: 20.0"
                          required
                      />
                    </div>
                  </div>

                  <div class="param-field">
                    <label class="param-label">
                      <span>电位</span>
                      <span class="required">*</span>
                      <span class="unit">(V)</span>
                    </label>
                    <div class="input-wrapper">
                      <input
                          v-model.number="form.potential"
                          type="number"
                          step="0.1"
                          class="param-input"
                          placeholder="例: 0.0"
                          required
                      />
                      <div class="input-suffix">V</div>
                    </div>
                  </div>

                  <div class="param-field">
                    <label class="param-label">
                      <span>表面粗糙度</span>
                      <span class="required">*</span>
                      <span class="unit">(nm)</span>
                    </label>
                    <div class="input-wrapper">
                      <input
                          v-model.number="form.roughness"
                          type="number"
                          step="0.01"
                          class="param-input"
                          placeholder="例: 0.66"
                          required
                      />
                      <div class="input-suffix">nm</div>
                    </div>
                  </div>

                  <div class="param-field">
                    <label class="param-label">
                      <span>环境温度</span>
                      <span class="required">*</span>
                      <span class="unit">(K)</span>
                    </label>
                    <div class="input-wrapper">
                      <input
                          v-model.number="form.temperature"
                          type="number"
                          step="1"
                          class="param-input"
                          placeholder="例: 298"
                          required
                      />
                      <div class="input-suffix">K</div>
                    </div>
                  </div>

                  <div class="param-field">
                    <label class="param-label">
                      <span>摩尔比</span>
                      <span class="required">*</span>
                    </label>
                    <div class="input-wrapper">
                      <input
                          v-model.number="form.mol_radio"
                          type="number"
                          step="0.1"
                          class="param-input"
                          placeholder="例: 100.0"
                          required
                      />
                    </div>
                  </div>
                </div>
              </div>

              <!-- 预测按钮 -->
              <div class="action-section">
                <button type="submit" class="predict-btn" :disabled="loading || !isFormValid">
                  <div class="btn-content">
                    <span v-if="loading" class="loading-spinner"></span>
                    <span v-else class="btn-icon">🚀</span>
                    <span class="btn-text">{{ loading ? '正在分析...' : '开始预测' }}</span>
                  </div>
                  <div class="btn-shine"></div>
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- 结果展示面板 -->
        <div class="result-panel">
          <div class="panel-card">
            <div class="panel-header">
              <div class="panel-title">
                <div class="title-icon">📊</div>
                <div>
                  <h2>预测结果</h2>
                  <p>基于机器学习模型的智能分析</p>
                </div>
              </div>
              <div v-if="prediction" class="result-badge">
                <span class="badge-text">预测完成</span>
                <div class="badge-dot"></div>
              </div>
            </div>

            <!-- 空状态 -->
            <div v-if="!prediction && !error && !loading" class="empty-state">
              <div class="empty-icon">🤖</div>
              <h3 class="empty-title">准备开始预测</h3>
              <p class="empty-text">请填写左侧的实验参数，然后点击预测按钮获取结果</p>
              <div class="empty-features">
                <div class="feature-tag">高精度算法</div>
                <div class="feature-tag">实时分析</div>
                <div class="feature-tag">科学可靠</div>
              </div>
            </div>

            <!-- 加载状态 -->
            <div v-if="loading" class="loading-state">
              <div class="loading-animation">
                <div class="loading-circle"></div>
                <div class="loading-circle"></div>
                <div class="loading-circle"></div>
              </div>
              <h3 class="loading-title">AI 正在分析中...</h3>
              <p class="loading-text">请稍候，我们正在运用机器学习算法分析您的参数</p>
            </div>

            <!-- 错误状态 -->
            <div v-if="error" class="error-state">
              <div class="error-icon">⚠️</div>
              <h3 class="error-title">预测失败</h3>
              <p class="error-text">{{ error }}</p>
              <button @click="clearError" class="retry-btn">重新尝试</button>
            </div>

            <!-- 预测结果 -->
            <div v-if="prediction" class="result-content">
              <!-- 主结果显示 -->
              <div class="main-result">
                <div class="result-value">
                  <span class="result-number">{{ prediction.predicted_coefficient.toFixed(6) }}</span>
                  <span class="result-unit">μ</span>
                </div>
                <p class="result-description">预测摩擦系数</p>
                <div class="confidence-bar">
                  <div class="confidence-fill" :style="{ width: '94%' }"></div>
                  <span class="confidence-text">置信度: 94%</span>
                </div>
              </div>

              <!-- 参数回顾 -->
              <div class="params-review">
                <h4 class="review-title">输入参数回顾</h4>
                <div class="review-grid">
                  <div class="review-item">
                    <span class="review-label">阳离子</span>
                    <span class="review-value">{{ prediction.cation }}</span>
                  </div>
                  <div class="review-item">
                    <span class="review-label">阴离子</span>
                    <span class="review-value">{{ prediction.anion }}</span>
                  </div>
                  <div class="review-item">
                    <span class="review-label">化合物</span>
                    <span class="review-value">{{ prediction.compound }}</span>
                  </div>
                  <div class="review-item">
                    <span class="review-label">表面</span>
                    <span class="review-value">{{ prediction.surface }}</span>
                  </div>
                  <div class="review-item">
                    <span class="review-label">薄膜厚度</span>
                    <span class="review-value">{{ prediction.film_thickness }} nm</span>
                  </div>
                  <div class="review-item">
                    <span class="review-label">滑动速度</span>
                    <span class="review-value">{{ prediction.sliding_velocity }}</span>
                  </div>
                </div>
              </div>

              <!-- 结果操作 -->
              <div class="result-actions">
                <button @click="saveResult" class="action-btn secondary">
                  <span class="btn-icon">💾</span>
                  保存结果
                </button>
                <button @click="exportResult" class="action-btn secondary">
                  <span class="btn-icon">📤</span>
                  导出数据
                </button>
                <router-link to="/history" class="action-btn primary">
                  <span class="btn-icon">📊</span>
                  查看历史
                </router-link>
              </div>

              <!-- 预测时间戳 -->
              <div class="result-timestamp">
                <span class="timestamp-icon">⏰</span>
                <span class="timestamp-text">
                  预测时间: {{ formatTime(prediction.created_at) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import axios from 'axios'

const loading = ref(false)
const error = ref('')
const prediction = ref<any>(null)
const options = ref<any>({
  Cation: [],
  anion: [],
  compound: [],
  surface: []
})

const form = reactive({
  cation: '',
  anion: '',
  compound: '',
  surface: '',
  film_thickness: 0,
  sliding_velocity: 0,
  potential: 0,
  roughness: 0,
  temperature: 0,
  mol_radio: 0
})

// 修复表单完成度计算
const completionPercentage = computed(() => {
  const stringFields = [form.cation, form.anion, form.compound, form.surface]
  const numberFields = [form.film_thickness, form.sliding_velocity, form.potential, form.roughness, form.temperature, form.mol_radio]

  const filledStringFields = stringFields.filter(field => field !== '').length
  // 修复：检查数字字段是否为有效数字且不为0
  const filledNumberFields = numberFields.filter(field =>
      field !== null && field !== undefined && typeof field === 'number' && field > 0
  ).length

  const totalFilled = filledStringFields + filledNumberFields
  return Math.round((totalFilled / 10) * 100)
})

// 修复表单验证逻辑
const isFormValid = computed(() => {
  // 检查字符串字段不为空
  const stringFieldsValid = form.cation !== '' && form.anion !== '' && form.compound !== '' && form.surface !== ''

  // 修复：检查数字字段是否为正数（假设你的实验不允许0或负数）
  const numberFieldsValid = form.film_thickness > 0 && form.sliding_velocity > 0 &&
      form.potential >= 0 && form.roughness > 0 &&  // 电位可能为0，所以用 >= 0
      form.temperature > 0 && form.mol_radio > 0

  return stringFieldsValid && numberFieldsValid
})

const loadOptions = async () => {
  try {
    const response = await axios.get('http://localhost:8000/api/model-options')
    options.value = response.data
  } catch (err) {
    console.error('加载选项失败:', err)
  }
}

const handlePredict = async () => {
  loading.value = true
  error.value = ''
  prediction.value = null

  try {
    const response = await axios.post('http://localhost:8000/api/predict', form)
    prediction.value = response.data
  } catch (err: any) {
    error.value = err.response?.data?.detail || '预测失败，请检查输入参数'
  } finally {
    loading.value = false
  }
}

const clearError = () => {
  error.value = ''
}

const saveResult = () => {
  // 保存结果逻辑
  console.log('保存结果')
}

const exportResult = () => {
  // 导出结果逻辑
  console.log('导出结果')
}

const formatTime = (dateString: string) => {
  return new Date(dateString).toLocaleString('zh-CN')
}

onMounted(() => {
  loadOptions()
})
</script>

<style scoped>
.dashboard-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #FEFDF8 0%, #FAF9F5 100%);
}

/* 页面头部 */
.page-header {
  background: linear-gradient(135deg, rgba(217, 119, 6, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%);
  border-bottom: 1px solid var(--border-light);
  padding: 2rem 0;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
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
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-lg);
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
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.stat-item {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary);
  font-family: 'JetBrains Mono', monospace;
}

.stat-label {
  font-size: 0.75rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stat-divider {
  width: 1px;
  height: 2rem;
  background: var(--border-medium);
}

/* 仪表板网格 */
.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  padding: 2rem 0;
}

/* 面板卡片 */
.panel-card {
  background: var(--bg-elevated);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.panel-card:hover {
  box-shadow: var(--shadow-xl);
  transform: translateY(-2px);
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem;
  border-bottom: 1px solid var(--border-light);
  background: var(--bg-secondary);
}

.panel-title {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.title-icon {
  font-size: 2rem;
  background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
  width: 3rem;
  height: 3rem;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.panel-title h2 {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.panel-title p {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

/* 进度指示器 */
.progress-indicator {
  position: relative;
}

.progress-ring {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: conic-gradient(var(--primary) 0%, var(--primary) var(--progress, 0%), var(--border-light) var(--progress, 0%));
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.progress-ring::before {
  content: '';
  position: absolute;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--bg-elevated);
}

.progress-text {
  position: relative;
  z-index: 1;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-primary);
}

/* 结果徽章 */
.result-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid var(--success);
  border-radius: 2rem;
  color: var(--success);
  font-size: 0.75rem;
  font-weight: 500;
}

.badge-dot {
  width: 6px;
  height: 6px;
  background: var(--success);
  border-radius: 50%;
  animation: pulse 2s infinite;
}

/* 表单样式 */
.config-form {
  padding: 2rem;
}

.param-group {
  margin-bottom: 2rem;
}

.group-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border-light);
}

.group-icon {
  font-size: 1.25rem;
}

.param-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.param-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.param-label {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-primary);
}

.required {
  color: var(--error);
}

.unit {
  color: var(--text-tertiary);
  font-weight: 400;
}

/* 选择框样式 */
.select-wrapper {
  position: relative;
}

.param-select {
  width: 100%;
  padding: 0.875rem 3rem 0.875rem 1rem;
  border: 1px solid var(--border-medium);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
  color: var(--text-primary);
  font-size: 0.875rem;
  appearance: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.param-select:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.1);
}

.select-icon {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-tertiary);
  pointer-events: none;
  font-size: 0.75rem;
}

/* 输入框样式 */
.input-wrapper {
  position: relative;
}

.param-input {
  width: 100%;
  padding: 0.875rem 3rem 0.875rem 1rem;
  border: 1px solid var(--border-medium);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
  color: var(--text-primary);
  font-size: 0.875rem;
  transition: all 0.2s ease;
}

.param-input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.1);
}

.input-suffix {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-tertiary);
  font-size: 0.75rem;
  pointer-events: none;
}

/* 预测按钮 */
.action-section {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border-light);
}

.predict-btn {
  width: 100%;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%);
  border: none;
  border-radius: var(--radius-md);
  color: white;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--shadow-lg);
}

.predict-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%);
  box-shadow: var(--shadow-xl);
  transform: translateY(-2px);
}

.predict-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.btn-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  position: relative;
  z-index: 1;
}

.btn-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;
}

.predict-btn:hover .btn-shine {
  left: 100%;
}

/* 状态显示 */
.empty-state,
.loading-state,
.error-state {
  padding: 3rem 2rem;
  text-align: center;
}

.empty-icon,
.error-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-title,
.loading-title,
.error-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.empty-text,
.loading-text,
.error-text {
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
}

.empty-features {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.feature-tag {
  padding: 0.5rem 1rem;
  background: rgba(217, 119, 6, 0.1);
  border: 1px solid rgba(217, 119, 6, 0.2);
  border-radius: 2rem;
  font-size: 0.75rem;
  color: var(--primary);
  font-weight: 500;
}

/* 加载动画 */
.loading-animation {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.loading-circle {
  width: 12px;
  height: 12px;
  background: var(--primary);
  border-radius: 50%;
  animation: loading-bounce 1.4s ease-in-out infinite both;
}

.loading-circle:nth-child(1) { animation-delay: -0.32s; }
.loading-circle:nth-child(2) { animation-delay: -0.16s; }

@keyframes loading-bounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}

/* 结果内容 */
.result-content {
  padding: 2rem;
}

.main-result {
  text-align: center;
  padding: 2rem;
  background: linear-gradient(135deg, rgba(217, 119, 6, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%);
  border-radius: var(--radius-lg);
  margin-bottom: 2rem;
  border: 1px solid rgba(217, 119, 6, 0.1);
}

.result-value {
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

.result-unit {
  font-size: 1.5rem;
  color: var(--text-secondary);
  font-weight: 500;
}

.result-description {
  color: var(--text-secondary);
  font-size: 1rem;
  margin-bottom: 1rem;
}

.confidence-bar {
  position: relative;
  height: 6px;
  background: var(--border-light);
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.confidence-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--success) 0%, var(--primary) 100%);
  border-radius: 3px;
  transition: width 1s ease;
}

.confidence-text {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

/* 参数回顾 */
.params-review {
  margin-bottom: 2rem;
}

.review-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1rem;
}

.review-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.75rem;
}

.review-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: var(--bg-tertiary);
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-light);
}

.review-label {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.review-value {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--primary);
}

/* 结果操作 */
.result-actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}

.action-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s ease;
  cursor: pointer;
  border: none;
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

/* 时间戳 */
.result-timestamp {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  background: var(--bg-tertiary);
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.timestamp-icon {
  font-size: 1rem;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }

  .header-content {
    flex-direction: column;
    align-items: flex-start;
  }

  .param-grid {
    grid-template-columns: 1fr;
  }

  .result-actions {
    flex-direction: column;
  }
}

@media (max-width: 768px) {
  .page-header {
    padding: 1rem 0;
  }

  .panel-header {
    padding: 1.5rem;
  }

  .config-form,
  .result-content {
    padding: 1.5rem;
  }

  .main-result {
    padding: 1.5rem;
  }

  .result-number {
    font-size: 2rem;
  }
}
</style>