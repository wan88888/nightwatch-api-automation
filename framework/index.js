/**
 * API 测试框架
 * 统一导出所有模块
 */

const client = require('./client');
const auth = require('./auth');
const logger = require('./logger');
const validator = require('./validator');
const configLoader = require('./config-loader');

module.exports = {
  // 核心模块
  client,
  auth,
  logger,
  validator,
  configLoader,

  /**
   * 初始化框架
   * @param {Object} supertest - SuperTest 实例
   * @param {Object} envConfig - 环境配置
   * @returns {Object} 初始化后的客户端
   */
  init(supertest, envConfig) {
    const config = configLoader.load(envConfig);
    client.init(supertest, config.baseUrl);
    
    // 如果配置了认证，自动设置
    if (config.auth) {
      if (config.auth.type === 'bearer' && config.auth.token) {
        auth.setBearerToken(config.auth.token);
      } else if (config.auth.type === 'basic') {
        auth.setBasicAuth(config.auth.username, config.auth.password);
      } else if (config.auth.type === 'apikey') {
        auth.setApiKey(config.auth.key, config.auth.headerName);
      }
    }

    logger.info(`框架初始化完成，环境: ${config.env}, 基础URL: ${config.baseUrl}`);
    
    return client;
  }
};
