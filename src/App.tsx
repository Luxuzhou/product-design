import React, { useState, useEffect } from 'react';
import { Breadcrumb, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import RoleCard from './components/RoleCard';
import PermissionMatrix from './components/PermissionMatrix';
import { mockRoles, mockPermissions, mockDepartments } from './mock/data';
import type { Role, PermissionMatrixData } from './types';

type PageView = 'list' | 'permission';

const App: React.FC = () => {
  const [view, setView] = useState<PageView>('list');
  const [roles, setRoles] = useState<Role[]>([]);
  const [permData, setPermData] = useState<PermissionMatrixData | null>(null);

  /** 模拟 GET /api/roles */
  useEffect(() => {
    setRoles(mockRoles);
  }, []);

  /** 点击卡片 → 进入权限配置 (模拟 GET /api/permissions) */
  const handleCardClick = (roleId: string) => {
    setPermData({ ...mockPermissions, roleId });
    setView('permission');
  };

  if (view === 'permission' && permData) {
    return (
      <PermissionMatrix
        roleName={permData.roleName}
        modules={permData.modules}
        departments={mockDepartments}
        onSave={(modules) => console.log('Save:', modules)}
        onBack={() => setView('list')}
      />
    );
  }

  return (
    <div style={{ background: '#F5F5F5', minHeight: '100vh' }}>
      {/* 页面头部 */}
      <div
        style={{
          padding: '24px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          borderBottom: '1px solid #F0F0F0',
        }}
      >
        <Breadcrumb
          items={[
            { title: <a>系统设置</a> },
            { title: <a>数据权限</a> },
            { title: '角色管理' },
          ]}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 20, fontWeight: 600, color: 'rgba(0, 0, 0, 0.88)' }}>
            角色管理
          </span>
          <Button type="primary" icon={<PlusOutlined />}>
            新建角色
          </Button>
        </div>
      </div>

      {/* 卡片网格 */}
      <div style={{ padding: '0 32px 32px', display: 'flex', gap: 16, marginTop: 24 }}>
        {roles.map((role) => (
          <RoleCard key={role.id} role={role} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  );
};

export default App;
