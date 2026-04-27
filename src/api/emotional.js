import service from '@/utils/request'

// 获取分页查询情绪日志
export function getEmotionalPage(params) {
  return service.get('/emotion-diary/admin/page', {params})
}
// 删除情绪日记
export function deleteEmotional(id) {
  return service.delete(`/emotion-diary/admin/${id}`)
}
