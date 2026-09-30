import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      order: 11,
      title: '流程管理',
    },
    name: 'Bpm',
    path: '/bpm',
    children: [
      {
        name: 'BpmBusCate',
        path: '/bpm/busc',
        component: () => import('#/views/bpm/bus/cate/index.vue'),
        meta: {
          title: '流程分类',
        },
      },
      {
        name: 'BpmBust',
        path: '/bpm/bust',
        component: () => import('#/views/bpm/bus/tmpl/index.vue'),
        meta: {
          title: '流程模板',
        },
      },
      {
        name: 'BpmBustEdit',
        path: '/bpm/bust/edit',
        component: () => import('#/views/bpm/bus/tmpl/edit.vue'),
        meta: {
          title: '流程模板编辑',
          hideInMenu: true,
          keepAlive: true,
          activePath: '/bpm/bust',
        },
      },
      {
        name: 'BpmBus',
        path: '/bpm/bus',
        component: () => import('#/views/bpm/bus/main/index.vue'),
        meta: {
          title: '流程清单',
          affixTab: true,
        },
      },
      {
        name: 'BpmBusEdit',
        path: '/bpm/bus/edit',
        component: () => import('#/views/bpm/bus/main/edit.vue'),
        meta: {
          title: '流程编辑',
          hideInMenu: true,
          keepAlive: true,
          activePath: '/bpm/bus',
        },
      },
      {
        name: 'BpmBusView',
        path: '/bpm/bus/view',
        component: () => import('#/views/bpm/bus/main/view.vue'),
        meta: {
          title: '流程查看',
          hideInMenu: true,
          keepAlive: true,
          activePath: '/bpm/bus',
        },
      },
      {
        name: 'BpmTodo',
        path: '/bpm/todo',
        component: () => import('#/views/bpm/todo/index.vue'),
        meta: {
          title: '流程待办',
        },
      },
      {
        name: 'BpmRoleTree',
        path: '/bpm/role',
        component: () => import('#/views/bpm/role/tree/index.vue'),
        meta: {
          title: '流程角色',
        },
      },
      {
        name: 'BpmRoleNode',
        path: '/bpm/role/node',
        component: () => import('#/views/bpm/role/node/index.vue'),
        meta: {
          title: '流程角色节点',
          hideInMenu: true,
          keepAlive: true,
          activePath: '/bpm/role/node',
        },
      },
      {
        name: 'BpmRoleTree2',
        path: '/bpm/role/tree2',
        component: () => import('#/views/bpm/todo/index2.vue'),
        meta: {
          title: '待办测试',
        },
      },
    ],
  },
];

export default routes;
