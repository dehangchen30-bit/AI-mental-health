import service from '@/utils/request'

// 获取知识文章列表
export const getKnowledgeList = (params) => {
  return service.get('/knowledge/article/page', { params })
}