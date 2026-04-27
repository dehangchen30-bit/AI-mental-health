<script setup>
import PageHead from '@/components/PageHead.vue'
import TableSearch from '@/components/TableSearch.vue'
import { getEmotionalPage, deleteEmotional } from '@/api/emotional'
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 加载状态
const loading = ref(false)

const getEmotionTagType = (emotion) => {
  const emotionTypes = {
    '快乐': 'success',
    '平静': 'info',
    '兴奋': 'warning',
    '愤怒': 'danger',
    '悲伤': 'info',
    '焦虑': 'warning'
  }
  return emotionTypes[emotion] || 'info'
}

const getAiEmotionTagType = (emotion) => {
  const emotionTagMap = {
    '快乐': 'success',
    '平静': 'success',
    '兴奋': 'warning',
    '满足': 'success',
    '愤怒': 'danger',
    '悲伤': 'info',
    '焦虑': 'warning',
    '恐惧': 'danger',
    '沮丧': 'info',
    '压力': 'warning'
  }
  return emotionTagMap[emotion] || 'info'
}

const getEmotionScoreColor = (score) => {
  if (score >= 80) return '#f56c6c'
  if (score >= 60) return '#e6a23c'
  if (score >= 40) return '#909399'
  return '#67c23a'
}

const getRiskLevelTagType = (riskLevel) => {
  const riskTagMap = {
    0: 'success',
    1: 'info',
    2: 'warning',
    3: 'danger'
  }
  return riskTagMap[riskLevel] || 'info'
}

const getRiskLevelText = (riskLevel) => {
  const riskTextMap = {
    0: '正常',
    1: '关注',
    2: '预警',
    3: '危机'
  }
  return riskTextMap[riskLevel] || '未知风险等级'
}
const formItem = [
  { comp: 'input', label: '会话ID', prop: 'userId', placeholder: '请输入用户ID' },
  {
    comp: 'select', label: '情绪评分', prop: 'moodScoreRange', placeholder: '请选择情绪评分', options: [{
      label: '低分（0-3分）',
      value: '0-3'
    }, {
      label: '中分（4-6分）',
      value: '4-6'
    }, {
      label: '高分（7-10分）',
      value: '7-10'
    }]
  },
]

// 列表
const tableData = ref([])
// 分页参数
const pagination = ref({
  total: 0,
  pageSize: 10,
  currentPage: 1,
})
// 分页切换
const handleChange = (page) => {
  pagination.currentPage = page
  handleSearch()
}
const handleSearch = async (formData) => {
  const params = {
    ...formData,
    ...pagination
  }
  loading.value = true
  const { records, total } = await getEmotionalPage(params)
  tableData.value = records
  pagination.total = total
  loading.value = false
}
onMounted(() => {
  handleSearch()
})

// 详情弹窗
const detailDialogVisible = ref(false)
const currentDetail = ref(null)
const aiData = ref(null)
const viewSessionDetail = (row) => {
  currentDetail.value = row
  if (row.aiEmotionAnalysis) {
    aiData.value = JSON.parse(row.aiEmotionAnalysis)
  } else {
    aiData.value = {}
  }
  detailDialogVisible.value = true
}
// 删除
const handleDelete = async (row) => {
  ElMessageBox.confirm('确认删除该条记录吗？', '温馨提示', {
    confirmButtonText: '删除',
    cancelButtonText: '取消',
    type: 'danger'
  }).then(async () => {
    await deleteEmotional(row.id)
    handleSearch()
    ElMessage.success('删除成功')
  })
}
</script>

