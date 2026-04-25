<template>
  <div class="poem-container">
    <!-- 顶部操作栏 -->
    <div class="header">
      <h2 class="title">诗作管理</h2>
      <div class="btn-group">
        <el-button type="primary" @click="openAddDialog">
          <el-icon><Plus /></el-icon> 新增诗作
        </el-button>
        <el-select
            v-model="selectedPoetId"
            placeholder="按诗人筛选"
            clearable
            style="width: 220px; margin-left: 10px"
            @change="handlePoetFilter"
        >
          <el-option
              v-for="poet in poetList"
              :key="poet.id"
              :label="poet.name"
              :value="poet.id"
          />
        </el-select>
      </div>
    </div>

    <!-- 诗作表格 -->
    <el-table
        :data="poemList"
        border
        stripe
        style="width: 100%"
        class="poem-table"
        header-cell-class-name="table-header"
        v-loading="loading"
        element-loading-text="加载中..."
    >
      <el-table-column label="ID" prop="id" width="100" align="center" />
      <el-table-column label="标题" prop="title" width="200" align="center" />
      <el-table-column label="内容" prop="content" width="660" align="center">
        <template #default="scope">
          <div class="content-ellipsis">{{ scope.row.content }}</div>
        </template>
      </el-table-column>
      <el-table-column label="诗人" width="150" align="center">
        <template #default="scope">
          {{ getPoetName(scope.row.poetId) }}
        </template>
      </el-table-column>
      <el-table-column label="创作年份" prop="creationYear" width="120" align="center" />
      <!-- 操作列 -->
      <el-table-column label="操作" width="120" align="center">
        <template #default="scope">
          <el-button
              type="primary"
              circle
              size="small"
              @click="openEditDialog(scope.row)"
          >
            <el-icon><Edit /></el-icon>
          </el-button>
          <el-button
              type="danger"
              circle
              size="small"
              @click="handleDelete(scope.row)"
              style="margin-left: 8px"
          >
            <el-icon><Delete /></el-icon>
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页组件 -->
    <div class="pagination-wrap">
      <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="pageNum"
          :page-sizes="[10, 20, 50]"
          :page-size="pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
      />
    </div>

    <!-- 新增/编辑弹窗：添加@close事件处理表单重置 -->
    <el-dialog
        :title="isEdit ? '编辑诗作' : '新增诗作'"
        v-model="dialogVisible"
        width="600px"
        @close="handleDialogClose"
    >
      <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          label-width="100px"
      >
        <el-form-item label="诗作标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入诗作标题"></el-input>
        </el-form-item>
        <el-form-item label="诗作内容" prop="content">
          <el-input
              type="textarea"
              v-model="form.content"
              placeholder="请输入诗作内容"
              rows="5"
          ></el-input>
        </el-form-item>
        <el-form-item label="所属诗人" prop="poetId">
          <el-select v-model="form.poetId" placeholder="请选择诗人">
            <el-option
                v-for="poet in poetList"
                :key="poet.id"
                :label="poet.name"
                :value="poet.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="创作年份" prop="creationYear">
          <el-input
              v-model.number="form.creationYear"
              placeholder="请输入纯数字年份（如：727）"
              type="number"
          ></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button
            type="primary"
            @click="handleSubmit"
            :loading="submitting"
        >
          {{ isEdit ? '保存' : '确认' }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick } from 'vue';
import { Plus, Edit, Delete } from '@element-plus/icons-vue';
import { ElMessageBox, ElMessage } from 'element-plus';
// 引入接口（确保路径与项目实际接口文件一致）
import {
  getPoemPage,
  addPoem,
  updatePoem,
  deletePoem,
  getAllPoets
} from '@/api/poem';

// 响应式数据
const poemList = ref([]);
const poetList = ref([]);
const total = ref(0);
const pageNum = ref(1);
const pageSize = ref(10);
const selectedPoetId = ref('');
const dialogVisible = ref(false);
const isEdit = ref(false);
const formRef = ref(null);
const loading = ref(false);
const submitting = ref(false);

// 表单数据
const form = reactive({
  id: '',
  title: '',
  content: '',
  poetId: '',
  creationYear: null
});

// 表单验证规则
const rules = {
  title: [
    { required: true, message: '请输入诗作标题', trigger: 'blur' }
  ],
  content: [
    { required: true, message: '请输入诗作内容', trigger: 'blur' }
  ],
  poetId: [
    { required: true, message: '请选择所属诗人', trigger: 'change' }
  ],
  creationYear: [
    { required: true, message: '请输入创作年份', trigger: 'blur' },
    { type: 'number', message: '请输入有效的数字年份', trigger: 'blur' }
  ]
};

// 初始化加载
onMounted(() => {
  fetchPoets().then(() => {
    fetchPoemList();
  });
});

// 获取诗人列表
const fetchPoets = async () => {
  try {
    const res = await getAllPoets();
    if (res.code === 0) {
      poetList.value = res.data || [];
    } else {
      ElMessage.error('获取诗人列表失败：' + res.message);
    }
  } catch (error) {
    console.error('诗人列表加载失败:', error);
    ElMessage.error('诗人数据加载失败，请刷新页面');
  }
};

