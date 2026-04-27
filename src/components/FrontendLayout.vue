<script setup>
import { ref, onMounted } from 'vue'
import { logout } from '@/api/login'
import { useRouter } from 'vue-router'

const iconUrl = new URL('@/assets/images/机器人.png', import.meta.url).href

const isLoggedIn = ref(false)
const isMobileMenuOpen = ref(false)

const router = useRouter()
const handleLogout = () => {
  logout().then(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    router.push('/auth/login')
  })
  isMobileMenuOpen.value = false
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

onMounted(() => {
  isLoggedIn.value = localStorage.getItem('token') !== null
})
</script>

<template>
  <div class="frontend-layout">
    <div class="navbar-container">
      <div class="brand-section">
        <h1 class="brand-name">心理健康AI助手</h1>
      </div>
      <el-button class="mobile-menu-btn" @click="toggleMobileMenu" :icon="isMobileMenuOpen ? 'Close' : 'Menu'" text />
      <div class="nav-section">
        <router-link v-if="isLoggedIn" to="/consultation" class="nav-link">AI咨询</router-link>
        <router-link v-if="isLoggedIn" to="/emotion-diary" class="nav-link">情绪日记</router-link>
        <el-button v-if="isLoggedIn" class="logout-btn" @click="handleLogout">退出登录</el-button>
        <template v-else>
          <router-link to="/auth/login" class="nav-link">登录</router-link>
          <router-link to="/auth/register" class="nav-link">
            <el-button type="primary"> 注册 </el-button>
          </router-link>
        </template>
      </div>
    </div>
    <el-drawer v-model="isMobileMenuOpen" direction="rtl" size="70%" :show-close="false">
      <template #header>
        <div class="mobile-menu-header">
          <h3>菜单</h3>
        </div>
      </template>
      <div class="mobile-nav-section">
        <router-link v-if="isLoggedIn" to="/consultation" class="mobile-nav-link" @click="closeMobileMenu">AI咨询</router-link>
        <router-link v-if="isLoggedIn" to="/emotion-diary" class="mobile-nav-link" @click="closeMobileMenu">情绪日记</router-link>
        <el-button v-if="isLoggedIn" class="mobile-logout-btn" @click="handleLogout">退出登录</el-button>
        <template v-else>
          <router-link to="/auth/login" class="mobile-nav-link" @click="closeMobileMenu">登录</router-link>
          <router-link to="/auth/register" class="mobile-nav-link" @click="closeMobileMenu">注册</router-link>
        </template>
      </div>
    </el-drawer>
    <div class="main-content">
      <router-view></router-view>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.frontend-layout {
  background-color: #fff;

  .navbar-container {
    max-width: 1200px;
    height: 100%;
    margin: 0 auto;
    padding: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .brand-section {
      display: flex;
      align-items: center;

      .brand-name {
        margin-left: 10px;
        font-size: 24px;
        font-weight: 600;
        color: #333;
      }
    }

    .mobile-menu-btn {
      display: none;
      font-size: 24px;
    }

    .nav-section {
      display: flex;
      align-items: center;
      gap: 40px;

      .nav-link {
        color: #4b5563;
        font-size: 16px;
        font-weight: 500;

        &:hover {
          color: #4A90E2;
        }
      }
    }
  }

  .mobile-menu-header {
    h3 {
      font-size: 18px;
      font-weight: 600;
      color: #333;
    }
  }

  .mobile-nav-section {
    display: flex;
    flex-direction: column;
    padding: 20px 0;

    .mobile-nav-link {
      padding: 16px 0;
      font-size: 16px;
      color: #4b5563;
      text-decoration: none;
      border-bottom: 1px solid #e5e7eb;

      &:hover {
        color: #4A90E2;
      }
    }

    .mobile-logout-btn {
      margin-top: 20px;
      width: 100%;
    }
  }
}

@media (max-width: 768px) {
  .frontend-layout {
    .navbar-container {
      .brand-section {
        .brand-name {
          font-size: 18px;
        }
      }

      .mobile-menu-btn {
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .nav-section {
        display: none;
      }
    }
  }
}
</style>