<template>
  <div>
    <PageHead title="情绪日志" />
    <TableSearch :formItem="formItem" @search="handleSearch" />
    <el-table :data="tableData" style="width: 100%;" v-loading="loading" element-loading-text="加载中...">
      <el-table-column prop="userId" label="会话ID" width="80" />
      <el-table-column label="会话Id" width="80">
        <template #default="scope">
          <el-avatar> {{ scope.row.nickname }}</el-avatar>
        </template>
      </el-table-column>
      <el-table-column prop="diaryDate" label="记录日期" width="100" />
      <el-table-column prop="moodScore" label="情绪评分" width="150">
        <template #default="scope">
          <el-rate :model-value="scope.row.moodScore" :max="10" disabled />
        </template>
      </el-table-column>
      <el-table-column label="生活指标" width="120">
        <template #default="scope">
          <div>
            <p>睡眠：{{ scope.row.sleepQuality }} / 5</p>
            <p>压力：{{ scope.row.stressLevel }} / 5</p>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="emotionTriggers" label="情绪触发因素" width="150" />
      <el-table-column prop="diaryContent" label="日志内容" width="150" />
      <el-table-column label="操作" width="230" fixed="right">
        <template #default="scope">
          <el-button @click="viewSessionDetail(scope.row)" text type="primary">详情</el-button>
          <el-button @click="handleDelete(scope.row)" text type="danger">删除</el-button>
        </template>
      </el-table-column>

      // 空数据提示
      <template #empty v-if="tableData.length === 0">
        <el-empty description="您还没有任何情绪日志哦~" />
      </template>
    </el-table>
    <el-pagination v-if="tableData.length > 0" style="margin-top: 25px;" layout="prev, pager, next" :total="pagination.total"
      :page-size="pagination.size" @current-change="handleChange" />
    <el-dialog title="情绪日志详情" v-model="detailDialogVisible" width="800px" :close-on-click-modal="false">
      <div v-if="currentDetail" class="detail-content">
        <div class="detail-section">
          <h4>用户信息</h4>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="用户名">{{ currentDetail.username }}</el-descriptions-item>
            <el-descriptions-item label="昵称">{{ currentDetail.nickname }}</el-descriptions-item>
            <el-descriptions-item label="用户Id">{{ currentDetail.userId }}</el-descriptions-item>
            <el-descriptions-item label="记录日期">{{ currentDetail.diaryDate }}</el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="detail-section">
          <h4>情绪状态</h4>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="情绪评分" width="150">
              <el-rate :model-value="currentDetail.moodScore" :max="10" disabled />
            </el-descriptions-item>
            <el-descriptions-item label="主要情绪">
              <el-tag :type="getEmotionTagType(currentDetail.dominantEmotion)">{{ currentDetail.dominantEmotion || '-'
              }}</el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="睡眠质量">{{ currentDetail.sleepQuality || '-' }} / 5</el-descriptions-item>
            <el-descriptions-item label="压力水平">{{ currentDetail.stressLevel || '-' }} / 5</el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="detail-section">
          <h4>日记内容</h4>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="情绪触发因素">{{ currentDetail.emotionTriggers || '无' }}</el-descriptions-item>
            <el-descriptions-item label="日记内容">{{ currentDetail.diaryContent || '无' }}</el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="detail-section">
          <h4>AI情绪分析结果</h4>
          <div class="ai-analysis-result">
            <el-descriptions :column="2" border>
              <el-descriptions-item label="主要情绪">
                <el-tag :type="getEmotionTagType(aiData.primaryEmotion)">{{ aiData.primaryEmotion || '-' }}</el-tag>
              </el-descriptions-item>
              <el-descriptions-item label="情绪强度">
                <el-progress :percentage="aiData.emotionScore" stroke-width="8"
                  :color="getEmotionScoreColor(aiData.emotionScore)" />
              </el-descriptions-item>
              <el-descriptions-item label="风险等级">
                <el-tag :type="getEmotionTagType(aiData.riskLevel)">{{ aiData.riskLevel || '-' }}</el-tag>
              </el-descriptions-item>
              <el-descriptions-item label="情绪性质">
                <el-tag :type="aiData.isNegative ? 'danger' : 'success'">{{ aiData.isNegative ? '负面情绪' : '正面情绪'
                }}</el-tag>
              </el-descriptions-item>
            </el-descriptions>
            <div class="ai-suggestion-section">
              <h5>专业建议：</h5>
              <div class="suggestion-content">{{ aiData.suggestion || '无' }}</div>
            </div>
            <div class="ai-risk-section">
              <h5>风险描述：</h5>
              <div class="risk-content">{{ aiData.riskDescription || '无' }}</div>
            </div>
            <div class="ai-improvements-section">
              <h5>改善建议：</h5>
              <div class="improvement-list">
                <ul>
                  <li v-for="improvement in aiData.improvementSuggestions" :key="improvement">{{ improvement }}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div class="detail-section">
          <h4>时间信息</h4>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="创建时间">{{ currentDetail.createdAt }}</el-descriptions-item>
            <el-descriptions-item label="更新时间">{{ currentDetail.updatedAt }}</el-descriptions-item>
          </el-descriptions>
        </div>
      </div>
      <template #footer>
        <el-button @click="detailDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
