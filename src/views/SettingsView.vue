<template>
  <div class="settings-container">
    <h2 class="text-3xl font-bold mb-6">摄像头参数设置</h2>
    <div v-if="loading" class="flex justify-center items-center h-96">
      <div class="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
    <div v-else class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <form @submit.prevent="saveSettings">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="form-group">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              拍摄模式（3/5/7张）
            </label>
            <div class="flex items-center">
              <select v-model.number="settings.mode" class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="3">3张</option>
                <option value="5">5张</option>
                <option value="7">7张</option>
              </select>
              <button type="button" class="ml-2 text-secondary hover:text-secondary/80" @click="showHelp('mode')">
                ?
              </button>
            </div>
          </div>
          <div class="form-group">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              基准快门 (微秒)
            </label>
            <div class="flex items-center">
              <input type="number" v-model.number="settings.base_us" min="10" max="20000" class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
              <span class="ml-2 text-sm text-gray-500 dark:text-gray-400">范围 10-20000</span>
              <button type="button" class="ml-2 text-secondary hover:text-secondary/80" @click="showHelp('base_us')">
                ?
              </button>
            </div>
          </div>
          <div class="form-group">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              HDR算法
            </label>
            <div class="flex items-center">
              <select v-model="settings.use_debevec" class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                <option :value="true">Debevec（专业）</option>
                <option :value="false">Mertens（日常）</option>
              </select>
              <button type="button" class="ml-2 text-secondary hover:text-secondary/80" @click="showHelp('use_debevec')">
                ?
              </button>
            </div>
          </div>
          <div class="form-group">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              清晰度
            </label>
            <div class="flex items-center">
              <input type="number" v-model.number="settings.sharpness" step="0.1" min="0" max="16" class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
              <span class="ml-2 text-sm text-gray-500 dark:text-gray-400">范围 0-16.0</span>
              <button type="button" class="ml-2 text-secondary hover:text-secondary/80" @click="showHelp('sharpness')">
                ?
              </button>
            </div>
          </div>
          <div class="form-group">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              对比度
            </label>
            <div class="flex items-center">
              <input type="number" v-model.number="settings.contrast" step="0.1" min="0" max="32" class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
              <span class="ml-2 text-sm text-gray-500 dark:text-gray-400">范围 0-32.0</span>
              <button type="button" class="ml-2 text-secondary hover:text-secondary/80" @click="showHelp('contrast')">
                ?
              </button>
            </div>
          </div>
          <div class="form-group">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              亮度
            </label>
            <div class="flex items-center">
              <input type="number" v-model.number="settings.brightness" step="0.1" min="-1" max="1" class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
              <span class="ml-2 text-sm text-gray-500 dark:text-gray-400">范围 -1.0-1.0</span>
              <button type="button" class="ml-2 text-secondary hover:text-secondary/80" @click="showHelp('brightness')">
                ?
              </button>
            </div>
          </div>
          <div class="form-group">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              饱和度
            </label>
            <div class="flex items-center">
              <input type="number" v-model.number="settings.saturation" step="0.1" min="0" max="32" class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
              <span class="ml-2 text-sm text-gray-500 dark:text-gray-400">范围 0-32.0</span>
              <button type="button" class="ml-2 text-secondary hover:text-secondary/80" @click="showHelp('saturation')">
                ?
              </button>
            </div>
          </div>
          <div class="form-group">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              全局增益
            </label>
            <div class="flex items-center">
              <input type="number" v-model.number="settings.gain_global" step="0.1" min="1" max="16" class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
              <span class="ml-2 text-sm text-gray-500 dark:text-gray-400">范围 1.0-16.0</span>
              <button type="button" class="ml-2 text-secondary hover:text-secondary/80" @click="showHelp('gain_global')">
                ?
              </button>
            </div>
          </div>
          <div class="form-group">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              快门比例系数
            </label>
            <div class="flex items-center">
              <input type="number" v-model.number="settings.shutter_offset" step="0.1" min="0.1" max="10" class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
              <span class="ml-2 text-sm text-gray-500 dark:text-gray-400">范围 0.1-10.0</span>
              <button type="button" class="ml-2 text-secondary hover:text-secondary/80" @click="showHelp('shutter_offset')">
                ?
              </button>
            </div>
          </div>
        </div>
        <div class="mt-6 flex justify-end">
          <button type="submit" :disabled="saving" class="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50">
            {{ saving ? '保存中...' : '保存' }}
          </button>
        </div>
      </form>
    </div>
    <!-- 帮助弹窗 -->
    <div v-if="helpVisible" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl max-w-md">
        <h4 class="text-lg font-semibold mb-2">参数说明</h4>
        <p class="text-gray-600 dark:text-gray-400 mb-4">{{ helpText }}</p>
        <button @click="helpVisible = false" class="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg font-medium transition-colors">
          关闭
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { cameraApi } from '../services/api';

// 初始设置
const settings = ref({
  mode: 5,
  base_us: 10000.0,
  use_debevec: true,
  sharpness: 1.0,
  contrast: 1.0,
  brightness: 0.0,
  saturation: 1.0,
  gain_global: 1.0,
  shutter_offset: 1.0
});

// 加载状态
const loading = ref(true);
const saving = ref(false);

// 帮助信息
const helpVisible = ref(false);
const helpText = ref('');

const showHelp = (field) => {
  const helpMessages = {
    mode: '设置包围曝光的照片数量，支持 3/5/7 张',
    base_us: '基准快门，单位微秒，范围 10-20000',
    use_debevec: '选择HDR算法，Debevec为专业模式，Mertens为日常模式',
    sharpness: '调整图像清晰度，范围 0-16.0',
    contrast: '调整图像对比度，范围 0-32.0',
    brightness: '调整图像亮度，范围 -1.0-1.0',
    saturation: '调整图像饱和度，范围 0-32.0',
    gain_global: '调整全局增益，范围 1.0-16.0',
    shutter_offset: '快门比例系数，范围 0.1-10.0'
  };
  helpText.value = helpMessages[field];
  helpVisible.value = true;
};

// 获取摄像头参数
const getCameraParams = async () => {
  try {
    loading.value = true;
    const response = await cameraApi.getParams();
    settings.value = response.data;
  } catch (error) {
    console.error('获取摄像头参数失败:', error);
  } finally {
    loading.value = false;
  }
};

// 保存设置
const saveSettings = async () => {
  try {
    saving.value = true;
    const response = await cameraApi.saveParams(settings.value);
    alert(response.data.message);
  } catch (error) {
    console.error('保存设置失败:', error);
  } finally {
    saving.value = false;
  }
};

// 页面加载时获取摄像头参数
onMounted(() => {
  getCameraParams();
});
</script>

<style scoped>
.settings-container {
  max-width: 1200px;
  margin: 0 auto;
}

.form-group {
  text-align: left;
}
</style>