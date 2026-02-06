/**
 * API 服务统一导出
 * 
 * 【换接口时】在这里添加新的服务模块
 */

const petService = require('./pet.service');

module.exports = {
  pet: petService,
  
  // 添加其他模块的服务
  // user: require('./user.service'),
  // store: require('./store.service'),
};