// 主容器样式
.consultations-container {
  min-height: 100vh;
  padding: 20px;
}

// 表格样式优化
.el-table {
  margin-top: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  background-color: #fff;
  overflow: hidden;
  
  th {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    font-weight: 600;
    border: none;
  }
  
  /* 使用::v-deep穿透scoped样式，确保Element Plus表格行样式生效 */
  :deep(.el-table__body-wrapper) {
    .el-table__row {
      border: 2px solid #E5E7EB;
      border-radius: 15px;
      margin-bottom: 10px;
      transition: all 0.3s ease;
      background: #F9FAFB;
    }
    
    .el-table__row:hover {
      border-color: #667eea;
      background: #f0f7ff;
      transform: translateY(-3px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
    }
  }
  
  /* 移除默认的行样式 */
  .el-table__body {
    background: transparent;
  }
  
  .el-table__cell {
    border-bottom: none;
    padding: 15px;
  }
  
  // 图标颜色
  .el-avatar {
    background: linear-gradient(135deg, #8c9bdc 0%, #764ba2 100%);
    color: white;
  }
}

// 分页样式优化
.el-pagination {
  margin-top: 25px;
  text-align: right;
  padding: 15px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  margin-top: 20px;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
  }
}

/* 使用::v-deep确保样式穿透scoped生效 */
:deep(.el-pagination) {
  .el-pager {
    li {
      border-radius: 4px;
      transition: all 0.3s ease;
      padding: 5px 10px;
      margin: 0 2px;
      border: none !important;
    }
    
    li:hover {
      background-color: #667eea !important;
      color: white !important;
      transform: translateY(-2px) !important;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3) !important;
    }
    
    li.is-active {
      background-color: #667eea !important;
      color: white !important;
    }
  }
}

// 对话框样式优化
.el-dialog {
  border-radius: 12px;
  overflow: hidden;
  
  .el-dialog__header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
  }
  
  .el-dialog__title {
    color: white;
    font-weight: 600;
  }
  
  .el-dialog__headerbtn .el-dialog__close {
    color: white;
    font-size: 20px;
  }
}

// 搜索框样式优化
.el-input__wrapper {
  border-radius: 6px;
  transition: all 0.3s ease;
}

.el-input__wrapper:hover {
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.2);
}

.detail-content {
  .detail-section {
    margin-bottom: 24px;

    h4 {
      margin: 0 0 16px 0;
      color: #303133;
      font-size: 16px;

      i {
        margin-right: 8px;
        color: #409eff;
      }
    }
  }
}

// AI分析相关样式
.ai-analysis-status {
  .ai-status-tag {
    margin-bottom: 4px;

    i {
      margin-right: 4px;
    }
  }

  .ai-analysis-preview {
    font-size: 11px;
    color: #909399;
    margin-top: 2px;
  }
}

.ai-analysis-result {

  .ai-keywords-section,
  .ai-suggestion-section,
  .ai-risk-section,
  .ai-improvements-section {
    margin-top: 16px;
    padding: 12px;
    background-color: #f8f9fa;
    border-radius: 4px;

    h5 {
      margin: 0 0 8px 0;
      color: #606266;
      font-size: 14px;
      font-weight: 600;

      i {
        margin-right: 6px;
        color: #909399;
      }
    }
  }

  .keywords-container {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;

    .keyword-tag {
      background-color: #e1f3d8;
      color: #67c23a;
      border-color: #b3d8a4;
    }
  }

  .suggestion-content,
  .risk-content {
    line-height: 1.6;
    color: #606266;
    background-color: white;
    padding: 8px;
    border-radius: 4px;
    border: 1px solid #ebeef5;
  }

  .improvement-list {
    margin: 0;
    padding-left: 20px;

    li {
      margin-bottom: 4px;
      color: #606266;
      line-height: 1.5;
    }
  }

  .ai-analysis-meta {
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid #ebeef5;

    .analysis-time {
      margin: 0;
      font-size: 12px;
      color: #909399;

      i {
        margin-right: 4px;
      }
    }
  }

  .el-progress {
    .el-progress__text {
      font-size: 12px !important;
    }
  }
}
</style>