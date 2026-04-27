<script setup>
import { useAdminStore } from '@/stores/admin'
import { logout } from '@/api/login'
import { useRouter, useRoute } from 'vue-router'
import { ElMessageBox } from 'element-plus'

const router = useRouter()
const route = useRoute()

const adminStore = useAdminStore()
const handleCollagse = () => {
  adminStore.toggleCollapse()
}
const handleCommand = (command) => {
  if (command === 'logout') {
    ElMessageBox.confirm('您确定退出登录吗？', '温馨提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      logout().then(() => {
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
        router.push('/auth/login')
      })
    })
  }
}
</script>

<template>
  <div class="navbar">
    <div class="flex-box">
      <el-button @click="handleCollagse">
        <el-icon>
          <Expand />
        </el-icon>
      </el-button>
      <p class="page-title">{{ route.meta.title }}</p>
    </div>
    <div class="flex-box">
      <el-dropdown @command="handleCommand">
        <div class="flex-box">
          <el-avatar src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
          <p class="user-name">admin</p>
          <el-icon>
            <ArrowDown />
          </el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.navbar {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 15px;
  background: white;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);

  .flex-box {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .page-title {
    font-size: 26px;
    margin-left: 20px;
    font-weight: bold;
    color: #1f2937;
  }
}
</style>