import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { dataTables } from '../data/mockData';
import { Search, Database, Calendar, TrendingUp, Users, Shield } from 'lucide-react';

export default function Tables() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPoliceType, setFilterPoliceType] = useState('');

  const policeTypes = Array.from(new Set(dataTables.map(t => t.policeType)));

  const filteredTables = dataTables.filter(table => {
    const matchSearch = table.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchPoliceType = !filterPoliceType || table.policeType === filterPoliceType;
    return matchSearch && matchPoliceType;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* 筛选头部 */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="搜索数据表名称..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
            <select
              value={filterPoliceType}
              onChange={(e) => setFilterPoliceType(e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
            >
              <option value="">全部警种</option>
              {policeTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div className="text-sm text-gray-500">
            共 <span className="font-semibold text-indigo-600">{filteredTables.length}</span> 个数据表
          </div>
        </div>
      </div>

      {/* 数据表列表 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase tracking-wider">数据表名称</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase tracking-wider">所属警种</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase tracking-wider">更新策略</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase tracking-wider">数据量</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase tracking-wider">授权人数</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase tracking-wider">被引用次数</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase tracking-wider">上架时间</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase tracking-wider">更新时间</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredTables.map((table) => (
              <tr
                key={table.id}
                className="group hover:bg-gradient-to-r hover:from-green-50/50 hover:to-emerald-50/50 transition-all duration-200"
              >
                <td className="py-4 px-6">
                  <div
                    className="flex items-center gap-3 cursor-pointer group/name"
                    onClick={() => navigate(`/tables/${table.id}`)}
                  >
                    <div className="w-11 h-11 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-md group-hover/name:shadow-lg transition-shadow">
                      <Database className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 group-hover/name:text-indigo-600 transition-colors">{table.name}</p>
                      <p className="text-xs text-gray-400">{table.id}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className="px-3 py-1.5 bg-gradient-to-r from-indigo-100 to-indigo-50 text-indigo-700 rounded-full text-xs font-medium">
                    {table.policeType}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                    table.updateStrategy.includes('实时') ? 'bg-green-50 text-green-700' :
                    table.updateStrategy.includes('自动') ? 'bg-blue-50 text-blue-700' :
                    'bg-gray-50 text-gray-700'
                  }`}>
                    {table.updateStrategy}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <span className="text-sm font-semibold text-gray-800">
                    {table.dataVolume >= 1000000
                      ? `${(table.dataVolume / 1000000).toFixed(1)}M`
                      : `${(table.dataVolume / 1000).toFixed(0)}K`}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-blue-400" />
                    <span className="font-medium text-gray-700">{table.authorizedUserCount}</span>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="w-4 h-4 text-purple-400" />
                    <span className="font-medium text-gray-700">{table.referencedByModelCount}</span>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-1.5 text-sm text-gray-500">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {table.listedAt}
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-1.5 text-sm text-gray-500">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {table.updatedAt}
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
