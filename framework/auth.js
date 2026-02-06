/**
 * 认证模块
 * 支持多种认证方式：Token、Basic Auth、OAuth、API Key
 */

class Auth {
  constructor() {
    this.token = null;
    this.authType = null;
  }

  /**
   * 设置 Bearer Token 认证
   * @param {string} token - 访问令牌
   * @returns {Auth} 当前实例
   */
  setBearerToken(token) {
    this.token = token;
    this.authType = 'bearer';
    return this;
  }

  /**
   * 设置 Basic Auth 认证
   * @param {string} username - 用户名
   * @param {string} password - 密码
   * @returns {Auth} 当前实例
   */
  setBasicAuth(username, password) {
    this.token = Buffer.from(`${username}:${password}`).toString('base64');
    this.authType = 'basic';
    return this;
  }

  /**
   * 设置 API Key 认证
   * @param {string} key - API 密钥
   * @param {string} headerName - Header 名称，默认 'X-API-Key'
   * @returns {Auth} 当前实例
   */
  setApiKey(key, headerName = 'X-API-Key') {
    this.token = key;
    this.authType = 'apikey';
    this.apiKeyHeader = headerName;
    return this;
  }

  /**
   * 清除认证信息
   */
  clear() {
    this.token = null;
    this.authType = null;
    this.apiKeyHeader = null;
  }

  /**
   * 获取认证 Headers
   * @returns {Object} 认证头信息
   */
  getHeaders() {
    if (!this.token || !this.authType) {
      return {};
    }

    switch (this.authType) {
      case 'bearer':
        return { 'Authorization': `Bearer ${this.token}` };
      case 'basic':
        return { 'Authorization': `Basic ${this.token}` };
      case 'apikey':
        return { [this.apiKeyHeader]: this.token };
      default:
        return {};
    }
  }

  /**
   * 应用认证到请求
   * @param {Object} request - SuperTest 请求对象
   * @returns {Object} 添加认证后的请求对象
   */
  apply(request) {
    const headers = this.getHeaders();
    Object.entries(headers).forEach(([key, value]) => {
      request.set(key, value);
    });
    return request;
  }
}

module.exports = new Auth();
