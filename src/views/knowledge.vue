<script setup>
import PageHead from "@/components/PageHead.vue";
import TableSearch from "@/components/TableSearch.vue";
import {
  categoryTree,
  articlePage,
  articleDetail,
  changeArticleStatus,
  deleteArticle,
} from "@/api/knowledge";
import { onMounted, ref, reactive } from "vue";
import { Timer } from "@element-plus/icons-vue";
import ArticleDialog from "@/components/ArticleDialog.vue";
import { ElMessageBox, ElMessage } from "element-plus";

// 加载状态
const loading = ref(false);

const formItem = [
  {
    comp: "input",
    prop: "title",
    label: "文章标题",
    placeholder: "请输入文章标题",
  },
  {
    comp: "select",
    prop: "category",
    label: "文章分类",
    placeholder: "请选择文章分类",
  },
  {
    comp: "select",
    prop: "status",
    label: "状态",
    placeholder: "请选择文章状态",
    options: [
      { label: "草稿", value: 0 },
      { label: "已发布", value: 1 },
      { label: "已下线", value: 2 },
    ],
  },
];

// 列表数据
const tableData = ref([]);

// 分页参数
const pagination = reactive({
  currentPage: 1,
  size: 10,
  total: 0,
});
const handleSearch = async (formData) => {
  // console.log(formData)
  const params = {
    ...formData,
    ...pagination,
  };
  loading.value = true;
  const { records, total } = await articlePage(params);
  tableData.value = records;
  pagination.total = total;
  loading.value = false;
};

// 分类映射
const categoryMap = reactive({});
// 分类列表
const categories = ref([]);

onMounted(async () => {
  const data = await categoryTree();
  categories.value = data.map((item) => {
    categoryMap[item.id] = item.categoryName;
    return {
      label: item.categoryName,
      value: item.id,
    };
  });
  formItem[1].options = categories.value;
  // 获取列表
  handleSearch();
});

// 分页切换
const handleChange = (page) => {
  pagination.currentPage = page;
  handleSearch();
};

// 新增和编辑
const currentArticle = ref(null);
const handleEdit = async (row) => {
  if (!row.id) {
    currentArticle.value = null;
    dialogVisible.value = true;
  } else {
    const res = await articleDetail(row.id);
    currentArticle.value = res;
    dialogVisible.value = true;
  }
};
// 发布文章
const handlePublish = async (row) => {
  ElMessageBox.confirm(`确认发布文章 "${row.title}" 吗？`, "温馨提示", {
    type: "warning",
    confirmButtonText: "发布",
    cancelButtonText: "取消",
  }).then(async () => {
    await changeArticleStatus(row.id, { status: 1 });
    ElMessage.success("发布成功");
    handleSearch();
  });
};
// 下线文章
const handleUnPublish = async (row) => {
  ElMessageBox.confirm(`确认下线文章 "${row.title}" 吗？`, "温馨提示", {
    type: "warning",
    confirmButtonText: "下线",
    cancelButtonText: "取消",
  }).then(async () => {
    await changeArticleStatus(row.id, { status: 2 });
    ElMessage.success("下线成功");
    handleSearch();
  });
};
// 删除文章
const handleDelete = async (row) => {
  ElMessageBox.confirm(`确认删除 "${row.title}" 吗？`, "温馨提示", {
    type: "danger",
    confirmButtonText: "删除",
    cancelButtonText: "取消",
  }).then(async () => {
    await deleteArticle(row.id);
    ElMessage.success("删除成功");
    handleSearch();
  });
};
const dialogVisible = ref(false);
// 新增和编辑成功后刷新列表
const handleSuccess = () => {
  dialogVisible.value = false;
  handleSearch();
};
</script>

