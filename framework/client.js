/**
 * API 客户端
 * 封装 HTTP 请求方法，提供统一的请求接口
 */

const logger = require('./logger');
const auth = require('./auth');

class ApiClient {
  constructor() {
    this.baseUrl = '';
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };
    this.supertest = null;
  }

  /**
   * 初始化客户端
   * @param {Object} supertest - SuperTest 实例
   * @param {string} baseUrl - 基础 URL
   * @returns {ApiClient} 当前实例
   */
  init(supertest, baseUrl) {
    this.supertest = supertest;
    this.baseUrl = baseUrl;
    return this;
  }

  /**
   * 设置默认请求头
   * @param {Object} headers - 请求头对象
   * @returns {ApiClient} 当前实例
   */
  setDefaultHeaders(headers) {
    this.defaultHeaders = { ...this.defaultHeaders, ...headers };
    return this;
  }

  /**
   * 构建请求
   * @param {string} method - HTTP 方法
   * @param {string} endpoint - API 端点
   * @param {Object} options - 请求选项
   * @returns {Object} SuperTest 请求对象
   */
  _buildRequest(method, endpoint, options = {}) {
    const url = this.baseUrl + endpoint;
    
    logger.request(method, url, {
      headers: { ...this.defaultHeaders, ...options.headers },
      body: options.body
    });

    let request = this.supertest.request(this.baseUrl)[method](endpoint);

    // 应用默认头
    Object.entries(this.defaultHeaders).forEach(([key, value]) => {
      request.set(key, value);
    });

    // 应用自定义头
    if (options.headers) {
      Object.entries(options.headers).forEach(([key, value]) => {
        request.set(key, value);
      });
    }

    // 应用认证
    auth.apply(request);

    // 添加请求体
    if (options.body) {
      request.send(options.body);
    }

    // 添加查询参数
    if (options.query) {
      request.query(options.query);
    }

    return request;
  }

  /**
   * GET 请求
   * @param {string} endpoint - API 端点
   * @param {Object} options - 请求选项
   * @returns {Object} SuperTest 请求对象
   */
  get(endpoint, options = {}) {
    return this._buildRequest('get', endpoint, options);
  }

  /**
   * POST 请求
   * @param {string} endpoint - API 端点
   * @param {Object} body - 请求体
   * @param {Object} options - 请求选项
   * @returns {Object} SuperTest 请求对象
   */
  post(endpoint, body, options = {}) {
    return this._buildRequest('post', endpoint, { ...options, body });
  }

  /**
   * PUT 请求
   * @param {string} endpoint - API 端点
   * @param {Object} body - 请求体
   * @param {Object} options - 请求选项
   * @returns {Object} SuperTest 请求对象
   */
  put(endpoint, body, options = {}) {
    return this._buildRequest('put', endpoint, { ...options, body });
  }

  /**
   * PATCH 请求
   * @param {string} endpoint - API 端点
   * @param {Object} body - 请求体
   * @param {Object} options - 请求选项
   * @returns {Object} SuperTest 请求对象
   */
  patch(endpoint, body, options = {}) {
    return this._buildRequest('patch', endpoint, { ...options, body });
  }

  /**
   * DELETE 请求
   * @param {string} endpoint - API 端点
   * @param {Object} options - 请求选项
   * @returns {Object} SuperTest 请求对象
   */
  delete(endpoint, options = {}) {
    return this._buildRequest('delete', endpoint, options);
  }
}

module.exports = new ApiClient();
