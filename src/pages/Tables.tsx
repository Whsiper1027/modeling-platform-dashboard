import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { dataTables } from '../data/mockData';
import { Search, Database, Calendar, TrendingUp, Users } from 'lucide-react';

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
    <div className="space-y-6">
      {/* 筛选区 */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索数据表名称..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <select
          value={filterPoliceType}
          onChange={(e) => setFilterPoliceType(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">全部警种</option>
          {policeTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
        <div className="text-sm text-gray-500">
          共 <span className="font-medium text-gray-800">{filteredTables.length}</span> 个数据表
        </div>
      </div>

      {/* 数据表列表 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">数据表名称</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">所属警种</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">更新策略</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">数据量</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">授权人数</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">被引用次数</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">上架时间</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">更新时间</th>
            </tr>
          </thead>
          <tbody>
            {filteredTables.map((table, index) => {
              return (
                <tr
                  key={table.id}
                  className={`border-t border-gray-100 hover:bg-gray-50 transition-colors ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                  }`}
                >
                  <td className="py-4 px-6">
                    <div
                      className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 -m-2 rounded-lg transition-colors"
                      onClick={() => navigate(`/tables/${table.id}`)}
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                        <Database className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800 hover:text-blue-600">{table.name}</p>
                        <p className="text-xs text-gray-400">{table.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                      {table.policeType}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">{table.updateStrategy}</td>
                  <td className="py-4 px-6 text-sm text-gray-800 font-medium">
                    {table.dataVolume >= 1000000
                      ? `${(table.dataVolume / 1000000).toFixed(1)}M`
                      : `${(table.dataVolume / 1000).toFixed(0)}K`}
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {table.authorizedUserCount}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      {table.referencedByModelCount}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      {table.listedAt}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      {table.updatedAt}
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
