import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Blogs from '@/views/Blogs.vue'
import MyBlogs from '@/views/MyBlogs.vue'
import Profile from '@/views/Profile.vue'
import BlogDetail from '@/views/BlogDetail.vue'
import BlogEdit from '@/views/BlogEdit.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { title: '首页' }
  },
  {
    path: '/blogs',
    name: 'Blogs',
    component: Blogs,
    meta: { title: '公开博客' }
  },
  {
    path: '/blogs/:id',
    name: 'BlogDetail',
    component: BlogDetail,
    meta: { title: '博客详情' }
  },
  {
    path: '/my-blogs',
    name: 'MyBlogs',
    component: MyBlogs,
    meta: { title: '我的博客' }
  },
  {
    path: '/my-blogs/create',
    name: 'BlogCreate',
    component: BlogEdit,
    meta: { title: '创建博客' }
  },
  {
    path: '/my-blogs/edit/:id',
    name: 'BlogEdit',
    component: BlogEdit,
    meta: { title: '编辑博客' }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: { title: '个人中心' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title ? `${to.meta.title} - 博客系统` : '博客系统'
  next()
})

export default router
