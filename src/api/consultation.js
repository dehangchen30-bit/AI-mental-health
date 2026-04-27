import service from '@/utils/request'

// 创建新会话
export function startSession(data) {
  return service.post('/psychological-chat/session/start', data)
}

// 分页查询咨询会话
export function getSessionList(params) {
  return service.get('/psychological-chat/sessions', {params})
}

// 删除咨询会话
export function deleteSession(sessionId) {
  return service.delete(`/psychological-chat/sessions/${sessionId}`)
}

// 获取会话消息列表
export function getSessionMessages(sessionId) {
  return service.get(`/psychological-chat/sessions/${sessionId}/messages`)
}

// 获取会话情绪分析结果
export function getSessionEmotion(sessionId) {
  return service.get(`/psychological-chat/session/${sessionId}/emotion`)
}
