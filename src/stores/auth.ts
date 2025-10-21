import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

const API_BASE = 'http://localhost:8000/api'

export interface User {
    id: number
    username: string
    email: string
    role: string
    created_at: string
    is_active: boolean
}

export interface LoginCredentials {
    username: string
    password: string
}

export interface RegisterData {
    username: string
    email: string
    password: string
}

export const useAuthStore = defineStore('auth', () => {
    const token = ref<string | null>(localStorage.getItem('token'))
    const user = ref<User | null>(null)
    const loading = ref(false)

    const isAuthenticated = computed(() => !!token.value)
    const isAdmin = computed(() => user.value?.role === 'admin')

    // 设置axios默认header
    if (token.value) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
    }

    const login = async (credentials: LoginCredentials) => {
        loading.value = true
        try {
            const response = await axios.post(`${API_BASE}/login`, credentials)
            const { access_token, user: userData } = response.data

            token.value = access_token
            user.value = userData

            localStorage.setItem('token', access_token)
            axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`

            return { success: true }
        } catch (error: any) {
            return {
                success: false,
                message: error.response?.data?.detail || '登录失败'
            }
        } finally {
            loading.value = false
        }
    }

    const register = async (data: RegisterData) => {
        loading.value = true
        try {
            await axios.post(`${API_BASE}/register`, data)
            return { success: true }
        } catch (error: any) {
            return {
                success: false,
                message: error.response?.data?.detail || '注册失败'
            }
        } finally {
            loading.value = false
        }
    }

    const logout = () => {
        token.value = null
        user.value = null
        localStorage.removeItem('token')
        delete axios.defaults.headers.common['Authorization']
    }

    const getCurrentUser = async () => {
        if (!token.value) return

        try {
            const response = await axios.get(`${API_BASE}/me`)
            user.value = response.data
        } catch (error) {
            logout()
        }
    }

    // 初始化时获取用户信息
    if (token.value && !user.value) {
        getCurrentUser()
    }

    return {
        token,
        user,
        loading,
        isAuthenticated,
        isAdmin,
        login,
        register,
        logout,
        getCurrentUser
    }
})