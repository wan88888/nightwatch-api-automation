/**
 * 测试数据统一导出
 * 
 * 【换接口时】在这里添加新的数据模块
 */

const petData = require('./pet.data');

module.exports = {
  pet: petData,
  
  // 添加其他模块的测试数据
  // user: require('./user.data'),
  // store: require('./store.data'),
};
