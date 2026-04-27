<script setup>
const iconUrl = new URL("@/assets/images/robot-fill.png", import.meta.url).href;
const bgUrl = new URL("@/assets/images/OIP-C.jfif", import.meta.url).href;
</script>

<template>
  <!-- //給整個頁面加一個背景圖，為assets/images/OIP-C.jfif -->
  <div
    class="auth-layout"
    :style="{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundImage: `url(${bgUrl})`,
      backgroundSize: 'cover',
      minHeight: '100vh',
      width: '100%',
    }"
  >
    <!-- <div class="left-section">
      <div class="content">
        <h2 class="title">心理AI助手</h2>
        <p class="text">每个深夜，每个焦虑的时候，我们都在这里，不必独自承受，让心与心的连接温暖您的每一天</p>
        <div class="robot">
          <el-image style="width: 90px; height: 90px;" :src="iconUrl" alt="心理AI助手" />
        </div>
      </div>
    </div> -->
    <!-- <div class="right-section"> -->
    <router-view />
    <!-- </div> -->
  </div>
</template>
<style lang="scss" scoped>
.auth-layout {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  width: 100%;
}

@media (max-width: 768px) {
  .auth-layout {
    padding: 20px;
    background-size: cover;
    background-position: center;
  }
}
</style>
