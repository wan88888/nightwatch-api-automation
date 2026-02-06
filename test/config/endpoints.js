/**
 * API 端点定义
 * 
 * 【换接口时修改这里】
 * - 添加或修改 API 路径
 * - 统一管理所有 API 端点
 */

module.exports = {
  // ============ Pet 模块 ============
  pet: {
    // 获取宠物列表（按状态筛选）
    findByStatus: '/pet/findByStatus',
    
    // 获取单个宠物
    getById: (id) => `/pet/${id}`,
    
    // 创建宠物
    create: '/pet',
    
    // 更新宠物
    update: '/pet',
    
    // 删除宠物
    delete: (id) => `/pet/${id}`,
    
    // 上传宠物图片
    uploadImage: (id) => `/pet/${id}/uploadImage`
  },

  // ============ Store 模块 ============
  store: {
    // 获取库存
    inventory: '/store/inventory',
    
    // 创建订单
    createOrder: '/store/order',
    
    // 获取订单
    getOrder: (id) => `/store/order/${id}`,
    
    // 删除订单
    deleteOrder: (id) => `/store/order/${id}`
  },

  // ============ User 模块 ============
  user: {
    // 创建用户
    create: '/user',
    
    // 批量创建用户
    createBatch: '/user/createWithArray',
    
    // 获取用户
    getByUsername: (username) => `/user/${username}`,
    
    // 更新用户
    update: (username) => `/user/${username}`,
    
    // 删除用户
    delete: (username) => `/user/${username}`,
    
    // 用户登录
    login: '/user/login',
    
    // 用户登出
    logout: '/user/logout'
  }
};
