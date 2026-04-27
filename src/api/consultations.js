import service from "@/utils/request"

// 获取咨询记录列表
export function getConsultationsPage(params) {
  return service.get('/psychological-chat/sessions', { params })
}
// 获取会话消息列表
export function getSessionDetail(sessionId) {
  return service.get(`/psychological-chat/sessions/${sessionId}/messages`)
}
