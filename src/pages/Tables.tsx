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
    <div className="space-y-5 animate-fade-in">
      {/* 搜索头部 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-gray-800">数据表管理</h2>
            <p className="text-sm text-gray-500 mt-1">查看和管理所有公共数据表</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索数据表名称..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64 pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
            </div>
            <select
              value={filterPoliceType}
              onChange={(e) => setFilterPoliceType(e.target.value)}
              className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            >
              <option value="">全部警种</option>
              {policeTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-4 text-sm">
          <span className="text-gray-500">共 <span className="font-semibold text-blue-600">{filteredTables.length}</span> 个数据表</span>
        </div>
      </div>

      {/* 数据表列表 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">数据表名称</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">所属警种</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">更新策略</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">数据量</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">授权人数</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">被引用次数</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">上架时间</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">更新时间</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredTables.map((table) => (
              <tr
                key={table.id}
                className="group hover:bg-green-50/50 transition-colors"
              >
                <td className="py-3 px-4">
                  <div
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={() => navigate(`/tables/${table.id}`)}
                  >
                    <div className="w-9 h-9 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-sm">
                      <Database className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800 group-hover:text-blue-600 transition-colors">{table.name}</p>
                      <p className="text-xs text-gray-400">{table.id}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded text-xs font-medium">
                    <Shield className="w-3 h-3 mr-1" />
                    {table.policeType}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-medium ${
                    table.updateStrategy.includes('实时') ? 'bg-green-50 text-green-600' :
                    table.updateStrategy.includes('自动') ? 'bg-blue-50 text-blue-600' :
                    'bg-gray-50 text-gray-600'
                  }`}>
                    {table.updateStrategy}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm font-semibold text-gray-700">
                  {table.dataVolume >= 1000000
                    ? `${(table.dataVolume / 1000000).toFixed(1)}M`
                    : `${(table.dataVolume / 1000).toFixed(0)}K`}
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1.5 text-sm">
                    <Users className="w-4 h-4 text-blue-400" />
                    <span className="font-medium text-gray-700">{table.authorizedUserCount}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1.5 text-sm">
                    <TrendingUp className="w-4 h-4 text-purple-400" />
                    <span className="font-medium text-gray-700">{table.referencedByModelCount}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1.5 text-sm text-gray-500">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {table.listedAt}
                  </div>
                </td>
                <td className="py-3 px-4">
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
