import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { models } from '../data/mockData';
import { Search, Activity, Calendar, TrendingUp, Clock, User, Zap, Shield } from 'lucide-react';

export default function Models() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredModels = models.filter(model =>
    model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    model.owner.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-5 animate-fade-in">
      {/* 搜索头部 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-gray-800">模型管理</h2>
            <p className="text-sm text-gray-500 mt-1">查看和管理所有 AI 模型</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索模型名称、所属用户..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64 pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-4 text-sm">
          <span className="text-gray-500">共 <span className="font-semibold text-blue-600">{filteredModels.length}</span> 个模型</span>
        </div>
      </div>

      {/* 模型列表表格 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">模型名称</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">所属用户</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">警种</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">更新策略</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">创建时间</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">运行次数</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">最后更新</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">运行耗时</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredModels.map((model) => (
              <tr
                key={model.id}
                className="group hover:bg-purple-50/50 transition-colors"
              >
                <td className="py-3 px-4">
                  <div
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={() => navigate(`/models/${model.id}`)}
                  >
                    <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center shadow-sm">
                      <Activity className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800 group-hover:text-blue-600 transition-colors">{model.name}</p>
                      <p className="text-xs text-gray-400">{model.id}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-7 h-7 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                      <User className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="font-medium text-gray-700">{model.owner}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center px-2.5 py-1 bg-blue-50 text-blue-600 rounded text-xs font-medium">
                    <Shield className="w-3 h-3 mr-1" />
                    {model.policeType}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-medium ${
                    model.updateStrategy.includes('实时') ? 'bg-green-50 text-green-600' :
                    model.updateStrategy.includes('自动') ? 'bg-blue-50 text-blue-600' :
                    'bg-gray-50 text-gray-600'
                  }`}>
                    {model.updateStrategy}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1.5 text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="font-medium">{model.createdAt}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1.5 text-sm">
                    <TrendingUp className="w-4 h-4 text-orange-400" />
                    <span className="font-medium text-gray-700">{model.runCount}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1.5 text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="font-medium">{model.lastUpdatedAt}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1.5 text-sm">
                    <Zap className="w-4 h-4 text-green-400" />
                    <span className="font-medium text-green-700">{Math.floor(Math.random() * 300 + 60)}秒</span>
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
