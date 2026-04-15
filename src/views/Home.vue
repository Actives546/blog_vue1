<template>
  <div class="home">
    <div class="hero">
      <h1>欢迎来到博客系统</h1>
      <p>分享知识，记录生活，与志同道合的人一起成长</p>
    </div>
    
    <div class="features">
      <div class="feature">
        <h3>📝 创作博客</h3>
        <p>轻松创建和管理您的博客文章，支持富文本编辑</p>
      </div>
      <div class="feature">
        <h3>👤 个人中心</h3>
        <p>管理您的个人信息，设置头像和简介</p>
      </div>
      <div class="feature">
        <h3>🌐 发现内容</h3>
        <p>浏览其他用户公开的博客文章，学习新知识</p>
      </div>
    </div>
    
    <div class="quick-actions">
      <h2>快速操作</h2>
      <div class="actions">
        <router-link to="/my-blogs/create" class="action-btn primary">
          创建新博客
        </router-link>
        <router-link to="/blogs" class="action-btn secondary">
          浏览公开博客
        </router-link>
        <router-link to="/profile" class="action-btn secondary">
          管理个人信息
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.home {
  text-align: center;
}

.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  border-radius: 1rem;
  margin-bottom: 3rem;
}

.hero h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.hero p {
  font-size: 1.2rem;
  opacity: 0.9;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.feature {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.feature:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}

.feature h3 {
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.feature p {
  color: #7f8c8d;
  line-height: 1.6;
}

.quick-actions {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.quick-actions h2 {
  margin-bottom: 1.5rem;
  color: #2c3e50;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
}

.action-btn {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  border-radius: 0.5rem;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s;
}

.action-btn.primary {
  background-color: #3498db;
  color: white;
}

.action-btn.primary:hover {
  background-color: #2980b9;
  transform: translateY(-2px);
}

.action-btn.secondary {
  background-color: #ecf0f1;
  color: #2c3e50;
  border: 1px solid #bdc3c7;
}

.action-btn.secondary:hover {
  background-color: #bdc3c7;
  transform: translateY(-2px);
}
</style>
