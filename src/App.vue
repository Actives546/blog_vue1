<template>
  <div id="app">
    <header class="header">
      <div class="container">
        <h1 class="logo">博客系统</h1>
        <nav class="nav">
          <router-link to="/" class="nav-link">首页</router-link>
          <router-link to="/blogs" class="nav-link">公开博客</router-link>
          <router-link to="/my-blogs" class="nav-link">我的博客</router-link>
          <router-link to="/profile" class="nav-link">个人中心</router-link>
        </nav>
      </div>
    </header>
    <main class="main">
      <div class="container">
        <router-view />
      </div>
    </main>
    <footer class="footer">
      <div class="container">
        <p>&copy; 2026 博客系统. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
</script>

<style scoped>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background-color: #ffffff;
  color: #2c3e50;
  padding: 1rem 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  border-bottom: 1px solid #e0e0e0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.logo {
  margin: 0;
  font-size: 1.5rem;
  display: inline-block;
}

.nav {
  display: inline-block;
  margin-left: 2rem;
}

.nav-link {
  color: #2c3e50;
  text-decoration: none;
  margin-right: 1.5rem;
  font-size: 1rem;
  transition: color 0.3s;
}

.nav-link:hover {
  color: #3498db;
}

.nav-link.router-link-active {
  font-weight: bold;
  color: #3498db;
}

.main {
  flex: 1;
  padding: 6rem 0 2rem 0;
}

.footer {
  background-color: #ffffff;
  color: #7f8c8d;
  padding: 1.5rem 0;
  text-align: center;
  border-top: 1px solid #e0e0e0;
  font-size: 0.9rem;
}
</style>
