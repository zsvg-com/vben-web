<script lang="ts" setup>
import { useUserStore } from '@vben/stores';

import { requestClient } from '#/api/request';
import ActorModal from '#/components/sys/ActorModal.vue';
import { drawerSave, reset } from '#/utils/page/edit';

const emits = defineEmits(['close']);
const state = reactive({
  url: '/demo/perm1',
  show: false,
  form: {} as any,
});
const formRef = ref();
const { form } = toRefs(state);
const userStore = useUserStore();

const open = async (data: any) => {
  state.form =
    data && data.id
      ? await requestClient.get(`${state.url}/info/${data.id}`)
      : { avtag: true, blman: { id: userStore.userInfo?.userId, name: userStore.userInfo?.realName }, blorg: { id: userStore.userInfo?.orgid, name: userStore.userInfo?.orgna } };
  await reset({ formRef: formRef.value, state });
};
defineExpose({ open });

const save = async () => {
  await drawerSave({ formRef: formRef.value, state });
  emits('close');
};

// region a 可查看者与可编辑者逻辑
const actorModal = ref();

const openBlmanModal = () => {
  actorModal.value.open({
    opener: 'blman',
    actorType: 2,
    selectMode: 1,
    actors: toRaw([form.value.blman]),
  });
};

const openBlorgModal = () => {
  actorModal.value.open({
    opener: 'blorg',
    actorType: 1,
    selectMode: 1,
    actors: toRaw([form.value.blorg]),
  });
};

const closeActorModal = (data: any) => {
  if (data.opener === 'blman') {
    form.value.blman = data.actors[0];
  } else if (data.opener === 'blorg') {
    form.value.blorg = data.actors[0];
  }
};

const bluna = computed(() => {
  let name = '';
  if (form.value.blman) {
    name = form.value.blman.name;
  }
  return name;
});

const blona = computed(() => {
  let name = '';
  if (form.value.blorg) {
    name = form.value.blorg.name;
  }
  return name;
});
// endregion
</script>

<template>
  <el-drawer v-model="state.show" size="46%">
    <template #header>
      <h4>XX信息维护</h4>
      <ActorModal ref="actorModal" @close="closeActorModal" />
    </template>
    <template #default>
      <el-form ref="formRef" :model="form" label-width="140px" class="zform">
        <el-form-item label="XX名称" prop="name" :rules="[{ required: true, message: 'XX名称不能为空' }]">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="归属用户" prop="blman" :rules="[{ required: true, message: '归属用户不能为空' }]">
          <el-input v-model="bluna" readonly @click="openBlmanModal" />
        </el-form-item>
        <el-form-item label="归属组织" prop="blorg" :rules="[{ required: true, message: '归属组织不能为空' }]">
          <el-input v-model="blona" readonly @click="openBlorgModal" />
        </el-form-item>
        <!--        <el-form-item label="可查看者">-->
        <!--          <el-input type="textarea" placeholder="可查看者" :rows="3" v-model="vimenNames" readonly @click="openVimenModal" />-->
        <!--        </el-form-item>-->
        <!--        <el-form-item label="可编辑者">-->
        <!--          <el-input type="textarea" placeholder="可编辑者" :rows="3" v-model="edmenNames" readonly @click="openEdmenModal" />-->
        <!--        </el-form-item>-->
        <el-form-item label="备注" prop="notes">
          <el-input v-model="form.notes" :rows="3" type="textarea" />
        </el-form-item>
        <template v-if="form.crtim">
          <el-form-item label="创建人" style="width: 50%">
            <div>{{ form.cruna }}</div>
          </el-form-item>
          <el-form-item label="创建时间" style="width: 50%">
            <div>{{ form.crtim }}</div>
          </el-form-item>
          <el-form-item label="更新人" style="width: 50%">
            <div>{{ form.upuna }}</div>
          </el-form-item>
          <el-form-item label="更新时间" style="width: 50%">
            <div>{{ form.uptim }}</div>
          </el-form-item>
        </template>
      </el-form>
    </template>
    <template #footer>
      <div style="flex: auto; margin: 20px">
        <el-button type="primary" @click="save">保 存</el-button>
        <el-button @click="state.show = false">关 闭</el-button>
      </div>
    </template>
  </el-drawer>
</template>
