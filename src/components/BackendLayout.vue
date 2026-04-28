<script setup>
import NavBar from './NavBar.vue'
import SideBar from './SideBar.vue'
</script>
<template>
  <div class="backend-layout">
    <el-container class="main-container">
      <SideBar></SideBar>
      <el-container>
        <el-header>
          <NavBar></NavBar>
        </el-header>
        <el-main class="main-container">
          <router-view class="content-container"></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>
<style lang="scss" scoped>
.backend-layout {
  height: 100vh;
  .el-header {
    height: 66px!important;
  }
  .main-container {
    height: 100%;
    .content-container {
      padding: 20px;
      background-color: #fff;
      min-height: calc(100% - 74px);
      
      @media (max-width: 768px) {
        padding: 10px;
      }
    }
  }
}
</style>