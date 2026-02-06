/**
 * 配置加载器
 * 用于加载和管理环境配置
 */

class ConfigLoader {
  constructor() {
    this.config = null;
  }

  /**
   * 加载配置
   * @param {Object} envConfig - 环境配置对象
   * @returns {Object} 配置对象
   */
  load(envConfig) {
    const env = process.env.TEST_ENV || 'dev';
    
    this.config = {
      env,
      baseUrl: process.env.API_BASE_URL || envConfig.environments[env]?.baseUrl || envConfig.environments.dev.baseUrl,
      timeout: envConfig.timeout || 30000,
      retryAttempts: envConfig.retryAttempts || 3,
      auth: envConfig.auth || {},
      ...envConfig.environments[env]
    };

    return this.config;
  }

  /**
   * 获取当前配置
   * @returns {Object} 配置对象
   */
  get() {
    if (!this.config) {
      throw new Error('配置未加载，请先调用 load() 方法');
    }
    return this.config;
  }

  /**
   * 获取基础 URL
   * @returns {string} 基础 URL
   */
  getBaseUrl() {
    return this.get().baseUrl;
  }

  /**
   * 获取认证配置
   * @returns {Object} 认证配置
   */
  getAuth() {
    return this.get().auth;
  }
}

module.exports = new ConfigLoader();
