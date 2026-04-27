<script setup>
import { ref, reactive, computed } from 'vue'

const props = defineProps({
  formItem: {
    type: Array,
    default: () => [],
  },
})

const isComp = (comp) => {
  return {
    input: 'elInput',
    select: 'elSelect',
  }[comp]
}

const ruleFormRef = ref()

const formData = reactive({})
const emit = defineEmits(['search'])

const formItemAttrs = computed(() => {
  const {formItem} = props
  formItem.forEach(item => {
    item.col = { xs: 24, sm: 12, md: 8, lg: 6, xl: 4 }
  })
  return formItem
})
// 查询按钮
const handleSearch = () => {
  emit('search', formData)
  // 重置表单
  ruleFormRef.value.resetFields()
}
// 重置按钮
const handleReset = (formEl) => {
  if (formEl) {
    formEl.resetFields()
    // 清空表单数据
    Object.keys(formData).forEach(key => {
      formData[key] = ''
    })
    emit('search', formData)
  }
}
</script>
<template>
  <el-form ref="ruleFormRef" :model="formData">
    <el-row :gutter="24">
      <template v-for="item in formItemAttrs" :key="item.prop">
        <el-col v-bind="item.col">
          <el-form-item :label="item.label" :prop="item.prop">

            <component v-model="formData[item.prop]" :is="isComp(item.comp)" :placeholder="item.placeholder">
              <template v-if="item.comp === 'select'">
                <el-option label="全部" value=""></el-option>
                <el-option v-for="opt in item.options" :key="opt.value" :label="opt.label"
                  :value="opt.value"></el-option>
              </template>
            </component>

          </el-form-item>
        </el-col>

      </template>
    </el-row>
    <el-row>
      <el-button type="primary" @click="handleSearch">查询</el-button>
      <el-button @click="handleReset(ruleFormRef)">重置</el-button>
    </el-row>
  </el-form>
</template>