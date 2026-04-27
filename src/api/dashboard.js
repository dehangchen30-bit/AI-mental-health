import service from '@/utils/request'

// 获取综合数据分析
export function getAnalyticsOverview() {
  return service.get('/data-analytics/overview')
}