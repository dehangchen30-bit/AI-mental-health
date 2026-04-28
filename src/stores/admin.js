import { defineStore } from 'pinia'
import { ref, onMounted, watch } from 'vue'

const useAdminStore = defineStore('admin', () => {
  const isCollapse = ref(false)
  const isMobile = ref(false)

  const toggleCollapse = () => {
    isCollapse.value = !isCollapse.value
  }

  const checkIsMobile = () => {
    isMobile.value = window.innerWidth <= 768
    if (isMobile.value) {
      isCollapse.value = true
    }
  }

  onMounted(() => {
    checkIsMobile()
    window.addEventListener('resize', checkIsMobile)
  })

  watch(isMobile, (newValue) => {
    if (newValue) {
      isCollapse.value = true
    }
  })

  return {
    isCollapse,
    toggleCollapse,
    isMobile
  }
})

export { useAdminStore }