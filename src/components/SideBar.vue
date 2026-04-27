<template>
  <el-aside :width="isCollapse ? '64px' : '200px'">
    
    <el-menu default-active="2" class="menu-style" :collapse="isCollapse" :collapse-transition="false">
      <div class="brand">
      <el-image :src="iconUrl" alt="logo" style="width: 40px; height: 40px; margin-right: 8px;"></el-image>
      <div class="info-brand" v-show="!isCollapse">
        <h1 class="brand-title">心理健康AI助手</h1>
        <p class="brand-subtitle">管理平台</p>
      </div>
    </div>
      <el-menu-item @click="selectMenu(item.path)" v-for="item in router.options.routes[0].children" :key="item.path"
        :index="item.path">
        <el-icon>
          <component :is="item.meta.icon" />
        </el-icon>
        <template #title>{{ item.meta.title }}</template>
      </el-menu-item>
    </el-menu>
  </el-aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminStore } from '@/stores/admin'
const adminStore = useAdminStore()

const iconUrl = new URL('@/assets/images/机器人.png', import.meta.url).href

const router = useRouter()

const selectMenu = (key) => {
  router.push(`/back/${key}`)
}

const isCollapse = computed(() => adminStore.isCollapse)
</script>

<style lang="scss" scoped>
/* 侧边栏容器样式 */
el-aside {
  overflow: hidden !important;
  background-color: #fff;
  height: 100%;
}

/* 菜单样式 */
.menu-style {
  height: 100%;
  overflow: hidden !important;
  border-right: none !important;
}

/* 全局隐藏滚动条 */
:deep(*) {
  scrollbar-width: none !important;
  -ms-overflow-style: none !important;
}

:deep(*)::-webkit-scrollbar {
  display: none !important;
  width: 0 !important;
  height: 0 !important;
}

/* 针对Element Plus菜单组件的滚动条隐藏 */
:deep(.el-menu) {
  overflow: hidden !important;
  height: 100%;
}

:deep(.el-menu__content) {
  overflow: hidden !important;
}

:deep(.el-scrollbar) {
  overflow: hidden !important;
}

:deep(.el-scrollbar__wrap) {
  overflow: hidden !important;
}

/* 确保菜单项内容正常显示 */
:deep(.el-menu-item) {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 品牌区域样式 */
.brand {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  background-color: #fff;
  border-bottom: 1px solid #e5e7eb;
  height: 66px;
  box-sizing: border-box;
  transition: all 0.3s ease;

  .info-brand {
    margin-left: 8px;
    
    .brand-title {
      font-size: 16px;
      font-weight: bold;
      margin-bottom: 5px;
      color: #1f2937;
    }

    .brand-subtitle {
      font-size: 12px;
      color: #6b7280;
    }
  }
}

/* 折叠时调整品牌区域 */
:deep(.el-menu--collapse) .brand {
  height: 66px;
  padding: 10px 0;
  justify-content: center;
}
</style>