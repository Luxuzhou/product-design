/** 权限操作类型 */
export type PermissionAction = 'view' | 'create' | 'edit' | 'delete' | 'export';

/** 单个功能模块的权限配置 */
export interface ModulePermission {
  moduleId: string;
  moduleName: string;
  permissions: Record<PermissionAction, boolean>;
}

/** 权限矩阵接口返回 */
export interface PermissionMatrixData {
  roleId: string;
  roleName: string;
  modules: ModulePermission[];
}

/** 角色成员 */
export interface RoleMember {
  id: string;
  name: string;
  avatar?: string;
  color: string;
}

/** 角色信息 */
export interface Role {
  id: string;
  name: string;
  description: string;
  members: RoleMember[];
  memberCount: number;
}

/** 部门信息 */
export interface Department {
  id: string;
  name: string;
}

/** API 响应 */
export interface ApiResponse<T> {
  code: number;
  data: T;
  message: string;
}
