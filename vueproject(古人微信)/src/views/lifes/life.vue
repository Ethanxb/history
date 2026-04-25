<template>
  <div class="life-container">
    <!-- 顶部操作栏 -->
    <div class="header">
      <h2 class="title">生平事件管理</h2>
      <div class="btn-group">
        <el-button type="primary" @click="openAddDialog">
          <el-icon><Plus /></el-icon> 新增生平事件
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
    <!-- 生平事件表格 -->
    <el-table
        :data="lifeList"
        border
        stripe
        style="width: 100%"
        class="life-table"
        header-cell-class-name="table-header"
        v-loading="loading"
        element-loading-text="加载中..."
    >
      <el-table-column label="ID" prop="id" width="80" align="center" />
      <el-table-column label="诗人" width="150" align="center">
        <template #default="scope">
          {{ getPoetName(scope.row.poetId) }}
        </template>
      </el-table-column>
      <el-table-column label="事件年份" prop="eventYear" width="120" align="center" />
      <el-table-column label="事件描述" prop="description" min-width="300" align="center">
        <template #default="scope">
          <div class="content-ellipsis">{{ scope.row.description }}</div>
        </template>
      </el-table-column>
      <el-table-column label="排序序号" prop="sortOrder" width="100" align="center" />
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
    <!-- 新增/编辑弹窗：添加@close事件，解决关闭后数据残留问题 -->
    <el-dialog
        :title="isEdit ? '编辑生平事件' : '新增生平事件'"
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
        <el-form-item label="事件年份" prop="eventYear">
          <el-input
              v-model.number="form.eventYear"
              placeholder="请输入事件年份（如：727）"
              type="number"
          ></el-input>
        </el-form-item>
        <el-form-item label="事件描述" prop="description">
          <el-input
              type="textarea"
              v-model="form.description"
              placeholder="请输入事件描述"
              rows="5"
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
import {
  getLifePage,
  addLife,
  updateLife,
  deleteLife,
  getAllPoets
} from '@/api/life';

// 响应式数据
const lifeList = ref([]);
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
  poetId: '',
  eventYear: null,
  description: ''
});

// 表单验证规则
const rules = {
  poetId: [
    { required: true, message: '请选择所属诗人', trigger: 'change' }
  ],
  eventYear: [
    { required: true, message: '请输入事件年份', trigger: 'blur' },
    { type: 'number', message: '请输入有效的数字年份', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '请输入事件描述', trigger: 'blur' }
  ]
};

// 初始化加载
onMounted(() => {
  fetchPoets().then(() => {
    fetchLifeList();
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

// 获取生平事件列表（分页+筛选）
const fetchLifeList = async () => {
  loading.value = true;
  try {
    const res = await getLifePage({
      pageNum: pageNum.value,
      pageSize: pageSize.value,
      poetId: selectedPoetId.value || null
    });
    if (res.code === 0) {
      lifeList.value = res.data?.list || [];
      total.value = res.data?.total || 0;
    } else {
      lifeList.value = [];
      ElMessage.error('获取生平事件失败：' + res.message);
    }
  } catch (error) {
    console.error('生平事件加载失败:', error);
    lifeList.value = [];
    ElMessage.error('网络错误，无法加载生平事件');
  } finally {
    loading.value = false;
  }
};

// 诗人筛选事件
const handlePoetFilter = () => {
  pageNum.value = 1;
  fetchLifeList();
};

// 分页大小改变
const handleSizeChange = (size) => {
  pageSize.value = size;
  pageNum.value = 1;
  fetchLifeList();
};

// 页码改变
const handleCurrentChange = (num) => {
  pageNum.value = num;
  fetchLifeList();
};

// 打开新增弹窗
const openAddDialog = () => {
  isEdit.value = false;
  form.id = '';
  form.poetId = '';
  form.eventYear = null;
  form.description = '';
  dialogVisible.value = true;
  nextTick(() => {
    formRef.value?.resetFields(); // 新增时重置表单（正常逻辑）
  });
};

// 【核心修复1】打开编辑弹窗：移除resetFields，避免清空已赋值数据
const openEditDialog = (row) => {
  isEdit.value = true;
  // 完整赋值选中行数据（确保编辑时显示正确内容）
  form.id = row.id;
  form.poetId = row.poetId;
  form.eventYear = row.eventYear;
  form.description = row.description;
  dialogVisible.value = true;
  // ❌ 删除编辑时的resetFields()调用，防止数据被清空
};

// 【核心修复2】弹窗关闭时统一重置表单，解决数据残留问题
const handleDialogClose = () => {
  nextTick(() => {
    formRef.value?.resetFields();
    // 额外重置ID和数字字段，避免下次打开弹窗残留旧数据
    form.id = '';
    form.eventYear = null;
  });
};

// 提交表单（新增/编辑）
const handleSubmit = async () => {
  try {
    await formRef.value.validate();
  } catch (error) {
    return; // 校验失败终止提交
  }

  submitting.value = true;
  try {
    const formData = new FormData();
    formData.append('poet_id', form.poetId.toString());
    formData.append('event_year', form.eventYear?.toString() || '');
    formData.append('description', form.description);

    if (isEdit.value) {
      formData.append('id', form.id.toString());
      await updateLife(formData);
      ElMessage.success('生平事件编辑成功！');
    } else {
      await addLife(formData);
      ElMessage.success('生平事件新增成功！');
    }
    dialogVisible.value = false;
    fetchLifeList(); // 提交后刷新列表，确保页面数据同步
  } catch (error) {
    console.error('操作失败:', error);
    ElMessage.error('操作失败，请检查数据或网络');
  } finally {
    submitting.value = false;
  }
};

// 删除生平事件
const handleDelete = (row) => {
  ElMessageBox.confirm(
      '确定删除该生平事件吗？删除后无法恢复！',
      '警告',
      { type: 'warning' }
  ).then(async () => {
    try {
      await deleteLife(row.id);
      ElMessage.success('生平事件删除成功！');
      fetchLifeList();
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
  return poet?.name || '未知诗人';
};
</script>

<style scoped>
.life-container {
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

.life-table {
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

/* 事件描述换行样式 */
.content-ellipsis {
  white-space: pre-line;
  line-height: 1.6;
  max-width: 380px;
  word-wrap: break-word;
}

/* 圆形按钮样式优化 */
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