import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref({
    id: 1,
    username: 'demo_user',
    email: 'demo@example.com',
    avatar: '',
    bio: '这是一个示例用户简介',
    createdAt: '2026-01-01'
  })

  const isLoggedIn = ref(true)

  const getUserInfo = computed(() => userInfo.value)

  function updateUserInfo(newInfo) {
    userInfo.value = { ...userInfo.value, ...newInfo }
  }

  function login() {
    isLoggedIn.value = true
  }

  function logout() {
    isLoggedIn.value = false
  }

  return {
    userInfo,
    isLoggedIn,
    getUserInfo,
    updateUserInfo,
    login,
    logout
  }
})

export const useBlogStore = defineStore('blog', () => {
  const myBlogs = ref([
    {
      id: 1,
      title: '我的第一篇博客',
      content: '这是我的第一篇博客内容，欢迎大家阅读！',
      author: 'demo_user',
      authorId: 1,
      isPublic: true,
      createdAt: '2026-04-10',
      updatedAt: '2026-04-10',
      tags: ['Vue', 'JavaScript']
    },
    {
      id: 2,
      title: 'Vue3 学习笔记',
      content: 'Vue3 带来了很多新特性，比如 Composition API，让代码更加灵活和可复用。',
      author: 'demo_user',
      authorId: 1,
      isPublic: true,
      createdAt: '2026-04-12',
      updatedAt: '2026-04-13',
      tags: ['Vue3', '前端']
    },
    {
      id: 3,
      title: '私人日记',
      content: '这是一篇私人日记，不对外公开。',
      author: 'demo_user',
      authorId: 1,
      isPublic: false,
      createdAt: '2026-04-14',
      updatedAt: '2026-04-14',
      tags: ['日记']
    }
  ])

  const publicBlogs = ref([
    {
      id: 101,
      title: 'JavaScript 入门教程',
      content: 'JavaScript 是一种轻量级的编程语言，广泛用于网页开发。本教程将带你入门 JavaScript 的基础知识。',
      author: 'teacher_wang',
      authorId: 2,
      isPublic: true,
      createdAt: '2026-04-01',
      updatedAt: '2026-04-05',
      tags: ['JavaScript', '入门']
    },
    {
      id: 102,
      title: 'Vue3 组合式 API 详解',
      content: 'Vue3 的组合式 API 是一个重大改进，它允许我们使用函数式的方式组织代码，提高了代码的可复用性和可维护性。',
      author: 'frontend_master',
      authorId: 3,
      isPublic: true,
      createdAt: '2026-04-08',
      updatedAt: '2026-04-10',
      tags: ['Vue3', 'Composition API']
    },
    {
      id: 103,
      title: '前端性能优化技巧',
      content: '前端性能优化是提升用户体验的重要方面。本文将介绍一些常用的前端性能优化技巧，包括代码分割、懒加载、缓存策略等。',
      author: 'performance_guru',
      authorId: 4,
      isPublic: true,
      createdAt: '2026-04-11',
      updatedAt: '2026-04-12',
      tags: ['性能优化', '前端']
    }
  ])

  const currentBlog = ref(null)

  const getMyBlogs = computed(() => myBlogs.value)
  const getPublicBlogs = computed(() => publicBlogs.value)
  const getCurrentBlog = computed(() => currentBlog.value)

  function getBlogById(id) {
    const allBlogs = [...myBlogs.value, ...publicBlogs.value]
    return allBlogs.find(blog => blog.id === parseInt(id))
  }

  function setCurrentBlog(blog) {
    currentBlog.value = blog
  }

  function addBlog(blog) {
    const newId = Math.max(...myBlogs.value.map(b => b.id), 0) + 1
    const newBlog = {
      ...blog,
      id: newId,
      author: 'demo_user',
      authorId: 1,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    }
    myBlogs.value.push(newBlog)
    if (newBlog.isPublic) {
      publicBlogs.value.push(newBlog)
    }
    return newBlog
  }

  function updateBlog(id, updatedBlog) {
    const index = myBlogs.value.findIndex(blog => blog.id === parseInt(id))
    if (index !== -1) {
      myBlogs.value[index] = {
        ...myBlogs.value[index],
        ...updatedBlog,
        updatedAt: new Date().toISOString().split('T')[0]
      }
      
      const publicIndex = publicBlogs.value.findIndex(blog => blog.id === parseInt(id))
      if (myBlogs.value[index].isPublic) {
        if (publicIndex !== -1) {
          publicBlogs.value[publicIndex] = myBlogs.value[index]
        } else {
          publicBlogs.value.push(myBlogs.value[index])
        }
      } else {
        if (publicIndex !== -1) {
          publicBlogs.value.splice(publicIndex, 1)
        }
      }
      
      return myBlogs.value[index]
    }
    return null
  }

  function deleteBlog(id) {
    const index = myBlogs.value.findIndex(blog => blog.id === parseInt(id))
    if (index !== -1) {
      myBlogs.value.splice(index, 1)
      
      const publicIndex = publicBlogs.value.findIndex(blog => blog.id === parseInt(id))
      if (publicIndex !== -1) {
        publicBlogs.value.splice(publicIndex, 1)
      }
      
      return true
    }
    return false
  }

  return {
    myBlogs,
    publicBlogs,
    currentBlog,
    getMyBlogs,
    getPublicBlogs,
    getCurrentBlog,
    getBlogById,
    setCurrentBlog,
    addBlog,
    updateBlog,
    deleteBlog
  }
})
