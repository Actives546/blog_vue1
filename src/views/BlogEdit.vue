<template>
  <div class="blog-edit">
    <div class="page-header">
      <h1>{{ isEdit ? '编辑博客' : '创建新博客' }}</h1>
      <p>{{ isEdit ? '修改您的博客内容' : '开始创作您的第一篇博客' }}</p>
    </div>
    
    <form @submit.prevent="handleSubmit" class="blog-form">
      <div class="form-group">
        <label for="title" class="form-label">博客标题 *</label>
        <input 
          type="text" 
          id="title" 
          v-model="form.title" 
          class="form-input"
          placeholder="请输入博客标题"
          required
        />
        <p v-if="errors.title" class="error-message">{{ errors.title }}</p>
      </div>
      
      <div class="form-group">
        <label for="content" class="form-label">博客内容 *</label>
        <textarea 
          id="content" 
          v-model="form.content" 
          class="form-textarea"
          placeholder="请输入博客内容..."
          rows="15"
          required
        ></textarea>
        <p v-if="errors.content" class="error-message">{{ errors.content }}</p>
      </div>
      
      <div class="form-group">
        <label for="tags" class="form-label">标签</label>
        <input 
          type="text" 
          id="tags" 
          v-model="tagsInput" 
          class="form-input"
          placeholder="输入标签，用逗号分隔"
          @keyup.enter="addTag"
        />
        <div class="tags-list" v-if="form.tags.length > 0">
          <span v-for="(tag, index) in form.tags" :key="index" class="tag-item">
            {{ tag }}
            <button type="button" @click="removeTag(index)" class="remove-tag">×</button>
          </span>
        </div>
        <p class="form-hint">按回车或逗号添加标签</p>
      </div>
      
      <div class="form-group">
        <label class="form-label">发布状态</label>
        <div class="radio-group">
          <label class="radio-label">
            <input 
              type="radio" 
              v-model="form.isPublic" 
              :value="true"
              class="radio-input"
            />
            <span class="radio-text">公开 - 所有人可见</span>
          </label>
          <label class="radio-label">
            <input 
              type="radio" 
              v-model="form.isPublic" 
              :value="false"
              class="radio-input"
            />
            <span class="radio-text">私人 - 仅自己可见</span>
          </label>
        </div>
      </div>
      
      <div class="form-actions">
        <router-link :to="backPath" class="cancel-btn">
          取消
        </router-link>
        <button type="submit" class="submit-btn">
          {{ isEdit ? '保存修改' : '发布博客' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBlogStore } from '@/stores'

const route = useRoute()
const router = useRouter()
const blogStore = useBlogStore()

const isEdit = computed(() => !!route.params.id)
const backPath = computed(() => isEdit.value ? `/my-blogs/edit/${route.params.id}` : '/my-blogs')

const form = reactive({
  title: '',
  content: '',
  tags: [],
  isPublic: true
})

const tagsInput = ref('')
const errors = reactive({
  title: '',
  content: ''
})

watch(tagsInput, (newVal) => {
  if (newVal.includes(',')) {
    const tags = newVal.split(',').map(tag => tag.trim()).filter(tag => tag)
    tags.forEach(tag => {
      if (!form.tags.includes(tag)) {
        form.tags.push(tag)
      }
    })
    tagsInput.value = ''
  }
})

onMounted(() => {
  if (isEdit.value) {
    const blog = blogStore.getBlogById(route.params.id)
    if (blog) {
      form.title = blog.title
      form.content = blog.content
      form.tags = [...blog.tags]
      form.isPublic = blog.isPublic
    } else {
      router.push('/my-blogs')
    }
  }
})

function addTag() {
  const tag = tagsInput.value.trim()
  if (tag && !form.tags.includes(tag)) {
    form.tags.push(tag)
    tagsInput.value = ''
  }
}

function removeTag(index) {
  form.tags.splice(index, 1)
}

function validateForm() {
  let isValid = true
  errors.title = ''
  errors.content = ''
  
  if (!form.title.trim()) {
    errors.title = '请输入博客标题'
    isValid = false
  } else if (form.title.trim().length < 2) {
    errors.title = '标题至少需要2个字符'
    isValid = false
  }
  
  if (!form.content.trim()) {
    errors.content = '请输入博客内容'
    isValid = false
  } else if (form.content.trim().length < 10) {
    errors.content = '内容至少需要10个字符'
    isValid = false
  }
  
  return isValid
}

function handleSubmit() {
  if (!validateForm()) {
    return
  }
  
  const blogData = {
    title: form.title.trim(),
    content: form.content.trim(),
    tags: [...form.tags],
    isPublic: form.isPublic
  }
  
  if (isEdit.value) {
    blogStore.updateBlog(route.params.id, blogData)
    alert('博客更新成功！')
  } else {
    const newBlog = blogStore.addBlog(blogData)
    alert('博客发布成功！')
    router.push(`/blogs/${newBlog.id}`)
    return
  }
  
  router.push('/my-blogs')
}
</script>

<style scoped>
.blog-edit {
  max-width: 800px;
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

.blog-form {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #2c3e50;
}

.form-input {
  width: 100%;
  padding: 0.8rem 1rem;
  border: 1px solid #bdc3c7;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #3498db;
}

.form-textarea {
  width: 100%;
  padding: 0.8rem 1rem;
  border: 1px solid #bdc3c7;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.form-textarea:focus {
  outline: none;
  border-color: #3498db;
}

.form-hint {
  margin-top: 0.5rem;
  font-size: 0.85rem;
  color: #7f8c8d;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.8rem;
}

.tag-item {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background-color: #e8f4fc;
  color: #3498db;
  padding: 0.4rem 0.8rem;
  border-radius: 1rem;
  font-size: 0.9rem;
}

.remove-tag {
  background: none;
  border: none;
  color: #3498db;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0;
  line-height: 1;
  transition: color 0.3s;
}

.remove-tag:hover {
  color: #e74c3c;
}

.radio-group {
  display: flex;
  gap: 2rem;
}

.radio-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.radio-input {
  width: 1.1rem;
  height: 1.1rem;
  cursor: pointer;
}

.radio-text {
  color: #34495e;
}

.error-message {
  margin-top: 0.5rem;
  color: #e74c3c;
  font-size: 0.9rem;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #ecf0f1;
}

.cancel-btn {
  padding: 0.8rem 1.5rem;
  background-color: #ecf0f1;
  color: #2c3e50;
  text-decoration: none;
  border-radius: 0.5rem;
  font-weight: 500;
  transition: background-color 0.3s;
}

.cancel-btn:hover {
  background-color: #bdc3c7;
}

.submit-btn {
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

.submit-btn:hover {
  background-color: #2980b9;
}
</style>
