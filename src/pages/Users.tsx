import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userProfiles } from '../data/mockData';
import { Search, User, Calendar, Activity, TrendingUp, Database, Crown, Shield } from 'lucide-react';

export default function Users() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = userProfiles.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.policeType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-5 animate-fade-in">
      {/* 搜索头部 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-gray-800">用户管理</h2>
            <p className="text-sm text-gray-500 mt-1">管理系统用户信息和权限</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索用户姓名、组织、警种..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-72 pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-4 text-sm">
          <span className="text-gray-500">共 <span className="font-semibold text-blue-600">{filteredUsers.length}</span> 个用户</span>
        </div>
      </div>

      {/* 用户列表表格 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">用户</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">组织</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">警种</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">角色</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">操作次数</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">登录天数</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">模型数</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">数据表</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">最后登录</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredUsers.map((user) => (
              <tr
                key={user.id}
                className="group hover:bg-blue-50/50 transition-colors"
              >
                <td className="py-3 px-4">
                  <div
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={() => navigate(`/users/${user.id}`)}
                  >
                    <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-sm">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800 group-hover:text-blue-600 transition-colors">{user.name}</p>
                      <p className="text-xs text-gray-400">{user.id}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">{user.organization}</td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center px-2.5 py-1 bg-blue-50 text-blue-600 rounded text-xs font-medium">
                    <Shield className="w-3 h-3 mr-1" />
                    {user.policeType}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1.5">
                    {user.role === '管理员' && <Crown className="w-3.5 h-3.5 text-red-500" />}
                    <span className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-medium ${
                      user.role === '管理员' ? 'bg-red-50 text-red-600' :
                      user.role === '二级管理员' ? 'bg-orange-50 text-orange-600' :
                      'bg-gray-50 text-gray-600'
                    }`}>
                      {user.role}
                    </span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1.5 text-sm text-gray-600">
                    <Activity className="w-4 h-4 text-gray-400" />
                    <span className="font-medium">{user.operationCount}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1.5 text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="font-medium">{user.loginDays}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1.5 text-sm">
                    <TrendingUp className="w-4 h-4 text-purple-400" />
                    <span className="font-medium text-gray-700">{user.modelCount}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1.5 text-sm">
                    <Database className="w-4 h-4 text-green-400" />
                    <span className="font-medium text-gray-700">{user.dataTableCount}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {user.lastLoginAt}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
