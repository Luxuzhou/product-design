import React, { useState, useCallback, useMemo } from 'react';
import { Table, Checkbox, Button, Select, Breadcrumb, message } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { ModulePermission, PermissionAction, Department } from '../types';

interface PermissionMatrixProps {
  roleName: string;
  modules: ModulePermission[];
  departments: Department[];
  onSave?: (modules: ModulePermission[]) => void;
  onBack?: () => void;
}

/** 权限操作列定义 */
const PERMISSION_ACTIONS: { key: PermissionAction; label: string }[] = [
  { key: 'view', label: '查看' },
  { key: 'create', label: '新增' },
  { key: 'edit', label: '编辑' },
  { key: 'delete', label: '删除' },
  { key: 'export', label: '导出' },
];

const PermissionMatrix: React.FC<PermissionMatrixProps> = ({
  roleName,
  modules: initialModules,
  departments,
  onSave,
  onBack,
}) => {
  const [modules, setModules] = useState<ModulePermission[]>(initialModules);
  const [selectedDept, setSelectedDept] = useState<string>();

  /** 判断是否有修改 */
  const hasChanges = useMemo(() => {
    return JSON.stringify(modules) !== JSON.stringify(initialModules);
  }, [modules, initialModules]);

  /** 切换单个权限 */
  const handleToggle = useCallback((moduleId: string, action: PermissionAction) => {
    setModules((prev) =>
      prev.map((mod) =>
        mod.moduleId === moduleId
          ? {
              ...mod,
              permissions: {
                ...mod.permissions,
                [action]: !mod.permissions[action],
              },
            }
          : mod
      )
    );
  }, []);

  /** 批量勾选/取消某列 */
  const handleToggleColumn = useCallback(
    (action: PermissionAction, checked: boolean) => {
      setModules((prev) =>
        prev.map((mod) => ({
          ...mod,
          permissions: { ...mod.permissions, [action]: checked },
        }))
      );
    },
    []
  );

  /** 判断某列是否全选 */
  const isColumnAllChecked = useCallback(
    (action: PermissionAction) => modules.every((mod) => mod.permissions[action]),
    [modules]
  );

  /** 判断某列是否半选 */
  const isColumnIndeterminate = useCallback(
    (action: PermissionAction) => {
      const checked = modules.filter((mod) => mod.permissions[action]).length;
      return checked > 0 && checked < modules.length;
    },
    [modules]
  );

  /** 重置 */
  const handleReset = useCallback(() => {
    setModules(initialModules);
  }, [initialModules]);

  /** 保存 */
  const handleSave = useCallback(() => {
    onSave?.(modules);
    message.success('权限配置已保存');
  }, [modules, onSave]);

  /** 表格列定义 */
  const columns: ColumnsType<ModulePermission> = [
    {
      title: '功能模块',
      dataIndex: 'moduleName',
      key: 'moduleName',
      width: 200,
      fixed: 'left',
      sorter: (a, b) => a.moduleName.localeCompare(b.moduleName, 'zh'),
      render: (text: string) => (
        <span style={{ fontSize: 14, color: 'rgba(0, 0, 0, 0.88)' }}>{text}</span>
      ),
    },
    ...PERMISSION_ACTIONS.map(({ key, label }) => ({
      title: (
        <Checkbox
          checked={isColumnAllChecked(key)}
          indeterminate={isColumnIndeterminate(key)}
          onChange={(e) => handleToggleColumn(key, e.target.checked)}
        >
          <span style={{ fontSize: 14, fontWeight: 600, color: 'rgba(0, 0, 0, 0.88)' }}>
            {label}
          </span>
        </Checkbox>
      ),
      key,
      align: 'center' as const,
      render: (_: unknown, record: ModulePermission) => (
        <Checkbox
          checked={record.permissions[key]}
          onChange={() => handleToggle(record.moduleId, key)}
        />
      ),
    })),
  ];

  return (
    <div style={{ background: '#F5F5F5', minHeight: '100vh' }}>
      {/* 页面头部 */}
      <div
        style={{
          background: '#F5F5F5',
          padding: '24px 32px',
          borderBottom: '1px solid #F0F0F0',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {/* 面包屑 */}
        <Breadcrumb
          items={[
            { title: <a>系统设置</a> },
            { title: <a>角色管理</a> },
            { title: `${roleName} - 权限配置` },
          ]}
        />

        {/* 标题行 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div
            style={{ display: 'flex', gap: 12, alignItems: 'center', cursor: 'pointer' }}
            onClick={onBack}
          >
            <ArrowLeftOutlined style={{ fontSize: 20, color: 'rgba(0, 0, 0, 0.88)' }} />
            <span style={{ fontSize: 20, fontWeight: 600, color: 'rgba(0, 0, 0, 0.88)' }}>
              {roleName} - 权限配置
            </span>
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            {/* 部门筛选 */}
            <Select
              placeholder="请选择部门"
              allowClear
              showSearch
              optionFilterProp="label"
              style={{ width: 220 }}
              value={selectedDept}
              onChange={setSelectedDept}
              options={departments.map((d) => ({ value: d.id, label: d.name }))}
            />

            <Button onClick={handleReset}>重置</Button>
            <Button
              type="primary"
              disabled={!hasChanges}
              onClick={handleSave}
            >
              保存配置
            </Button>
          </div>
        </div>
      </div>

      {/* 表格区域 */}
      <div style={{ padding: '24px 32px 32px 32px' }}>
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 8,
            border: '1px solid rgba(0, 0, 0, 0.06)',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
          }}
        >
          <Table<ModulePermission>
            columns={columns}
            dataSource={modules}
            rowKey="moduleId"
            pagination={false}
            scroll={{ x: 'max-content' }}
            sticky
            rowClassName={() => 'permission-row'}
            onRow={() => ({
              style: { height: 56 },
            })}
          />
        </div>
      </div>

      {/* Hover 行样式 */}
      <style>{`
        .permission-row:hover td {
          background: #F0F5FF !important;
        }
        .ant-table-thead > tr > th {
          background: #FAFAFA !important;
          font-weight: 600;
          font-size: 14px;
          color: rgba(0, 0, 0, 0.88);
        }
        .ant-table-tbody > tr > td {
          font-size: 14px;
          color: rgba(0, 0, 0, 0.88);
        }
        .ant-table-cell {
          padding: 0 12px !important;
          height: 56px;
        }
      `}</style>
    </div>
  );
};

export default PermissionMatrix;
