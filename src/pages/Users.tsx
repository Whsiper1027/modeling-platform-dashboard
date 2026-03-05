import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userProfiles } from '../data/mockData';
import { Search, User, Calendar, Activity, TrendingUp, Database } from 'lucide-react';

export default function Users() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = userProfiles.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.policeType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* 搜索框 */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索用户姓名、组织、警种..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="text-sm text-gray-500">
          共 <span className="font-medium text-gray-800">{filteredUsers.length}</span> 个用户
        </div>
      </div>

      {/* 用户列表表格 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">用户</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">组织</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">警种</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">角色</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">操作次数</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">登录天数</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">模型数</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">数据表</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">最后登录</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, index) => {
              return (
                <tr
                  key={user.id}
                  className={`border-t border-gray-100 hover:bg-gray-50 transition-colors ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                  }`}
                >
                  <td className="py-4 px-6">
                    <div
                      className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 -m-2 rounded-lg transition-colors"
                      onClick={() => navigate(`/users/${user.id}`)}
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800 hover:text-blue-600">{user.name}</p>
                        <p className="text-xs text-gray-400">{user.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">{user.organization}</td>
                  <td className="py-4 px-6">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                      {user.policeType}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      user.role === '管理员' ? 'bg-red-100 text-red-700' :
                      user.role === '二级管理员' ? 'bg-orange-100 text-orange-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Activity className="w-4 h-4" />
                      {user.operationCount}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      {user.loginDays}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      {user.modelCount}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Database className="w-4 h-4" />
                      {user.dataTableCount}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      {user.lastLoginAt}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
