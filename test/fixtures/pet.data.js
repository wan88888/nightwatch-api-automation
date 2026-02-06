/**
 * Pet 模块测试数据
 * 
 * 【换接口时修改这里】
 * - 修改测试数据结构以匹配新的 API
 */

module.exports = {
  /**
   * 生成有效的宠物数据
   * @param {Object} overrides - 覆盖默认值的字段
   * @returns {Object} 宠物数据
   */
  validPet: (overrides = {}) => ({
    id: Date.now(),
    name: `TestPet_${Date.now()}`,
    category: {
      id: 1,
      name: 'Dogs'
    },
    photoUrls: ['https://example.com/photo.jpg'],
    tags: [
      { id: 1, name: 'test' }
    ],
    status: 'available',
    ...overrides
  }),

  /**
   * 无效的宠物数据（缺少必填字段）
   */
  invalidPet: {
    status: 'available'
    // 缺少 name 和 photoUrls
  },

  /**
   * 空的宠物数据
   */
  emptyPet: {},

  /**
   * 宠物状态枚举
   */
  status: {
    available: 'available',
    pending: 'pending',
    sold: 'sold',
    invalid: 'invalid_status'
  },

  /**
   * 不存在的宠物 ID
   */
  nonExistentId: 999999999,

  /**
   * 用于更新的宠物数据
   * @param {number} id - 宠物 ID
   * @param {Object} overrides - 覆盖默认值的字段
   * @returns {Object} 更新后的宠物数据
   */
  updatePet: (id, overrides = {}) => ({
    id,
    name: `UpdatedPet_${Date.now()}`,
    category: {
      id: 1,
      name: 'Dogs'
    },
    photoUrls: ['https://example.com/updated.jpg'],
    tags: [
      { id: 1, name: 'updated' }
    ],
    status: 'sold',
    ...overrides
  })
};
