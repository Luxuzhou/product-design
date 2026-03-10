import React from 'react';
import { Avatar, Tooltip, Dropdown } from 'antd';
import type { MenuProps } from 'antd';
import { EllipsisOutlined } from '@ant-design/icons';
import type { Role } from '../types';

interface RoleCardProps {
  role: Role;
  onClick?: (roleId: string) => void;
}

const MAX_AVATARS = 5;

const menuItems: MenuProps['items'] = [
  { key: 'edit', label: '编辑角色信息' },
  { key: 'copy', label: '复制角色' },
  { type: 'divider' },
  { key: 'delete', label: '删除角色', danger: true },
];

const RoleCard: React.FC<RoleCardProps> = ({ role, onClick }) => {
  const visibleMembers = role.members.slice(0, MAX_AVATARS);
  const extraCount = role.memberCount - MAX_AVATARS;

  return (
    <div
      onClick={() => onClick?.(role.id)}
      style={{
        flex: 1,
        background: '#FFFFFF',
        borderRadius: 12,
        border: '1px solid #D9D9D9',
        padding: 24,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        transition: 'box-shadow 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Header: 角色名称 + 更多操作 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            fontSize: 16,
            fontWeight: 600,
            color: 'rgba(0, 0, 0, 0.88)',
          }}
        >
          {role.name}
        </span>
        <Dropdown menu={{ items: menuItems }} trigger={['click']}>
          <EllipsisOutlined
            onClick={(e) => e.stopPropagation()}
            style={{ fontSize: 20, color: 'rgba(0, 0, 0, 0.25)', cursor: 'pointer' }}
          />
        </Dropdown>
      </div>

      {/* 描述文字 */}
      <div
        style={{
          fontSize: 13,
          color: 'rgba(0, 0, 0, 0.45)',
          lineHeight: 1.6,
        }}
      >
        {role.description}
      </div>

      {/* 底部: 头像组 + 成员数 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Avatar.Group
          max={{
            count: MAX_AVATARS,
            style: {
              backgroundColor: '#F0F0F0',
              color: 'rgba(0, 0, 0, 0.45)',
              fontSize: 12,
              fontWeight: 500,
            },
          }}
          size={32}
        >
          {visibleMembers.map((member) => (
            <Tooltip key={member.id} title={member.name}>
              <Avatar
                style={{
                  backgroundColor: member.color,
                  border: '2px solid #FFFFFF',
                }}
              >
                {member.name.charAt(0)}
              </Avatar>
            </Tooltip>
          ))}
          {extraCount > 0 && (
            <Avatar style={{ backgroundColor: '#F0F0F0', color: 'rgba(0,0,0,0.45)', fontSize: 12 }}>
              +{extraCount}
            </Avatar>
          )}
        </Avatar.Group>
        <span style={{ fontSize: 13, color: 'rgba(0, 0, 0, 0.45)' }}>
          {role.memberCount} 名成员
        </span>
      </div>
    </div>
  );
};

export default RoleCard;
