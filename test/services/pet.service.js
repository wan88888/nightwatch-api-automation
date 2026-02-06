/**
 * Pet API 服务
 * 
 * 【换接口时修改这里】
 * - 修改方法以匹配新的 API 接口
 * - 添加或删除业务方法
 */

const { client } = require('../../framework');
const endpoints = require('../config/endpoints');

class PetService {
  /**
   * 按状态查询宠物列表
   * @param {string} status - 宠物状态 (available | pending | sold)
   * @returns {Promise} 请求 Promise
   */
  findByStatus(status) {
    return client.get(endpoints.pet.findByStatus, {
      query: { status }
    });
  }

  /**
   * 获取单个宠物
   * @param {number} id - 宠物 ID
   * @returns {Promise} 请求 Promise
   */
  getById(id) {
    return client.get(endpoints.pet.getById(id));
  }

  /**
   * 创建宠物
   * @param {Object} petData - 宠物数据
   * @returns {Promise} 请求 Promise
   */
  create(petData) {
    return client.post(endpoints.pet.create, petData);
  }

  /**
   * 更新宠物
   * @param {Object} petData - 宠物数据（包含 id）
   * @returns {Promise} 请求 Promise
   */
  update(petData) {
    return client.put(endpoints.pet.update, petData);
  }

  /**
   * 删除宠物
   * @param {number} id - 宠物 ID
   * @param {string} apiKey - API 密钥（可选）
   * @returns {Promise} 请求 Promise
   */
  delete(id, apiKey = 'special-key') {
    return client.delete(endpoints.pet.delete(id), {
      headers: { 'api_key': apiKey }
    });
  }
}

module.exports = new PetService();
