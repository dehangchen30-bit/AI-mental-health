<script setup>
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

const iconUrl = new URL('@/assets/images/robot-fill.png', import.meta.url).href
const router = useRouter()

// 检查登录状态的函数
const checkLogin = () => {
  const token = localStorage.getItem('token')
  const userInfo = localStorage.getItem('userInfo')
  return token && userInfo
}

// 跳转到咨询页面
const goToConsultation = () => {
  if (checkLogin()) {
    router.push('/consultation')
  } else {
    ElMessageBox.confirm('您还未登录，是否去登录？', '温馨提示', {
      confirmButtonText: '去登录',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      router.push('/auth/login')
    }).catch(() => {
      ElMessage.info('已取消登录')
    })
  }
}

// 跳转到情绪日记页面
const goToEmotionDiary = () => {
  if (checkLogin()) {
    router.push('/emotion-diary')
  } else {
    ElMessageBox.confirm('您还未登录，是否去登录？', '提示', {
      confirmButtonText: '去登录',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      router.push('/auth/login')
    }).catch(() => {
      ElMessage.info('已取消登录')
    })
  }
}
</script>

<template>
  <div class="home-container">
    <div class="content">
      <div class="text">
        <h2 class="title">
          一次温暖的对话<br />
          <span class="highlight-text">化孤独为慰籍</span>
        </h2>
        <p class="description">
          每个深夜，每个焦虑的时刻，我们都在这里，不必独自承受，让心与心的连接温暖您的每一天
        </p>
        <div class="hero-actions">
          <el-button size="large" @click="goToConsultation">开始倾诉，获得陪伴</el-button>
          <el-button size="large" style="border-color: #fff;" color="transparent" @click="goToEmotionDiary">记录心情，释放情感</el-button>
        </div>
      </div>
      <div class="robot">
        <el-image :src="iconUrl" alt="robot" style="width: 150px; height: 150px;" class="robot-image" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.home-container {
  background: linear-gradient(90deg, rgb(74, 156, 140) 0%, rgb(61, 138, 122) 100%) rgba(74, 156, 140, 0.95);
  color: white;
  padding: 5rem 0;
  height: calc(100vh - 285px);
  display: flex;
  align-items: center;
  justify-content: center;

  .content {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 30px;

    .text {
      width: 500px;

      .title {
        font-size: 45px;
        font-weight: bold;
        margin-bottom: 15px;

        .highlight-text {
          color: #ffd700;
        }
      }

      .hero-actions {
        margin-top: 30px;
      }
    }

    .robot {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 260px;
      height: 260px;
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.2);
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 100%);
      box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3);
    }
  }
}

@media (max-width: 768px) {
  .home-container {
    padding: 3rem 0;
    height: auto;
    min-height: calc(100vh - 120px);

    .content {
      flex-direction: column;
      gap: 20px;
      padding: 0 20px;

      .text {
        width: 100%;
        text-align: center;

        .title {
          font-size: 28px;
        }

        .hero-actions {
          margin-top: 20px;
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
        }
      }

      .robot {
        width: 180px;
        height: 180px;

        .robot-image {
          width: 100px !important;
          height: 100px !important;
        }
      }
    }
  }
}
</style>
