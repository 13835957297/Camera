import axios from 'axios';
import config from '../config';

// 创建axios实例
const api = axios.create({
  baseURL: config.backendUrl,
  timeout: 1000000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// 系统概览相关接口
export const systemApi = {
  // 获取系统概览信息
  getOverview: () => api.get('/api/settings'),
  // 执行所有任务
  executeAll: (loop = false) => api.post('/api/start-scan', { loop }),
  // 一键开始系统
  startSystem: (loop = false) => api.post('/api/start-scan', { loop }),
  // 重置系统
  resetSystem: (loop = false) => api.post('/api/start-scan', { loop }),
  // 导出数据
  exportData: () => api.get('/api/images')
};

// 摄像头相关接口
export const cameraApi = {
  // 获取摄像头状态
  getStatus: () => api.get('/api/scan-status'),
  // 获取摄像头参数
  getParams: () => api.get('/api/settings'),
  // 保存摄像头参数
  saveParams: (params) => api.post('/api/settings', params)
};

// 图片相关接口
export const imageApi = {
  // 获取图片列表
  getImages: () => api.get('/api/images')
};

export default api;