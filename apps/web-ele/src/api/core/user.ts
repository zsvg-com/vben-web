import { requestClient } from '#/api/request';

export interface Role {
  dataScope: string;
  flag: boolean;
  roleId: number;
  roleKey: string;
  roleName: string;
  roleSort: number;
  status: string;
  superAdmin: boolean;
}

export interface User {
  avatar: string;
  crtim: string;
  orgid: number;
  orgna: string;
  email: string;
  lotim: string;
  loip: string;
  nicna: string;
  monum: string;
  notes: string;
  roles: Role[];
  gender: string;
  avtag: string;
  tenid: string;
  useid: number;
  usena: string;
  usety: string;
}

export interface UserInfoResp {
  perms: string[];
  roles: string[];
  user: User;
}

/**
 * 获取用户信息
 * 存在返回null的情况(401) 不会抛出异常 需要手动抛异常
 */
export async function getUserInfoApi() {
  return requestClient.get<null | UserInfoResp>('/pub/user');
  // return requestClient.get<null | UserInfoResp>('/system/user/getInfo');
  // return requestClient.get<null | UserInfoResp>('/user/info');
}
