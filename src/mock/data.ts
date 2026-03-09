import type {
  Role,
  PermissionMatrixData,
  Department,
} from '../types';

/** 部门列表 */
export const mockDepartments: Department[] = [
  { id: 'dept-1', name: '技术部' },
  { id: 'dept-2', name: '产品部' },
  { id: 'dept-3', name: '运营部' },
  { id: 'dept-4', name: '市场部' },
  { id: 'dept-5', name: '财务部' },
];

/** 角色列表 */
export const mockRoles: Role[] = [
  {
    id: 'role-admin',
    name: '系统管理员',
    description: '拥有系统全部权限，可管理所有模块和用户',
    memberCount: 3,
    members: [
      { id: 'u1', name: '张三', color: '#1677FF' },
      { id: 'u2', name: '李四', color: '#52C41A' },
      { id: 'u3', name: '王五', color: '#FA8C16' },
    ],
  },
  {
    id: 'role-analyst',
    name: '数据分析师',
    description: '可查看和导出数据报表，无编辑和删除权限',
    memberCount: 8,
    members: [
      { id: 'u4', name: '赵六', color: '#722ED1' },
      { id: 'u5', name: '钱七', color: '#EB2F96' },
      { id: 'u6', name: '孙八', color: '#13C2C2' },
      { id: 'u7', name: '周九', color: '#1677FF' },
      { id: 'u8', name: '吴十', color: '#FA541C' },
      { id: 'u9', name: '郑一', color: '#2F54EB' },
      { id: 'u10', name: '冯二', color: '#FAAD14' },
      { id: 'u11', name: '陈三', color: '#52C41A' },
    ],
  },
  {
    id: 'role-ops',
    name: '运营专员',
    description: '负责日常运营操作，可编辑内容但无系统设置权限',
    memberCount: 12,
    members: [
      { id: 'u12', name: '褚四', color: '#FA541C' },
      { id: 'u13', name: '卫五', color: '#2F54EB' },
      { id: 'u14', name: '蒋六', color: '#52C41A' },
      { id: 'u15', name: '沈七', color: '#FAAD14' },
      { id: 'u16', name: '韩八', color: '#722ED1' },
      { id: 'u17', name: '杨九', color: '#EB2F96' },
      { id: 'u18', name: '朱十', color: '#13C2C2' },
      { id: 'u19', name: '秦一', color: '#1677FF' },
      { id: 'u20', name: '尤二', color: '#FA8C16' },
      { id: 'u21', name: '许三', color: '#52C41A' },
      { id: 'u22', name: '何四', color: '#2F54EB' },
      { id: 'u23', name: '吕五', color: '#FAAD14' },
    ],
  },
];

/** 权限矩阵 - 系统管理员 */
export const mockPermissions: PermissionMatrixData = {
  roleId: 'role-admin',
  roleName: '系统管理员',
  modules: [
    {
      moduleId: 'mod-user',
      moduleName: '用户管理',
      permissions: { view: true, create: true, edit: true, delete: true, export: true },
    },
    {
      moduleId: 'mod-report',
      moduleName: '数据报表',
      permissions: { view: true, create: false, edit: false, delete: false, export: true },
    },
    {
      moduleId: 'mod-content',
      moduleName: '内容管理',
      permissions: { view: true, create: true, edit: true, delete: false, export: false },
    },
    {
      moduleId: 'mod-system',
      moduleName: '系统设置',
      permissions: { view: true, create: false, edit: true, delete: false, export: false },
    },
    {
      moduleId: 'mod-audit',
      moduleName: '审计日志',
      permissions: { view: true, create: false, edit: false, delete: false, export: true },
    },
  ],
};
