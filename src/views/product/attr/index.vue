<template>
  <Category :scene="scene" />
  <el-card>
    <div v-show="scene == 1">
      <el-button
        type="primary"
        icon="Plus"
        class="btn-add"
        @click="addAttr"
        :disabled="categoryStore.c3Id ? false : true"
      >
        添加属性
      </el-button>
      <el-table style="width: 100%" border :data="attrArr">
        <el-table-column label="序号" width="100" type="index"></el-table-column>
        <el-table-column label="属性名称" prop="attrName"></el-table-column>
        <el-table-column label="属性值">
          <template #="{ row, $index }">
            <el-tag style="margin: 3px" v-for="(item, index) in row.attrValueList" :key="item.id">
              {{ item.valueName }}</el-tag
            >
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #="{ row, $index }">
            <el-button type="primary" size="small" icon="Edit" @click="editAttr(row)"></el-button>
            <el-popconfirm
              :title="`您确定要删除【${row.attrName}】吗？`"
              @confirm="deleteAttrValue(row.id)"
            >
              <template #reference>
                <el-button type="danger" size="small" icon="Delete"></el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div v-show="scene == 0">
      <el-form :inline="true" class="inline-form">
        <el-form-item label="属性名称">
          <el-input v-model="attrParams.attrName"></el-input>
        </el-form-item>
      </el-form>

      <div class="inline-form">
        <el-button
          :disabled="attrParams.attrName ? false : true"
          type="primary"
          icon="Plus"
          @click="addAttrValue"
          >添加属性值</el-button
        >
        <el-button type="primary" @click="cancel">取消</el-button>
      </div>

      <el-table border stripe style="margin: 10px 0" :data="attrParams.attrValueList">
        <el-table-column label="序号" width="100" type="index" align="center"></el-table-column>
        <el-table-column label="属性值名称" align="center">
          <template #="{ row, $index }">
            <el-input
              v-if="row.flag"
              v-model="row.valueName"
              placeholder="请输入属性值名称"
              size="small"
              @blur="toLook(row, $index)"
              :ref="(vc: any) => (inputArr[$index] = vc)"
            ></el-input>
            <div v-else @click="toEdit(row, $index)">{{ row.valueName }}</div>
          </template>
        </el-table-column>
        <el-table-column label="属性值操作" align="center">
          <template #="{ row, $index }">
            <el-button type="danger" icon="Delete" circle @click="deleteAttr($index)" />
          </template>
        </el-table-column>
      </el-table>
      <div class="inline-form">
        <el-button type="primary" @click="save">保存</el-button>
        <el-button type="primary" @click="cancel">取消</el-button>
      </div>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import type { Attr, AttrResponseData, AttrValue } from '@/api/product/attr/type'
import { reqAddOrUpdateAttr, reqDeleteAttr, reqGetAttr } from '@/api/product/attr'
import useCategoryStore from '@/store/modules/category'
import { watch, ref, reactive, nextTick, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { TurnOff } from '@element-plus/icons-vue'
import { reorderArray } from 'element-plus/es/components/roving-focus-group/index.mjs'
import { get } from 'node_modules/axios/index.d.cts'

let categoryStore = useCategoryStore()
let scene = ref<number>(1) // 1属性列表 0添加属性

// 获取属性所有的属性值列表
let attrArr = ref<Attr[]>([])
// 获取单个属性对象的属性值
let attrParams = reactive<Attr>({
  attrName: '',
  attrValueList: [],
  categoryId: '', // 属性值归属的三级分类的id
  categoryLevel: 3, // 代表id表示的是三级分类的
})

// 存放输入框对象
let inputArr = ref<any>([])

// 获取已有属性
const getAttr = async () => {
  const { c1Id, c2Id, c3Id } = categoryStore
  let result: AttrResponseData = await reqGetAttr(c1Id, c2Id, c3Id)
  if (result.code === 200) {
    attrArr.value = result.data
  }
}

watch(
  () => categoryStore.c3Id,
  () => {
    attrArr.value = []
    if (!categoryStore.c3Id) return
    getAttr()
  },
)

// 添加属性
const addAttr = () => {
  Object.assign(attrParams, {
    attrName: '',
    attrValueList: [],
    categoryId: categoryStore.c3Id,
    categoryLevel: 3,
  })
  scene.value = 0
}

// 添加属性值
const addAttrValue = () => {
  attrParams.attrValueList.push({
    valueName: '',
    flag: true,
  })
  nextTick(() => {
    inputArr.value[attrParams.attrValueList.length - 1].focus()
  })
}

const deleteAttr = ($index: number) => {
  attrParams.attrValueList.splice($index, 1)
  ElMessage({
    type: 'success',
    message: '删除成功',
  })
}

const editAttr = (row: Attr) => {
  scene.value = 0
  Object.assign(attrParams, row)
}

const deleteAttrValue = async (attrId: number) => {
  let result = await reqDeleteAttr(attrId)
  if (result.code == 200) {
    ElMessage({
      type: 'success',
      message: '删除成功',
    })
    getAttr()
  } else {
    ElMessage({
      type: 'error',
      message: '删除失败',
    })
  }
}
// 取消
const cancel = () => {
  scene.value = 1
  getAttr()
}

const save = async () => {
  let result: any = await reqAddOrUpdateAttr(attrParams as Attr)
  if (result.code == 200) {
    scene.value = 1
    ElMessage({
      type: 'success',
      message: attrParams.id ? '修改成功' : '添加成功',
    })
    getAttr()
  } else {
    ElMessage({
      type: 'error',
      message: '操作失败',
    })
  }
}

const toLook = (row: AttrValue, $index: number) => {
  // 情况1：属性值为空
  if (row.valueName.trim() == '') {
    attrParams.attrValueList.splice($index, 1)
    ElMessage({
      type: 'error',
      message: '属性值不能为空',
    })
    return
  }

  // 情况2： 属性值有重复
  const isRepeat = attrParams.attrValueList.some((item) => {
    return item != row && item.valueName == row.valueName
  })
  if (isRepeat) {
    attrParams.attrValueList.splice($index, 1)
    ElMessage({
      type: 'error',
      message: '属性值不能重复',
    })
  }
  row.flag = false
}

const toEdit = (row: AttrValue, $index: number) => {
  row.flag = true
  nextTick(() => {
    inputArr.value[$index].focus()
  })
}

onMounted(() => {
  getAttr()
})
</script>

<style scoped lang="scss">
.btn-add {
  margin-bottom: 10px;
  display: block;
}

.inline-form {
  display: flex;
  justify-content: flex-start;
}
</style>
