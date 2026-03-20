<template>
  <div class="cameras-container">
    <h2 class="text-3xl font-bold mb-6">摄像头监控</h2>
    <div v-if="loading" class="flex justify-center items-center h-96">
      <div class="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="camera in cameras" :key="camera.id" class="camera-card bg-black rounded-lg shadow-lg overflow-hidden relative">
        <div class="camera-header absolute top-0 left-0 right-0 bg-primary/80 text-white p-2 flex justify-between items-center z-10">
          <span class="font-medium">{{ camera.name }}</span>
          <span class="text-xs bg-green-500 text-white px-2 py-1 rounded-full">在线</span>
        </div>
        <div class="camera-content h-64 flex items-center justify-center">
          <div v-if="camera.image === ''" class="text-center">
            <div class="w-16 h-16 mx-auto mb-4 relative">
              <div class="absolute inset-0 bg-white rounded-full opacity-20 animate-pulse"></div>
              <div class="absolute inset-2 bg-white rounded-full opacity-40 animate-pulse"></div>
              <div class="absolute inset-4 bg-white rounded-full opacity-60 animate-pulse"></div>
            </div>
            <p class="text-white text-lg">等待照片</p>
          </div>
          <img v-else :src="camera.image" alt="摄像头画面" class="w-full h-full object-cover" />
        </div>
        <!-- <div class="camera-footer absolute bottom-0 left-0 right-0 bg-black/70 text-white p-2 text-xs">
          <div class="flex justify-between">
            <span>{{ camera.last_update }}</span>
            <span>{{ camera.resolution }}</span>
          </div>
        </div> -->
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { cameraApi, imageApi } from '../services/api';
import config from '../config';

// 摄像头数据
const cameras = ref([]);
// 加载状态
const loading = ref(true);
// 摄像头模拟数据
const cameras_data = ref([
            {
                "id": 1,
                "name": "摄像头1",
                "status": "waiting",
                "last_update": "2026-03-10 14:00",
                "resolution": "1920x1080",
                "image": ""
            },
            {
                "id": 2,
                "name": "摄像头2",
                "status": "waiting",
                "last_update": "2026-03-10 14:00",
                "resolution": "1920x1080",
                "image": ""
            },
            {
                "id": 3,
                "name": "摄像头3",
                "status": "waiting",
                "last_update": "2026-03-10 14:00",
                "resolution": "1920x1080",
                "image": ""
            },
            {
                "id": 4,
                "name": "摄像头4",
                "status": "waiting",
                "last_update": "2026-03-10 14:00",
                "resolution": "1920x1080",
                "image": ""
            },
            {
                "id": 5,
                "name": "摄像头5",
                "status": "waiting",
                "last_update": "2026-03-10 14:00",
                "resolution": "1920x1080",
                "image": ""
            },
            {
                "id": 6,
                "name": "摄像头6",
                "status": "waiting",
                "last_update": "2026-03-10 14:00",
                "resolution": "1920x1080",
                "image": ""
            }
        ])


const getCameraImages = async () => {
  try {
    loading.value = true;
    const response = await imageApi.getImages();
    // console.log(11,response.data);
    const res = response.data;
    if (res.code === 200) {
      console.log(22,res.data);
      // 遍历每个摄像头对象，给image字段前面加上config.imageBaseUrl
      cameras.value = res.data.images.map(camera => ({
        ...camera,
        image: camera.image ? `${config.imageBaseUrl}${camera.image}` : ''
      }));
    }
  } catch (error) {
    console.error('获取摄像头图片失败:', error);
  } finally {
    loading.value = false;
  }
}

// 页面加载时获取摄像头状态
onMounted(() => {
  getCameraImages();
  // 每5秒刷新一次摄像头状态
  // setInterval(getCameraStatus, 5000);
});
</script>

<style scoped>
.cameras-container {
  max-width: 1200px;
  margin: 0 auto;
}

.camera-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.camera-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
}
</style>