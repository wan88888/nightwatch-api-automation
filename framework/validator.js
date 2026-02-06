/**
 * 响应验证器
 * 提供常用的响应验证方法
 */

class Validator {
  /**
   * 验证响应状态码
   * @param {Object} response - 响应对象
   * @param {number} expectedStatus - 期望的状态码
   */
  status(response, expectedStatus) {
    expect(response.status).to.equal(expectedStatus);
  }

  /**
   * 验证响应状态码在范围内
   * @param {Object} response - 响应对象
   * @param {Array<number>} statusCodes - 允许的状态码数组
   */
  statusIn(response, statusCodes) {
    expect(response.status).to.be.oneOf(statusCodes);
  }

  /**
   * 验证响应是成功的 (2xx)
   * @param {Object} response - 响应对象
   */
  isSuccess(response) {
    expect(response.status).to.be.within(200, 299);
  }

  /**
   * 验证响应是 JSON 格式
   * @param {Object} response - 响应对象
   */
  isJson(response) {
    expect(response.headers['content-type']).to.match(/application\/json/);
  }

  /**
   * 验证响应体包含指定字段
   * @param {Object} response - 响应对象
   * @param {Array<string>} fields - 字段名数组
   */
  hasFields(response, fields) {
    const body = response._body || response.body;
    fields.forEach(field => {
      expect(body).to.have.property(field);
    });
  }

  /**
   * 验证响应体字段值
   * @param {Object} response - 响应对象
   * @param {string} field - 字段名
   * @param {any} expectedValue - 期望值
   */
  fieldEquals(response, field, expectedValue) {
    const body = response._body || response.body;
    expect(body[field]).to.equal(expectedValue);
  }

  /**
   * 验证响应体是数组
   * @param {Object} response - 响应对象
   */
  isArray(response) {
    const body = response._body || response.body;
    expect(body).to.be.an('array');
  }

  /**
   * 验证响应体数组长度
   * @param {Object} response - 响应对象
   * @param {number} minLength - 最小长度
   * @param {number} maxLength - 最大长度（可选）
   */
  arrayLength(response, minLength, maxLength = null) {
    const body = response._body || response.body;
    expect(body).to.be.an('array');
    expect(body.length).to.be.at.least(minLength);
    if (maxLength !== null) {
      expect(body.length).to.be.at.most(maxLength);
    }
  }

  /**
   * 验证响应体数组不为空
   * @param {Object} response - 响应对象
   */
  arrayNotEmpty(response) {
    const body = response._body || response.body;
    expect(body).to.be.an('array').that.is.not.empty;
  }

  /**
   * 验证响应体匹配 Schema
   * @param {Object} response - 响应对象
   * @param {Object} schema - 字段类型定义 { fieldName: 'string' | 'number' | 'boolean' | 'array' | 'object' }
   */
  matchesSchema(response, schema) {
    const body = response._body || response.body;
    Object.entries(schema).forEach(([field, type]) => {
      expect(body).to.have.property(field);
      expect(typeof body[field]).to.equal(type);
    });
  }

  /**
   * 验证响应时间
   * @param {number} responseTime - 响应时间（毫秒）
   * @param {number} maxTime - 最大允许时间（毫秒）
   */
  responseTime(responseTime, maxTime) {
    expect(responseTime).to.be.at.most(maxTime);
  }
}

module.exports = new Validator();
