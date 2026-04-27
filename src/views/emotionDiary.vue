<script setup>
import { onMounted, ref } from "vue";
import { ElMessage } from "element-plus";
import { getSessionList, getSessionMessages } from "@/api/consultation";

const iconUrl = new URL("@/assets/images/机器人.png", import.meta.url).href;
const userIconUrl = new URL("@/assets/images/user.jpg", import.meta.url).href;

const sessionList = ref([]);
const currentSession = ref(null);
const messages = ref([]);
const loading = ref(false);

const getSessionPage = () => {
  loading.value = true;
  getSessionList({
    pageNum: 1,
    pageSize: 100,
  })
    .then((res) => {
      sessionList.value = res.records || [];
      loading.value = false;
    })
    .catch(() => {
      loading.value = false;
    });
};

const handleSessionClick = (session) => {
  currentSession.value = session;
  getSessionMessages(session.id).then((res) => {
    messages.value = res || [];
  });
};

const formatTime = (time) => {
  if (!time) return "";
  const date = new Date(time);
  return date.toLocaleString();
};

const getPreviewText = (session) => {
  return session.lastMessage || session.sessionTitle || "点击查看详情";
};

onMounted(() => {
  getSessionPage();
});
</script>

<template>
  <div class="emotionDiary-container">
    <div class="header-section">
      <div class="header-content">
        <el-image :src="iconUrl" style="width: 50px; height: 50px"></el-image>
        <h1>AI对话记录</h1>
      </div>
    </div>
    <div class="content">
      <div class="chat-records">
        <!-- 会话列表 -->
        <div class="session-list">
          <div class="list-header">会话列表</div>
          <div class="session-items" v-loading="loading">
            <div v-if="sessionList.length === 0 && !loading" class="empty-tip">
              暂无对话记录
            </div>
            <div
              v-for="session in sessionList"
              :key="session.id"
              class="session-item"
              :class="{ active: currentSession?.id === session.id }"
              @click="handleSessionClick(session)"
            >
              <div class="session-title">
                {{ session.sessionTitle || "新会话" }}
              </div>
              <div class="session-time">
                {{ formatTime(session.startedAt) }}
              </div>
            </div>
          </div>
        </div>
        <!-- 消息详情 -->
        <div class="message-detail">
          <div class="detail-header">
            <span>{{
              currentSession?.sessionTitle || "选择会话查看详情"
            }}</span>
          </div>
          <div class="messages-container">
            <div v-if="!currentSession" class="empty-tip">
              请选择一个会话查看对话记录
            </div>
            <div v-else-if="messages.length === 0" class="empty-tip">
              暂无消息记录
            </div>
            <div v-else class="message-list">
              <div
                v-for="msg in messages"
                :key="msg.id"
                class="message-item"
                :class="msg.senderType === 1 ? 'user' : 'ai'"
              >
                <div class="message-avatar">
                  <el-image
                    :src="msg.senderType === 1 ? userIconUrl : iconUrl"
                    style="width: 32px; height: 32px; border-radius: 50%"
                  />
                </div>
                <div class="message-content">
                  <div class="message-bubble">
                    <p>{{ msg.content }}</p>
                  </div>
                  <div class="message-time">
                    {{ formatTime(msg.createdAt) }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.emotionDiary-container {
  background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);
  min-height: 100vh;

  .header-section {
    background: linear-gradient(135deg, #7ed321 0%, #f5a623 100%);
    color: white;
    padding: 32px;

    .header-content {
      display: flex;
      align-items: center;
      gap: 12px;
      max-width: 1200px;
      margin: 0 auto;
    }
  }

  .content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;

    .chat-records {
      display: flex;
      gap: 20px;
      height: calc(100vh - 150px);

      .session-list {
        width: 320px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        overflow: hidden;

        .list-header {
          padding: 16px 20px;
          font-size: 16px;
          font-weight: 600;
          color: #374151;
          border-bottom: 1px solid #e5e7eb;
        }

        .session-items {
          flex: 1;
          overflow-y: auto;
          padding: 12px;

          .empty-tip {
            text-align: center;
            color: #9ca3af;
            padding: 40px 0;
            font-size: 14px;
          }

          .session-item {
            padding: 14px 16px;
            border-radius: 10px;
            cursor: pointer;
            margin-bottom: 8px;
            background: #f9fafb;
            transition: all 0.3s ease;
            border: 2px solid transparent;

            &:hover {
              background: #f3f4f6;
              border-color: #e5e7eb;
            }

            &.active {
              background: #eff6ff;
              border-color: #3b82f6;
            }

            .session-title {
              font-size: 14px;
              font-weight: 500;
              color: #374151;
              margin-bottom: 6px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

            .session-time {
              font-size: 12px;
              color: #9ca3af;
            }
          }
        }
      }

      .message-detail {
        flex: 1;
        background: white;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        overflow: hidden;

        .detail-header {
          padding: 16px 20px;
          font-size: 16px;
          font-weight: 600;
          color: #374151;
          border-bottom: 1px solid #e5e7eb;
        }

        .messages-container {
          flex: 1;
          overflow-y: auto;
          padding: 20px;

          .empty-tip {
            text-align: center;
            color: #9ca3af;
            padding: 60px 0;
            font-size: 14px;
          }

          .message-list {
            display: flex;
            flex-direction: column;
            gap: 16px;

            .message-item {
              display: flex;
              gap: 12px;
              align-items: flex-start;

              &.user {
                flex-direction: row-reverse;

                .message-content {
                  align-items: flex-end;

                  .message-bubble {
                    background: #3b82f6;
                    color: white;
                    border-radius: 16px 16px 4px 16px;
                  }
                }
              }

              &.ai {
                .message-content {
                  align-items: flex-start;

                  .message-bubble {
                    background: #f3f4f6;
                    color: #374151;
                    border-radius: 16px 16px 16px 4px;
                  }
                }
              }

              .message-avatar {
                flex-shrink: 0;
              }

              .message-content {
                display: flex;
                flex-direction: column;
                max-width: 70%;

                .message-bubble {
                  padding: 12px 16px;
                  font-size: 14px;
                  line-height: 1.5;

                  p {
                    margin: 0;
                  }
                }

                .message-time {
                  font-size: 11px;
                  color: #9ca3af;
                  margin-top: 4px;
                }
              }
            }
          }
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .emotionDiary-container {
    .header-section {
      padding: 20px;

      .header-content {
        h1 {
          font-size: 20px;
        }
      }
    }

    .content {
      padding: 10px;

      .chat-records {
        flex-direction: column;
        height: auto;

        .session-list {
          width: 100%;
          max-height: 250px;

          .session-items {
            .session-item {
              padding: 12px;

              .session-title {
                font-size: 13px;
              }

              .session-time {
                font-size: 11px;
              }
            }
          }
        }

        .message-detail {
          min-height: 400px;

          .detail-header {
            padding: 12px 16px;
            font-size: 14px;
          }

          .messages-container {
            padding: 16px;

            .message-item {
              .message-content {
                max-width: 85%;

                .message-bubble {
                  padding: 10px 14px;
                  font-size: 13px;
                }
              }
            }
          }
        }
      }
    }
  }
}
</style>