// 获取诗作列表（分页+筛选）
const fetchPoemList = async () => {
  loading.value = true;
  try {
    const res = await getPoemPage({
      pageNum: pageNum.value,
      pageSize: pageSize.value,
      poetId: selectedPoetId.value || null
    });
    if (res.code === 0) {
      poemList.value = res.data?.list || [];
      total.value = res.data?.total || 0;
    } else {
      poemList.value = [];
      ElMessage.error('获取诗作失败：' + res.message);
    }
  } catch (error) {
    console.error('诗作加载失败:', error);
    poemList.value = [];
    ElMessage.error('网络错误，无法加载诗作');
  } finally {
    loading.value = false;
  }
};

// 诗人筛选事件
const handlePoetFilter = () => {
  pageNum.value = 1;
  fetchPoemList();
};

// 分页大小改变
const handleSizeChange = (size) => {
  pageSize.value = size;
  pageNum.value = 1;
  fetchPoemList();
};

// 页码改变
const handleCurrentChange = (num) => {
  pageNum.value = num;
  fetchPoemList();
};

// 打开新增弹窗
const openAddDialog = () => {
  isEdit.value = false;
  // 重置表单初始值
  form.id = '';
  form.title = '';
  form.content = '';
  form.poetId = '';
  form.creationYear = null;
  dialogVisible.value = true;
  nextTick(() => {
    formRef.value?.resetFields(); // 新增时重置表单（正常逻辑）
  });
};

// 【核心修复1】打开编辑弹窗：移除resetFields，直接赋值行数据
const openEditDialog = (row) => {
  isEdit.value = true;
  // 直接将选中行的完整数据赋值给表单（确保无数据丢失）
  form.id = row.id;
  form.title = row.title;
  form.content = row.content;
  form.poetId = row.poetId;
  form.creationYear = row.creationYear;
  dialogVisible.value = true;
  // ❌ 删除编辑时的resetFields()，避免清空已赋值的行数据
};

// 【核心修复2】弹窗关闭时统一重置表单，避免残留数据
const handleDialogClose = () => {
  nextTick(() => {
    formRef.value?.resetFields();
    // 额外重置ID和数字字段（防止下次打开弹窗残留）
    form.id = '';
    form.creationYear = null;
  });
};

// 提交表单（新增/编辑）
const handleSubmit = async () => {
  try {
    // 表单校验
    await formRef.value.validate();
  } catch (error) {
    return; // 校验失败则终止
  }

  submitting.value = true;
  try {
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('content', form.content);
    formData.append('poet_id', form.poetId.toString());
    formData.append('creation_year', form.creationYear?.toString() || '');

    if (isEdit.value) {
      formData.append('id', form.id.toString());
      await updatePoem(formData); // 调用编辑接口
      ElMessage.success('诗作编辑成功！');
    } else {
      await addPoem(formData); // 调用新增接口
      ElMessage.success('诗作新增成功！');
    }

    // 关闭弹窗并刷新列表（确保页面数据同步）
    dialogVisible.value = false;
    fetchPoemList();
  } catch (error) {
    console.error('操作失败:', error);
    ElMessage.error('操作失败，请检查数据或网络');
  } finally {
    submitting.value = false;
  }
};

// 删除诗作
const handleDelete = (row) => {
  ElMessageBox.confirm(
      '确定删除该诗作吗？删除后无法恢复！',
      '警告',
      { type: 'warning' }
  ).then(async () => {
    try {
      await deletePoem(row.id);
      ElMessage.success('诗作删除成功！');
      fetchPoemList(); // 刷新列表
    } catch (error) {
      console.error('删除失败:', error);
      ElMessage.error('删除失败，请重试');
    }
  }).catch(() => {
    ElMessage.info('已取消删除');
  });
};

// 获取诗人名称（容错处理）
const getPoetName = (poetId) => {
  if (!poetId) return '未知诗人';
  const poet = poetList.value.find(item => item.id === poetId);
  return poet ? poet.name : '未知诗人';
};
</script>

<style scoped>
.poem-container {
  width: 95%;
  margin: 20px auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);
  padding: 20px;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0 20px;
  border-bottom: 1px solid #eee;
}
.title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}
.btn-group {
  display: flex;
  gap: 10px;
}
.poem-table {
  margin: 20px 0;
}
.table-header {
  background-color: #f8f9fa !important;
  font-weight: 600;
  color: #666;
}
.pagination-wrap {
  padding: 10px 0;
  border-top: 1px solid #eee;
  margin-left: auto;
  width: fit-content;
}
/* 内容换行样式 */
.content-ellipsis {
  white-space: pre-line;
  line-height: 1.6;
  max-width: 580px;
  word-wrap: break-word;
}
/* 圆形按钮样式 */
.el-button--circle {
  width: 32px !important;
  height: 32px !important;
  padding: 0 !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
}
.el-button--circle .el-icon {
  font-size: 16px !important;
}
</style>