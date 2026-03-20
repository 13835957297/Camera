<template>
  <div class="home-container">
    <h2 class="text-3xl font-bold mb-6">系统概览</h2>
    <div v-if="loading" class="flex justify-center items-center h-64">
      <div class="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 class="text-xl font-semibold mb-2">拍摄模式</h3>
        <p class="text-3xl font-bold text-primary">{{ overview.mode }}张</p>
        <p class="text-gray-600 dark:text-gray-400">包围曝光</p>
      </div>
      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 class="text-xl font-semibold mb-2">基准快门</h3>
        <p class="text-3xl font-bold text-primary">{{ overview.base_us ? overview.base_us.toFixed(0) : 0 }}</p>
        <p class="text-gray-600 dark:text-gray-400">微秒</p>
      </div>
      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 class="text-xl font-semibold mb-2">HDR算法</h3>
        <p class="text-3xl font-bold text-green-500">{{ overview.use_debevec ? 'Debevec' : 'Mertens' }}</p>
        <p class="text-gray-600 dark:text-gray-400">{{ overview.use_debevec ? '专业模式' : '日常模式' }}</p>
      </div>
      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 class="text-xl font-semibold mb-2">系统状态</h3>
        <p class="text-3xl font-bold text-green-500">{{ scanStatus.status }}</p>
        <p class="text-gray-600 dark:text-gray-400">{{ scanStatus.message }}</p>
      </div>
    </div>
    <div class="mt-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h3 class="text-xl font-semibold mb-4">操作面板</h3>
      <div class="flex flex-wrap gap-4">
        <button @click="startScan" :disabled="operationLoading" class="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50">
          {{ operationLoading ? '执行中...' : '全部执行' }}
        </button>
        <button @click="getImages" :disabled="operationLoading" class="bg-secondary hover:bg-secondary/90 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50">
          {{ operationLoading ? '加载中...' : '查看图片' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { systemApi, cameraApi, imageApi } from '../services/api';

// 路由实例
const router = useRouter();

// 系统概览数据
const overview = ref({
  mode: 5,
  base_us: 10000.0,
  use_debevec: true
});

// 扫描状态
const scanStatus = ref({
  status: 'idle',
  message: 'Ready'
});

// 加载状态
const loading = ref(true);
const operationLoading = ref(false);

// 获取系统概览
const getOverview = async () => {
  try {
    loading.value = true;
    const response = await systemApi.getOverview();
    overview.value = response.data;
  } catch (error) {
    console.error('获取系统概览失败:', error);
  } finally {
    loading.value = false;
  }
};

// 获取扫描状态
const getScanStatus = async () => {
  try {
    const response = await cameraApi.getStatus();
    scanStatus.value = response.data;
  } catch (error) {
    console.error('获取扫描状态失败:', error);
  }
};

// 开始扫描
const startScan = async () => {
  try {
    operationLoading.value = true;
    const response = await systemApi.executeAll(false); // 传递 loop 参数，默认为 false
    // 定期获取扫描状态
    const interval = setInterval(async () => {
      try {
        const statusResponse = await cameraApi.getStatus();
        if (statusResponse.data.code === 200) {
          clearInterval(interval);
          operationLoading.value = false;
          // 显示成功提示
          const toast = document.createElement('div');
          toast.className = 'fixed top-8 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transition-all duration-300 transform translate-y-0 opacity-100';
          toast.textContent = '拍摄完成';
          document.body.appendChild(toast);
          setTimeout(() => {
            toast.classList.add('translate-y-[-100%]', 'opacity-0');
            setTimeout(() => {
              document.body.removeChild(toast);
            }, 300);
          }, 3000);
          scanStatus.value = {
            status: 'completed',
            message: '拍摄成功'
          };
        } else if (statusResponse.data.code === 400 || statusResponse.data.code === 500) {
          clearInterval(interval);
          operationLoading.value = false;
          // 显示错误提示
          const toast = document.createElement('div');
          toast.className = 'fixed top-8 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transition-all duration-300 transform translate-y-0 opacity-100';
          toast.textContent = statusResponse.data.message || '拍摄失败';
          document.body.appendChild(toast);
          setTimeout(() => {
            toast.classList.add('translate-y-[-100%]', 'opacity-0');
            setTimeout(() => {
              document.body.removeChild(toast);
            }, 300);
          }, 3000);
        }
      } catch (error) {
        console.error('获取扫描状态失败:', error);
      }
    }, 3000); // 每3秒调用一次
  } catch (error) {
    console.error('开始扫描失败:', error);
    operationLoading.value = false;
    // 显示错误提示
    const toast = document.createElement('div');
    toast.className = 'fixed top-8 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transition-all duration-300 transform translate-y-0 opacity-100';
    toast.textContent = '开始扫描失败，请重试';
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('translate-y-[-100%]', 'opacity-0');
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 300);
    }, 3000);
  }
};

// 查看图片
const getImages = async () => {
  // 跳转到CamerasView页面
  router.push('/cameras');
};

// 页面加载时获取系统概览和扫描状态
onMounted(() => {
  getOverview();
  // 重置系统状态为Ready
  scanStatus.value = {
    status: 'idle',
    message: 'Ready'
  };
  // 每5秒刷新一次扫描状态
  // setInterval(getScanStatus, 5000);
});
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
}
</style>