<template>
  <div class="knowledge-container">
    <PageHead>
      <template #buttons>
        <el-button @click="handleEdit({})" type="primary">新增</el-button>
      </template>
    </PageHead>
    <TableSearch :formItem="formItem" @search="handleSearch"></TableSearch>
    <el-table
      :data="tableData"
      style="width: 100%"
      v-loading="loading"
      element-loading-text="加载中..."
    >
      <el-table-column label="文章标题">
        <template #default="scope">
          <div style="display: flex; align-items: center">
            <el-icon>
              <Timer />
            </el-icon>
            <span>{{ scope.row.title }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="分类" width="100">
        <template #default="scope">
          <div style="display: flex; align-items: center">
            <el-icon>
              <Timer />
            </el-icon>
            <span>{{ categoryMap[scope.row.categoryId] }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="authorName" label="作者" width="100" />
      <el-table-column prop="readCount" label="阅读量" width="80" />
      <el-table-column prop="updatedAt" label="发布时间" width="100" />
      <el-table-column label="操作" width="200">
        <template #default="scope">
          <el-button @click="handleEdit(scope.row)" text type="primary"
            >编辑</el-button
          >
          <el-button
            @click="handleUnPublish(scope.row)"
            text
            v-if="scope.row.status === 1"
            type="warning"
            >下线</el-button
          >
          <el-button
            @click="handlePublish(scope.row)"
            text
            v-else
            type="success"
            >发布</el-button
          >
          <el-button @click="handleDelete(scope.row)" text type="danger"
            >删除</el-button
          >
        </template>
      </el-table-column>

      // 空数据提示
      <template #empty v-if="tableData.length === 0">
        <el-empty description="空空如也~" />
      </template>
    </el-table>
    <el-pagination
      v-if="tableData.length > 0"
      style="margin-top: 25px"
      layout="prev, pager, next"
      :total="pagination.total"
      :page-size="pagination.size"
      @current-change="handleChange"
    />
    <ArticleDialog
      v-model:modelValue="dialogVisible"
      :categories="categories"
      @success="handleSuccess"
      :article="currentArticle"
    />
  </div>
</template>
<style lang="scss" scoped>
.knowledge-container {
  min-height: 100vh;
  padding: 20px;

  /* 表格样式优化 */
  .el-table {
    margin-top: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    background-color: #fff;
    overflow: hidden;

    th {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      font-weight: 600;
      border: none;
    }

    /* 使用::v-deep穿透scoped样式，确保Element Plus表格行样式生效 */
    :deep(.el-table__body-wrapper) {
      .el-table__row {
        border: 2px solid #e5e7eb;
        border-radius: 15px;
        margin-bottom: 10px;
        transition: all 0.3s ease;
        background: #f9fafb;
      }

      .el-table__row:hover {
        border-color: #667eea;
        background: #f0f7ff;
        transform: translateY(-3px);
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
      }
    }

    /* 移除默认的行样式 */
    .el-table__body {
      background: transparent;
    }

    .el-table__cell {
      border-bottom: none;
      padding: 15px;
    }

    /* 图标颜色 */
    .el-icon {
      color: #667eea;
      margin-right: 8px;
    }
  }

  /* 分页样式优化 */
  .el-pagination {
    margin-top: 25px;
    text-align: right;
    padding: 15px;
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    margin-top: 20px;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
    }
  }

  /* 使用::v-deep确保样式穿透scoped生效 */
  :deep(.el-pagination) {
    /* 移除所有分页按钮的边框 */
    .btn-prev,
    .btn-next,
    .el-pager li {
      border: none !important;
      outline: none !important;
      box-shadow: none !important;
    }

    .el-pager {
      li {
        border-radius: 4px;
        transition: all 0.3s ease;
        padding: 5px 10px;
        margin: 0 2px;
      }

      li:hover {
        background-color: #667eea !important;
        color: white !important;
        transform: translateY(-2px) !important;
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3) !important;
      }

      li.is-active {
        background-color: #667eea !important;
        color: white !important;
        box-shadow: none !important;
      }
    }
  }

  /* 对话框样式优化 */
  .el-dialog {
    border-radius: 12px;
    overflow: hidden;

    .el-dialog__header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .el-dialog__title {
      color: white;
      font-weight: 600;
    }

    .el-dialog__headerbtn .el-dialog__close {
      color: white;
      font-size: 20px;
    }

    .el-form {
      background-color: #fafdff;
      padding: 20px;
      border-radius: 8px;
    }

    .el-form-item {
      margin-bottom: 20px;
    }

    .el-form-item__label {
      color: #667eea;
      font-weight: 500;
    }
  }

  /* 搜索框样式优化 */
  .el-input__wrapper {
    border-radius: 6px;
    transition: all 0.3s ease;
  }

  .el-input__wrapper:hover {
    box-shadow: 0 2px 8px rgba(102, 126, 234, 0.2);
  }

  .el-select .el-input__wrapper {
    border-radius: 6px;
  }

  /* 空状态样式 */
  .el-empty {
    color: #909399;
    font-size: 14px;
  }
}
</style>
