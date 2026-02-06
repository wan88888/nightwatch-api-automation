/**
 * 环境配置
 * 
 * 【换接口时修改这里】
 * - 修改各环境的 baseUrl
 * - 修改认证配置
 */

module.exports = {
  // 默认超时时间（毫秒）
  timeout: 30000,
  
  // 重试次数
  retryAttempts: 3,

  // 环境配置
  environments: {
    // 开发环境
    dev: {
      baseUrl: 'https://petstore.swagger.io/v2',
      description: '开发环境'
    },

    // 测试环境
    staging: {
      baseUrl: 'https://petstore.swagger.io/v2',
      description: '测试环境'
    },

    // 生产环境
    prod: {
      baseUrl: 'https://petstore.swagger.io/v2',
      description: '生产环境'
    }
  },

  // 认证配置（可选）
  auth: {
    // 认证类型: 'bearer' | 'basic' | 'apikey' | null
    type: null,
    
    // Bearer Token 认证
    // token: 'your-access-token',
    
    // Basic Auth 认证
    // username: 'your-username',
    // password: 'your-password',
    
    // API Key 认证
    // key: 'your-api-key',
    // headerName: 'X-API-Key'
  }
};
