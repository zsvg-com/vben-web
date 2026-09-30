<script lang="ts" setup>
import { useRoute } from 'vue-router';

import { Page } from '@vben/common-ui';
import { useTabs } from '@vben/hooks';

import { requestClient } from '#/api/request';
import { tabSave } from '#/utils/page/edit';

const formRef = ref();

const state = reactive({
  url: '/sys/user',
  form: {} as any,
});
const rdata = reactive({} as any);
const { form } = toRefs(state);

const route = useRoute();
onMounted(async () => {
  const id = route.query?.id;
  if (id) {
    state.form = await requestClient.get(`${state.url}/info/${id}`);
  } else {
    state.form = { avtag: true };
    const orgid = route.query?.orgid;
    if (orgid) {
      state.form.orgid = orgid;
    }
  }
  rdata.orgs = await requestClient.get(`/sys/org/tree`);
  formRef?.value?.clearValidate();
});

const { closeCurrentTab } = useTabs();
const save = async () => {
  const back = await tabSave({
    formRef: formRef.value,
    state,
  });
  if (back) {
    await closeCurrentTab();
  }
};
</script>

<template>
  <Page auto-content-height>
    <el-card class="box-card" style="height: 100%" body-style="height: 100%">
      <template #header>
        <div class="flex justify-between">
          <el-space>用户信息--{{ form.id ? '修改' : '新增' }}</el-space>
          <el-space>
            <el-button type="primary" @click="save">保 存</el-button>
            <el-button @click="closeCurrentTab()">关 闭</el-button>
          </el-space>
        </div>
      </template>
      <div style="height: calc(100% - 50px); overflow: auto; padding-top: 5px; padding-left: 0; padding-right: 0">
        <el-form :inline="true" ref="formRef" :model="form" label-width="140px" class="zform">
          <el-form-item label="所属组织" prop="orgid" :rules="[{ required: true, message: '所属组织不能为空' }]">
            <el-tree-select v-model="form.orgid" :data="rdata.orgs" :props="{ value: 'id', label: 'name' } as any" value-key="orgid" placeholder="选择所属组织" check-strictly />
          </el-form-item>
          <el-form-item label="用户昵称" prop="name" :rules="[{ required: true, message: '用户昵称不能为空' }]">
            <el-input v-model="form.name" />
          </el-form-item>
          <el-form-item label="账号名称" prop="username" :rules="[{ required: true, message: '账号名称不能为空' }]">
            <el-input v-model="form.username" />
          </el-form-item>
          <el-form-item label="用户密码" prop="password" :rules="[{ required: true, message: '用户密码不能为空' }]" v-if="!form.id">
            <el-input v-model="form.password" type="password" maxlength="32" show-password />
          </el-form-item>
          <el-form-item label="手机号码" prop="monum" :rules="[{ pattern: /^1[3|4|5|6|7|8|9][0-9]\d{8}$/, message: '请输入正确的手机号码', trigger: 'blur' }]">
            <el-input v-model="form.monum" />
          </el-form-item>
          <el-form-item label="邮箱" prop="email" :rules="[{ type: 'email', message: '请输入正确的邮箱地址', trigger: ['blur', 'change'] }]">
            <el-input v-model="form.email" />
          </el-form-item>
          <el-form-item label="排序号" prop="ornum" :rules="[{ required: true, message: '排序号不能为空' }]" style="width: 50%">
            <el-input-number v-model="form.ornum" controls-position="right" :min="0" />
          </el-form-item>
          <el-form-item label="是否可用" prop="avtag" style="width: 50%">
            <el-switch v-model="form.avtag" />
          </el-form-item>
          <el-form-item label="备注" prop="notes">
            <el-input v-model="form.notes" :rows="2" type="textarea" />
          </el-form-item>
        </el-form>
      </div>
    </el-card>
  </Page>
</template>
