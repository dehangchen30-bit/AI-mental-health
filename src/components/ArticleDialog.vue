<script setup>
import { ref, reactive, computed, nextTick, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { uploadFile, createArticle, updateArticle } from '@/api/knowledge'
import { fileBaseUrl } from '@/config/index'
import RichTextEditor from '@/components/RichTextEditor.vue'

// 加载中
const loading = ref(false)
// 表单数据
const formData = reactive({
  title: '',
  content: '',
  coverImage: '',
  categoryId: '',
  summary: '',
  tags: '',
  id: ''
})

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  categories: {
    type: Array,
    default: () => []
  },
  article: {
    type: Object,
    default: null
  }
})

const isEdit = computed(() => !!props.article?.id)

// 常用标签
const commonTags = [
  '情绪管理', '焦虑', '抑郁', '压力', '睡眠',
  '冥想', '正念', '放松', '心理健康', '自我成长',
  '人际关系', '工作压力', '学习方法', '生活技巧'
]
// 表单验证规则
const rules = ref({
  title: [
    { required: true, message: '请输入文章标题', trigger: 'blur' }
  ],
  content: [
    { required: true, message: '请输入文章内容', trigger: 'change' }
  ],
  coverImage: [
    { required: true, message: '请上传文章封面', trigger: 'change' }
  ],
  categoryId: [
    { required: true, message: '请选择文章分类', trigger: 'blur' }
  ]
})

// 上传
const imgUrl = ref('')
const beforeUpload = (file) => {
  const isImg = file.type.startsWith('image/')
  const isLt5M = file.size / 1024 / 1024 < 5
  if (!isImg) {
    ElMessage.error('请上传图片文件')
    return false
  }
  if (!isLt5M) {
    ElMessage.error('图片大小不能超过5MB')
    return false
  }
  return isImg
}
// 定义文章唯一标识
const businessId = ref('')
const handleUploadRequest = async ({ file }) => {
  businessId.value = crypto.randomUUID()
  console.log(businessId.value);
  const fileRes = await uploadFile(file, { businessId: businessId.value })
  console.log(fileRes);
  imgUrl.value = fileBaseUrl + fileRes.filePath
  formData.coverImage = fileRes.filePath
}
// 移除封面
const handleRemove = () => {
  imgUrl.value = ''
  formData.coverImage = ''
}

const emit = defineEmits(['update:modelValue', 'success'])
const dialogVisible = computed({
  get() {
    return props.modelValue
  },
  set(val) {
    emit('update:modelValue', val)
  }
})

// 富文本
const handleContentChange = (data) => {
  formData.content = data.html
}
const editorInstance = ref(null)
const handleEditorCreate = (editor) => {
  editorInstance.value = editor
  if (formData.content && editor) {
    nextTick(() => {
      editor.setHtml(formData.content)
    })
  }
}

// 预览效果
const formRef = ref()
const btnPreview = ref(false)
// 提交表单
const handleSubmit = () => {
  formRef.value.validate((valid, fields) => {
    if (valid) {
      loading.value = true
    }
    console.log(formData);
    const submitData = {
      ...formData,
      tags: (formData.tagArray || null).join(',')
    }
    delete submitData.tagArray
    if (!isEdit.value) {
      // 新增文章
      businessId.id = businessId.value
      createArticle(submitData).then(res => {
        loading.value = false
        emit('success')
      })
    } else {
      // 更新文章
      updateArticle(businessId.value, submitData).then(res => {
        loading.value = false
        emit('success')
      })
    }
  })
}
// 监听编辑文章数据
watch(() => props.article, (newVal) => {
  if (newVal) {
    nextTick(() => {
      Object.assign(formData, newVal)
      businessId.value = newVal.id
      imgUrl.value = fileBaseUrl + newVal.coverImage
    })
  }
})
// 关闭对话框
const handleClose = () => {
  // 重置表单
  formRef.value.resetFields()
  // 重置id
  businessId.value = ''
  // 重置封面图片
  handleRemove()
  // 重置标签
  formData.tagArray = []
  emit('update:modelValue', false)
}
</script>
<template>
  <el-dialog :title="isEdit ? '编辑文章' : '新增文章'" v-model="dialogVisible" width="50%" @close="handleClose">
    <el-form ref="formRef" :model="formData" :rules="rules" label-position="top">
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="formData.title" size="large" placeholder="请输入文章标题" maxlength="200" show-word-limit
          clearable />
      </el-form-item>
      <el-form-item label="所属分类" prop="categoryId">
        <el-select v-model="formData.categoryId" size="large" placeholder="请选择分类">
          <el-option v-for="item in props.categories" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="文章摘要" prop="summary">
        <el-input type="textarea" v-model="formData.summary" size="large" placeholder="请输入文章摘要（可选）" maxlength="1000"
          show-word-limit :rows="4" />
      </el-form-item>
      <el-form-item label="文章标签" prop="tags">
        <el-select v-model="formData.tagArray" size="large" placeholder="请输入文章标签（逗号隔开）" multiple filterable allow-create
          style="width: 100%">
          <el-option v-for="tag in commonTags" :key="tag" :label="tag" :value="tag" />
        </el-select>
      </el-form-item>
      <el-form-item label="封面图片">
        <div class="cover-upload">
          <el-upload class="avatar-uploader" action="#" :before-upload="beforeUpload"
            :http-request="handleUploadRequest" accept="image/*" :show-file-list="false">
            <div v-if="!imgUrl" class="cover-placeholder">
              <p>点击上传封面</p>
            </div>
            <img v-else :src="imgUrl" alt="封面图片" class="cover-image" />
          </el-upload>
          <div v-if="imgUrl" class="cover-remove">
            <el-button type="danger" size="small" @click="handleRemove">移除封面</el-button>
          </div>
        </div>
      </el-form-item>
      <el-form-item label="文章内容" prop="content">
        <RichTextEditor v-model="formData.content" :placeholder="请输入文章内容" :maxlength="5000"
          @change="handleContentChange" @create="handleEditorCreate" min-height="200px" />
      </el-form-item>
    </el-form>
    <div v-if="btnPreview">
      <h3>内容预览：</h3>
      <div v-html="formData.content"></div>
    </div>
    <template #footer>
      <el-button @click="btnPreview = !btnPreview">{{ btnPreview ? '关闭预览' : '预览效果' }}</el-button>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" @click="handleSubmit" :loading="loading">{{ isEdit ? '更新文章' : '创建文章' }}</el-button>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.cover-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 200px;
  height: 120px;
  color: #8b949e;
  background: #f6f8fa;
}

.cover-image {
  width: 200px;
  height: 120px;
  display: block;
}
</style>