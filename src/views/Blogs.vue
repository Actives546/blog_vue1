<template>
  <div class="blogs">
    <div class="page-header">
      <h1>公开博客</h1>
      <p>浏览其他用户分享的精彩内容</p>
    </div>
    
    <div class="search-bar">
      <input 
        type="text" 
        v-model="searchQuery" 
        placeholder="搜索博客标题或内容..."
        class="search-input"
      />
      <select v-model="selectedTag" class="tag-select">
        <option value="">所有标签</option>
        <option v-for="tag in allTags" :key="tag" :value="tag">{{ tag }}</option>
      </select>
    </div>
    
    <div class="blog-list" v-if="filteredBlogs.length > 0">
      <div v-for="blog in filteredBlogs" :key="blog.id" class="blog-card">
        <router-link :to="`/blogs/${blog.id}`" class="blog-link">
          <h3 class="blog-title">{{ blog.title }}</h3>
        </router-link>
        <div class="blog-meta">
          <span class="author">作者: {{ blog.author }}</span>
          <span class="date">发布于: {{ blog.createdAt }}</span>
        </div>
        <p class="blog-excerpt">{{ getExcerpt(blog.content) }}</p>
        <div class="blog-tags">
          <span v-for="tag in blog.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </div>
    </div>
    
    <div v-else class="no-blogs">
      <p>暂无公开博客</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useBlogStore } from '@/stores'

const blogStore = useBlogStore()
const searchQuery = ref('')
const selectedTag = ref('')

const allTags = computed(() => {
  const tags = new Set()
  blogStore.getPublicBlogs.forEach(blog => {
    blog.tags.forEach(tag => tags.add(tag))
  })
  return Array.from(tags)
})

const filteredBlogs = computed(() => {
  let blogs = [...blogStore.getPublicBlogs]
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    blogs = blogs.filter(blog => 
      blog.title.toLowerCase().includes(query) || 
      blog.content.toLowerCase().includes(query)
    )
  }
  
  if (selectedTag.value) {
    blogs = blogs.filter(blog => blog.tags.includes(selectedTag.value))
  }
  
  return blogs
})

function getExcerpt(content, maxLength = 150) {
  if (content.length <= maxLength) {
    return content
  }
  return content.substring(0, maxLength) + '...'
}
</script>

<style scoped>
.blogs {
  max-width: 900px;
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
}

.search-bar {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.search-input {
  flex: 1;
  min-width: 200px;
  padding: 0.8rem 1rem;
  border: 1px solid #bdc3c7;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.search-input:focus {
  outline: none;
  border-color: #3498db;
}

.tag-select {
  padding: 0.8rem 1rem;
  border: 1px solid #bdc3c7;
  border-radius: 0.5rem;
  font-size: 1rem;
  background-color: white;
  cursor: pointer;
  min-width: 150px;
}

.tag-select:focus {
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

.blog-link {
  text-decoration: none;
  color: inherit;
}

.blog-title {
  color: #2c3e50;
  margin-bottom: 0.8rem;
  font-size: 1.3rem;
  transition: color 0.3s;
}

.blog-link:hover .blog-title {
  color: #3498db;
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
}

.tag {
  background-color: #ecf0f1;
  color: #2c3e50;
  padding: 0.3rem 0.8rem;
  border-radius: 1rem;
  font-size: 0.85rem;
}

.no-blogs {
  text-align: center;
  padding: 3rem;
  color: #7f8c8d;
  font-size: 1.1rem;
}
</style>
