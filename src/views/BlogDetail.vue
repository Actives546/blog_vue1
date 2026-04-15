<template>
  <div class="blog-detail" v-if="blog">
    <div class="back-link">
      <router-link :to="backPath">← 返回</router-link>
    </div>
    
    <article class="blog-content">
      <header class="blog-header">
        <h1 class="blog-title">{{ blog.title }}</h1>
        <div class="blog-meta">
          <span class="author">作者: {{ blog.author }}</span>
          <span class="date">发布于: {{ blog.createdAt }}</span>
          <span v-if="blog.updatedAt !== blog.createdAt" class="date">
            更新于: {{ blog.updatedAt }}
          </span>
        </div>
        <div class="blog-tags">
          <span v-for="tag in blog.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </header>
      
      <div class="blog-body">
        <p v-for="(paragraph, index) in paragraphs" :key="index" class="paragraph">
          {{ paragraph }}
        </p>
      </div>
      
      <footer class="blog-footer" v-if="isMyBlog">
        <div class="actions">
          <router-link :to="`/my-blogs/edit/${blog.id}`" class="action-btn edit">
            编辑
          </router-link>
          <button @click="handleDelete" class="action-btn delete">
            删除
          </button>
        </div>
      </footer>
    </article>
  </div>
  
  <div v-else class="not-found">
    <h2>博客不存在</h2>
    <p>您访问的博客可能已被删除或不存在</p>
    <router-link to="/blogs" class="back-btn">返回博客列表</router-link>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBlogStore, useUserStore } from '@/stores'

const route = useRoute()
const router = useRouter()
const blogStore = useBlogStore()
const userStore = useUserStore()

const blog = ref(null)

onMounted(() => {
  const blogId = route.params.id
  blog.value = blogStore.getBlogById(blogId)
})

const isMyBlog = computed(() => {
  return blog.value && blog.value.authorId === userStore.userInfo.id
})

const backPath = computed(() => {
  if (isMyBlog.value) {
    return '/my-blogs'
  }
  return '/blogs'
})

const paragraphs = computed(() => {
  if (!blog.value) return []
  return blog.value.content.split('\n').filter(p => p.trim())
})

function handleDelete() {
  if (confirm('确定要删除这篇博客吗？')) {
    blogStore.deleteBlog(blog.value.id)
    router.push('/my-blogs')
  }
}
</script>

<style scoped>
.blog-detail {
  max-width: 800px;
  margin: 0 auto;
}

.back-link {
  margin-bottom: 1.5rem;
}

.back-link a {
  color: #3498db;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;
}

.back-link a:hover {
  color: #2980b9;
}

.blog-content {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.blog-header {
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #ecf0f1;
}

.blog-title {
  color: #2c3e50;
  font-size: 2rem;
  margin-bottom: 1rem;
  line-height: 1.3;
}

.blog-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 1rem;
  color: #7f8c8d;
  font-size: 0.95rem;
}

.blog-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  background-color: #e8f4fc;
  color: #3498db;
  padding: 0.4rem 0.9rem;
  border-radius: 1rem;
  font-size: 0.9rem;
}

.blog-body {
  margin-bottom: 2rem;
}

.paragraph {
  color: #34495e;
  line-height: 1.8;
  margin-bottom: 1.2rem;
  font-size: 1.05rem;
  text-align: justify;
}

.blog-footer {
  padding-top: 1.5rem;
  border-top: 1px solid #ecf0f1;
}

.actions {
  display: flex;
  gap: 1rem;
}

.action-btn {
  padding: 0.7rem 1.5rem;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s;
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

.not-found {
  text-align: center;
  padding: 4rem 2rem;
}

.not-found h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.not-found p {
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.back-btn {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  background-color: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 0.5rem;
  font-weight: 500;
  transition: background-color 0.3s;
}

.back-btn:hover {
  background-color: #2980b9;
}
</style>
