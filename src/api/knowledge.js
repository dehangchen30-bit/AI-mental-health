import service from "@/utils/request"

// 获取文章分类
export function categoryTree() {
  return service.get('/knowledge/category/tree')
}

// 获取知识文章列表
export function articlePage(params) {
  return service.get('/knowledge/article/page', { params })
}

// 文件上传
export function uploadFile(file, businessInfo) {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('businessType', 'ARTICLE')
  formData.append('businessId', businessInfo.businessId)
  formData.append('businessField', 'cover')
  return service.post('/file/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

// 创建文章
export function createArticle(data) {
  return service.post('/knowledge/article', data)
}

// 获取知识文章详情
export function articleDetail(id) {
  return service.get(`/knowledge/article/${id}`)
}
// 更新文章
export function updateArticle(id, data) {
  return service.put(`/knowledge/article/${id}`, data)
}
// 更新文章状态
export function changeArticleStatus(id, data) {
  return service.put(`/knowledge/article/${id}/status`, data)
}
// 删除知识文章
export function deleteArticle(id) {
  return service.delete(`/knowledge/article/${id}`)
}
