<script setup>
import { getConsultationsPage, getSessionDetail } from '@/api/consultations'
import { ref, onMounted } from 'vue'
import PageHead from '@/components/PageHead.vue'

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
const handleSearch = async () => {
  const { records, total } = await getConsultationsPage(pagination.value)
  // console.log(records, total);
  tableData.value = records
  pagination.total = total
}
onMounted(() => {
  handleSearch()
})
// 查看会话详情
const sessionDetail = ref({})
const sessionMessages = ref([])
const loadingMessages = ref(false)
const viewSessionDetail = async (row) => {
  loadingMessages.value = true
  showDetailDialog.value = true
  const res = await getSessionDetail(row.id)
  loadingMessages.value = false
  sessionMessages.value = res
  sessionDetail.value = row

}
const showDetailDialog = ref(false)
</script>
<template>
  <div class="consultations-container">
    <PageHead title="咨询记录" />
    <el-table :data="tableData" style="width: 100%;" v-loading="loadingMessages" element-loading-text="加载中...">
      <el-table-column label="会话ID" width="100">
        <template #default="scope">
          <el-avatar> {{ scope.row.userNickname }}</el-avatar>
        </template>
      </el-table-column>
      <el-table-column label="情绪日志">
        <template #default="scope">
          <div class="session-title">{{ scope.row.sessionTitle }}</div>
          <div class="session-preview">{{ scope.row.lastMessageContent }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="messageCount" label="消息数" width="100" />
      <el-table-column prop="lastMessageTime" label="时间" width="100" />
      <el-table-column label="操作" width="100">
        <template #default="scope">
          <el-button type="primary" text @click="viewSessionDetail(scope.row)">详情</el-button>
        </template>
      </el-table-column>
      // 空数据提示
      <template #empty v-if="tableData.length === 0">
        <el-empty description="您还没有任何咨询记录哦~" />
      </template>
    </el-table>
    <el-pagination v-if="tableData.length > 0" style="margin-top: 25px;" layout="prev, pager, next" :total="pagination.total"
      :page-size="pagination.size" @current-change="handleChange" />
    <el-dialog v-model="showDetailDialog" title="咨询会话详情" width="70%" :close-on-click-modal="false">
      <div class="session-detail">
        <div class="detail-header">
          <div class="detail-row">
            <div class="detail-label">用户: </div>
            <div class="detail-value">{{ sessionDetail.userNickname }}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">开始时间: </div>
            <div class="detail-value">{{ sessionDetail.startedAt }}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">消息数: </div>
            <div class="detail-value">{{ sessionDetail.messageCount }}</div>
          </div>
        </div>
      </div>
      <div class="messages-container">
        <div class="messages-header">
          <div class="messages-title">
            <h4>对话记录</h4>
          </div>
          <div class="messages-list" v-loading="loadingMessages"  element-loading-text="加载中...">
            <div class="message-item" v-for="message in sessionMessages" :key="message.id"
              :class="message.senderType === 1 ? 'user-message' : 'ai-message'">
              <div class="message-header">
                <span class="sender">{{ message.senderType === 1 ? '用户' : 'AI助手' }}</span>
                <span class="time">{{ message.createdAt }}</span>
              </div>
              <div class="message-content">{{ message.content }}</div>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="showDetailDialog = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.consultations-container {
  min-height: 100vh;
  padding: 20px;
  
  /* 表格样式优化 */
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
    
    /* 图标颜色 */
    .el-avatar {
      background: linear-gradient(135deg, #8c9bdc 0%, #764ba2 100%);
      color: white;
    }
  }
  
  /* 分页样式优化 */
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
  /* 对话框样式优化 */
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
    
    .session-detail {
      .detail-header {
        background: linear-gradient(135deg, #f0f9ff 0%, #e8f4fd 100%);
        border-color: #d9ecff;
      }
      
      .detail-row {
        .detail-label {
          color: #667eea;
          font-weight: 600;
        }
        
        .detail-value {
          color: #333;
        }
      }
    }
    
    .messages-container {
      .messages-header {
        color: #667eea;
        
        h4 {
          color: #667eea;
        }
      }
      
      .messages-list {
        background: #fafdff;
        border-color: #d9ecff;
        
        .message-item {
          border-radius: 8px;
          transition: all 0.3s ease;
          
          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
          }
          
          &.user-message {
            background: linear-gradient(135deg, #e8f4fd 0%, #d9ecff 100%);
            border-color: #c6e2ff;
            
            .sender {
              color: #667eea;
            }
          }
          
          &.ai-message {
            background: linear-gradient(135deg, #f0f9f0 0%, #e6f7e6 100%);
            border-color: #d9f7d9;
            
            .sender {
              color: #67c23a;
            }
          }
          
          .message-header {
            .sender {
              font-weight: 600;
            }
            
            .time {
              color: #909399;
            }
          }
          
          .message-content {
            color: #333;
            line-height: 1.6;
          }
        }
      }
    }
  }
  
  /* 搜索框样式优化 */
  .el-input__wrapper {
    border-radius: 6px;
    transition: all 0.3s ease;
  }
  
  .el-input__wrapper:hover {
    box-shadow: 0 2px 8px rgba(102, 126, 234, 0.2);
  }
}

.session-title {
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.session-preview {
  font-size: 13px;
  color: #666;
  margin-bottom: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.session-detail {
  max-height: 70vh;
  overflow-y: auto;

  .detail-header {
    margin-bottom: 20px;
    padding: 16px;
    background: #f8f9fa;
    border-radius: 8px;
    border: 1px solid #e9ecef;
  }

  .detail-row {
    display: flex;
    align-items: center;
    margin-bottom: 8px;

    :last-child {
      margin-bottom: 0;
    }

    .detail-label {
      font-weight: 500;
      color: #495057;
      min-width: 80px;
      margin-right: 8px;
    }

    .detail-value {
      color: #333;
    }
  }
}

.messages-container {
  margin-top: 20px;

  .messages-header {
    margin-bottom: 16px;

    h4 {
      margin: 0;
      color: #333;
      font-size: 16px;
      font-weight: 500;
    }
  }

  .messages-list {
    max-height: 400px;
    overflow-y: auto;
    border: 1px solid #e9ecef;
    border-radius: 8px;
    padding: 16px;
    background: #fff;

    .message-item {
      margin-bottom: 12px;
      padding: 12px;
      border-radius: 8px;
      background: #f8f9fa;
      border: 1px solid #e9ecef;

      :last-child {
        margin-bottom: 0;
      }

      &.user-message {
        background: #e8f4fd;
      }

      &.ai-message {
        background: #f0f9f0;
      }
    }

    .message-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;

      .sender {
        font-weight: 500;
        color: #333;
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .time {
        font-size: 12px;
        color: #999;
      }

      .message-content {
        color: #333;
        line-height: 1.6;
        white-space: pre-wrap;
        margin-top: 8px;
        font-size: 14px;
      }
    }
  }
}
</style>
