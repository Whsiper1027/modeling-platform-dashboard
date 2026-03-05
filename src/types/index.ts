// 建模平台数据类型定义

// 用户档案
export interface UserProfile {
  id: string;
  name: string;
  organization: string;      // 所属组织机构
  policeType: string;        // 警种
  role: string;              // 用户角色
  accountCreatedAt: string;  // 账号创建时间
  lastLoginAt: string;       // 最后一次登录时间
  operationCount: number;    // 操作次数
  loginDays: number;         // 登录天数
  modelCount: number;        // 模型数
  dataTableCount: number;    // 数据表数量
  publicOperatorCount: number; // 公共算子数
}

// 数据表档案
export interface DataTable {
  id: string;
  name: string;
  policeType: string;        // 所属警种
  updateStrategy: string;    // 数据更新策略
  dataVolume: number;        // 数据量（条）
  createdAt: string;         // 创建时间
  listedAt: string;          // 上架时间
  updatedAt: string;         // 最新一次更新时间
  authorizedUserCount: number; // 数据授权人数
  referencedByModelCount: number; // 被模型引用次数
  permissionScope: string;   // 权限范围
}

// 模型档案
export interface Model {
  id: string;
  name: string;
  owner: string;           // 所属用户
  ownerId: string;         // 所属用户 ID
  updateStrategy: string;  // 模型更新策略
  createdAt: string;       // 模型创建时间
  runCount: number;        // 模型运行次数
  lastRunAt: string;       // 模型最后一次运行时间
  lastUpdatedAt: string;   // 模型最后一次更新时间
  inputTableCount: number; // 输入表数量
  outputTableCount: number; // 模型结果表数量
}

// 模型运行记录
export interface ModelRunRecord {
  id: string;
  modelName: string;
  modelId: string;
  startTime: string;
  endTime: string;
  duration: number; // 耗时（秒）
  status: 'success' | 'running' | 'failed';
}

// 数据授权记录
export interface DataAuthorization {
  id: string;
  userName: string;
  userId: string;
  tableName: string;
  tableId: string;
  authorizedAt: string;
  expiresAt: string;         // 授权截止时间
  permissionScope: string;
  referencedCount: number; // 该表被该用户模型引用次数
}

// 算子
export interface Operator {
  id: string;
  name: string;
  type: 'public' | 'personal';
  owner?: string;  // 个人算子才有
  authorizedAt?: string;
  referencedCount: number;
}
