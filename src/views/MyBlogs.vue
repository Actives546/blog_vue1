<template>
  <div class="my-blogs">
    <div class="page-header">
      <h1>我的博客</h1>
      <p>管理您的所有博客文章</p>
      <router-link to="/my-blogs/create" class="create-btn">
        + 创建新博客
      </router-link>
    </div>
    
    <div class="filter-bar">
      <select v-model="filterStatus" class="filter-select">
        <option value="all">全部博客</option>
        <option value="public">公开博客</option>
        <option value="private">私人博客</option>
      </select>
    </div>
    
    <div class="blog-list" v-if="filteredBlogs.length > 0">
      <div v-for="blog in filteredBlogs" :key="blog.id" class="blog-card">
        <div class="blog-header">
          <router-link :to="`/blogs/${blog.id}`" class="blog-link">
            <h3 class="blog-title">{{ blog.title }}</h3>
          </router-link>
          <span class="status-badge" :class="blog.isPublic ? 'public' : 'private'">
            {{ blog.isPublic ? '公开' : '私人' }}
          </span>
        </div>
        <div class="blog-meta">
          <span class="date">创建于: {{ blog.createdAt }}</span>
          <span v-if="blog.updatedAt !== blog.createdAt" class="date">
            更新于: {{ blog.updatedAt }}
          </span>
        </div>
        <p class="blog-excerpt">{{ getExcerpt(blog.content) }}</p>
        <div class="blog-tags">
          <span v-for="tag in blog.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
        <div class="blog-actions">
          <router-link :to="`/blogs/${blog.id}`" class="action-btn view">
            查看
          </router-link>
          <router-link :to="`/my-blogs/edit/${blog.id}`" class="action-btn edit">
            编辑
          </router-link>
          <button @click="handleDelete(blog.id)" class="action-btn delete">
            删除
          </button>
        </div>
      </div>
    </div>
    
    <div v-else class="no-blogs">
      <p>您还没有创建任何博客</p>
      <router-link to="/my-blogs/create" class="create-first-btn">
        创建第一篇博客
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useBlogStore } from '@/stores'

const blogStore = useBlogStore()
const filterStatus = ref('all')

const filteredBlogs = computed(() => {
  let blogs = [...blogStore.getMyBlogs]
  
  if (filterStatus.value === 'public') {
    blogs = blogs.filter(blog => blog.isPublic)
  } else if (filterStatus.value === 'private') {
    blogs = blogs.filter(blog => !blog.isPublic)
  }
  
  return blogs.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
})

function getExcerpt(content, maxLength = 120) {
  if (content.length <= maxLength) {
    return content
  }
  return content.substring(0, maxLength) + '...'
}

function handleDelete(id) {
  if (confirm('确定要删除这篇博客吗？此操作不可撤销。')) {
    blogStore.deleteBlog(id)
  }
}
</script>

<style scoped>
.my-blogs {
  max-width: 900px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.page-header h1 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.page-header p {
  color: #7f8c8d;
  margin: 0;
}

.create-btn {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  background-color: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 0.5rem;
  font-weight: 500;
  transition: background-color 0.3s;
}

.create-btn:hover {
  background-color: #2980b9;
}

.filter-bar {
  margin-bottom: 1.5rem;
}

.filter-select {
  padding: 0.6rem 1rem;
  border: 1px solid #bdc3c7;
  border-radius: 0.5rem;
  font-size: 1rem;
  background-color: white;
  cursor: pointer;
}

.filter-select:focus {
  outline: none;
  border-color: #3498db;
}

.blog-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.blog-card {
  background: white;
  padding: 1.5rem;
  border-radius: 0.8rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.blog-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.blog-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.8rem;
  gap: 1rem;
}

.blog-link {
  text-decoration: none;
  color: inherit;
  flex: 1;
}

.blog-title {
  color: #2c3e50;
  margin: 0;
  font-size: 1.3rem;
  transition: color 0.3s;
}

.blog-link:hover .blog-title {
  color: #3498db;
}

.status-badge {
  padding: 0.3rem 0.8rem;
  border-radius: 1rem;
  font-size: 0.85rem;
  font-weight: 500;
}

.status-badge.public {
  background-color: #d4edda;
  color: #155724;
}

.status-badge.private {
  background-color: #f8d7da;
  color: #721c24;
}

.blog-meta {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 1rem;
  color: #7f8c8d;
  font-size: 0.9rem;
}

.blog-excerpt {
  color: #34495e;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.blog-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.tag {
  background-color: #ecf0f1;
  color: #2c3e50;
  padding: 0.3rem 0.8rem;
  border-radius: 1rem;
  font-size: 0.85rem;
}

.blog-actions {
  display: flex;
  gap: 0.8rem;
  padding-top: 1rem;
  border-top: 1px solid #ecf0f1;
}

.action-btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 0.4rem;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s;
}

.action-btn.view {
  background-color: #ecf0f1;
  color: #2c3e50;
}

.action-btn.view:hover {
  background-color: #bdc3c7;
}

.action-btn.edit {
  background-color: #3498db;
  color: white;
}

.action-btn.edit:hover {
  background-color: #2980b9;
}

.action-btn.delete {
  background-color: #e74c3c;
  color: white;
}

.action-btn.delete:hover {
  background-color: #c0392b;
}

.no-blogs {
  text-align: center;
  padding: 3rem;
  color: #7f8c8d;
}

.no-blogs p {
  margin-bottom: 1.5rem;
  font-size: 1.1rem;
}

.create-first-btn {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  background-color: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 0.5rem;
  font-weight: 500;
  transition: background-color 0.3s;
}

.create-first-btn:hover {
  background-color: #2980b9;
}
</style>
