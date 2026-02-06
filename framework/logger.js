/**
 * 日志记录器
 * 记录 API 请求和响应信息
 */

class Logger {
  constructor() {
    this.enabled = process.env.LOG_ENABLED !== 'false';
    this.logLevel = process.env.LOG_LEVEL || 'info';
  }

  /**
   * 格式化时间戳
   * @returns {string} 格式化的时间
   */
  _timestamp() {
    return new Date().toISOString();
  }

  /**
   * 记录请求信息
   * @param {string} method - HTTP 方法
   * @param {string} url - 请求 URL
   * @param {Object} options - 请求选项
   */
  request(method, url, options = {}) {
    if (!this.enabled) return;

    console.log('\n' + '='.repeat(60));
    console.log(`📤 [${this._timestamp()}] REQUEST`);
    console.log('='.repeat(60));
    console.log(`Method: ${method.toUpperCase()}`);
    console.log(`URL: ${url}`);
    
    if (options.headers) {
      console.log('Headers:', JSON.stringify(options.headers, null, 2));
    }
    
    if (options.body) {
      console.log('Body:', JSON.stringify(options.body, null, 2));
    }
  }

  /**
   * 记录响应信息
   * @param {Object} response - 响应对象
   */
  response(response) {
    if (!this.enabled) return;

    console.log('\n' + '-'.repeat(60));
    console.log(`📥 [${this._timestamp()}] RESPONSE`);
    console.log('-'.repeat(60));
    console.log(`Status: ${response.status}`);
    console.log(`Content-Type: ${response.headers?.['content-type'] || 'N/A'}`);
    
    if (this.logLevel === 'debug' && response.body) {
      console.log('Body:', JSON.stringify(response.body, null, 2));
    }
  }

  /**
   * 记录错误信息
   * @param {Error} error - 错误对象
   */
  error(error) {
    console.log('\n' + '!'.repeat(60));
    console.log(`❌ [${this._timestamp()}] ERROR`);
    console.log('!'.repeat(60));
    console.log(`Message: ${error.message}`);
    if (error.stack) {
      console.log(`Stack: ${error.stack}`);
    }
  }

  /**
   * 记录普通信息
   * @param {string} message - 消息内容
   */
  info(message) {
    if (!this.enabled) return;
    console.log(`ℹ️  [${this._timestamp()}] ${message}`);
  }

  /**
   * 记录成功信息
   * @param {string} message - 消息内容
   */
  success(message) {
    if (!this.enabled) return;
    console.log(`✅ [${this._timestamp()}] ${message}`);
  }

  /**
   * 记录警告信息
   * @param {string} message - 消息内容
   */
  warn(message) {
    console.log(`⚠️  [${this._timestamp()}] ${message}`);
  }
}

module.exports = new Logger();
