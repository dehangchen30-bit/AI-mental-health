import service from '@/utils/request'

// 创建或更新情绪日记
export const addEmotionDiary = (data) => {
  return service.post('/emotion-diary', data)
}
