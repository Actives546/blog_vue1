<template>
  <div class="profile">
    <div class="page-header">
      <h1>个人中心</h1>
      <p>管理您的个人信息</p>
    </div>
    
    <div class="profile-container">
      <div class="profile-card">
        <div class="stats-section">
          <h3>我的统计</h3>
          <div class="stats-grid">
            <div class="stat-item">
              <span class="stat-number">{{ blogCount }}</span>
              <span class="stat-label">博客总数</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">{{ publicBlogCount }}</span>
              <span class="stat-label">公开博客</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">{{ privateBlogCount }}</span>
              <span class="stat-label">私人博客</span>
            </div>
          </div>
        </div>
        
        <div class="avatar-section">
          <div class="avatar">
            <div class="avatar-placeholder" v-if="!userInfo.avatar">
              {{ getInitials(userInfo.username) }}
            </div>
            <img v-else :src="userInfo.avatar" :alt="userInfo.username" class="avatar-img" />
          </div>
          <button class="change-avatar-btn">更换头像</button>
        </div>
        
        <div class="info-section">
          <form @submit.prevent="handleSubmit" class="profile-form">
            <div class="form-group">
              <label for="username" class="form-label">用户名</label>
              <input 
                type="text" 
                id="username" 
                v-model="form.username" 
                class="form-input"
                placeholder="请输入用户名"
              />
              <p v-if="errors.username" class="error-message">{{ errors.username }}</p>
            </div>
            
            <div class="form-group">
              <label for="email" class="form-label">邮箱</label>
              <input 
                type="email" 
                id="email" 
                v-model="form.email" 
                class="form-input"
                placeholder="请输入邮箱地址"
              />
              <p v-if="errors.email" class="error-message">{{ errors.email }}</p>
            </div>
            
            <div class="form-group">
              <label for="bio" class="form-label">个人简介</label>
              <textarea 
                id="bio" 
                v-model="form.bio" 
                class="form-textarea"
                placeholder="介绍一下自己..."
                rows="4"
              ></textarea>
              <p class="form-hint">最多200个字符</p>
            </div>
            
            <div class="form-group">
              <label class="form-label">注册时间</label>
              <p class="static-info">{{ userInfo.createdAt }}</p>
            </div>
            
            <div class="form-actions">
              <button type="button" @click="resetForm" class="reset-btn">
                重置
              </button>
              <button type="submit" class="save-btn">
                保存修改
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useUserStore, useBlogStore } from '@/stores'

const userStore = useUserStore()
const blogStore = useBlogStore()

const userInfo = computed(() => userStore.userInfo)

const blogCount = computed(() => blogStore.getMyBlogs.length)
const publicBlogCount = computed(() => blogStore.getMyBlogs.filter(b => b.isPublic).length)
const privateBlogCount = computed(() => blogStore.getMyBlogs.filter(b => !b.isPublic).length)

const form = reactive({
  username: '',
  email: '',
  bio: ''
})

const errors = reactive({
  username: '',
  email: ''
})

onMounted(() => {
  resetForm()
})

function getInitials(username) {
  if (!username) return 'U'
  return username.charAt(0).toUpperCase()
}

function resetForm() {
  form.username = userInfo.value.username
  form.email = userInfo.value.email
  form.bio = userInfo.value.bio
  errors.username = ''
  errors.email = ''
}

function validateForm() {
  let isValid = true
  errors.username = ''
  errors.email = ''
  
  if (!form.username.trim()) {
    errors.username = '请输入用户名'
    isValid = false
  } else if (form.username.trim().length < 2) {
    errors.username = '用户名至少需要2个字符'
    isValid = false
  }
  
  if (!form.email.trim()) {
    errors.email = '请输入邮箱地址'
    isValid = false
  } else if (!isValidEmail(form.email.trim())) {
    errors.email = '请输入有效的邮箱地址'
    isValid = false
  }
  
  return isValid
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function handleSubmit() {
  if (!validateForm()) {
    return
  }
  
  const updatedInfo = {
    username: form.username.trim(),
    email: form.email.trim(),
    bio: form.bio.trim()
  }
  
  userStore.updateUserInfo(updatedInfo)
  alert('个人信息保存成功！')
}
</script>

<style scoped>
.profile {
  max-width: 700px;
  margin: 0 auto;
}

.page-header {
  text-align: center;
  margin-bottom: 2rem;
}

.page-header h1 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.page-header p {
  color: #7f8c8d;
  margin: 0;
}

.profile-container {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.profile-card {
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.stats-section {
  background-color: #f8fafc;
  padding: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
}

.stats-section h3 {
  color: #1e293b;
  margin-bottom: 1rem;
  font-size: 1.1rem;
  font-weight: 600;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.2rem;
  background-color: #ffffff;
  border-radius: 0.8rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 1px solid #e2e8f0;
  transition: transform 0.3s, box-shadow 0.3s;
}

.stat-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.stat-number {
  font-size: 2rem;
  font-weight: bold;
  color: #3b82f6;
}

.stat-label {
  font-size: 0.85rem;
  color: #64748b;
  margin-top: 0.5rem;
  font-weight: 500;
}

.avatar-section {
  background-color: #f1f5f9;
  padding: 2rem;
  text-align: center;
  border-bottom: 1px solid #e2e8f0;
}

.avatar {
  width: 120px;
  height: 120px;
  margin: 0 auto 1rem;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid white;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  color: #3498db;
  font-size: 3rem;
  font-weight: bold;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.change-avatar-btn {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.3s;
}

.change-avatar-btn:hover {
  background-color: #2980b9;
}

.info-section {
  padding: 2rem;
  background-color: #ffffff;
}

.profile-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-weight: 500;
  color: #2c3e50;
}

.form-input {
  padding: 0.8rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: border-color 0.3s;
  background-color: #fafbfc;
}

.form-input:focus {
  outline: none;
  border-color: #3498db;
  background-color: #ffffff;
}

.form-textarea {
  padding: 0.8rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
  transition: border-color 0.3s;
  background-color: #fafbfc;
}

.form-textarea:focus {
  outline: none;
  border-color: #3498db;
  background-color: #ffffff;
}

.form-hint {
  font-size: 0.85rem;
  color: #7f8c8d;
  margin: 0;
}

.static-info {
  margin: 0;
  padding: 0.8rem 1rem;
  background-color: #f8f9fa;
  border-radius: 0.5rem;
  color: #7f8c8d;
  border: 1px solid #e9ecef;
}

.error-message {
  margin: 0;
  color: #e74c3c;
  font-size: 0.9rem;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1rem;
}

.reset-btn {
  padding: 0.8rem 1.5rem;
  background-color: #f1f3f5;
  color: #495057;
  border: 1px solid #dee2e6;
  border-radius: 0.5rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.reset-btn:hover {
  background-color: #e9ecef;
  border-color: #ced4da;
}

.save-btn {
  padding: 0.8rem 1.5rem;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;
}

.save-btn:hover {
  background-color: #2980b9;
}

@media (max-width: 480px) {
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 0.8rem;
  }
  
  .stat-item {
    flex-direction: row;
    justify-content: space-between;
    padding: 0.8rem 1rem;
  }
  
  .stat-number {
    font-size: 1.5rem;
  }
  
  .stat-label {
    margin-top: 0;
  }
}
</style>
