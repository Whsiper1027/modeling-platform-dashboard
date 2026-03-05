import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { models } from '../data/mockData';
import { Search, Activity, Calendar, TrendingUp, Clock, User, Database } from 'lucide-react';

export default function Models() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredModels = models.filter(model =>
    model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    model.owner.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* 搜索框 */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索模型名称、所属用户..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="text-sm text-gray-500">
          共 <span className="font-medium text-gray-800">{filteredModels.length}</span> 个模型
        </div>
      </div>

      {/* 模型列表表格 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">模型名称</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">所属用户</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">模型更新策略</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">模型创建时间</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">模型运行次数</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">模型最后一次更新时间</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">运行耗时</th>
            </tr>
          </thead>
          <tbody>
            {filteredModels.map((model, index) => {
              return (
                <tr
                  key={model.id}
                  className={`border-t border-gray-100 hover:bg-gray-50 transition-colors ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                  }`}
                >
                  <td className="py-4 px-6">
                    <div
                      className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 -m-2 rounded-lg transition-colors"
                      onClick={() => navigate(`/models/${model.id}`)}
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
                        <Activity className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800 hover:text-blue-600">{model.name}</p>
                        <p className="text-xs text-gray-400">{model.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-400" />
                      {model.owner}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      model.updateStrategy.includes('实时')
                        ? 'bg-green-100 text-green-700'
                        : model.updateStrategy.includes('自动')
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {model.updateStrategy}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {model.createdAt}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <TrendingUp className="w-4 h-4" />
                      {model.runCount} 次
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {model.lastUpdatedAt}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Database className="w-4 h-4" />
                      {Math.floor(Math.random() * 300 + 60)}秒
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
