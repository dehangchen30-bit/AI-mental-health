import service from '@/utils/request'

// 获取知识文章详情
export const getArticleDetail = (articleId) => {
  return service.get(`/knowledge/article/${articleId}`)
}
