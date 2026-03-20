<template>
  <div class="app-container">
    <header class="bg-primary text-white p-4 shadow-md">
      <h1 class="text-2xl font-bold">Shower 相机系统</h1>
    </header>
    <nav class="bg-dark text-white p-4">
      <ul class="flex space-x-6">
        <li>
          <router-link to="/" class="hover:text-secondary transition-colors">首页</router-link>
        </li>
        <li>
          <router-link to="/settings" class="hover:text-secondary transition-colors">参数设置</router-link>
        </li>
        <li>
          <router-link to="/cameras" class="hover:text-secondary transition-colors">摄像头监控</router-link>
        </li>
      </ul>
    </nav>
    <main class="p-6">
      <router-view />
    </main>
    <footer class="bg-dark text-white p-4 mt-6">
      <p>© 2026 Shower 相机系统</p>
    </footer>
  </div>
</template>

<script setup>
// App组件逻辑
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>