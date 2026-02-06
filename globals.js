/**
 * Nightwatch 全局配置
 * 
 * 注意：此文件属于框架配置，一般不需要修改
 * 业务配置请在 test/config/ 目录下修改
 */

module.exports = {
  // 异步钩子超时时间（毫秒）
  asyncHookTimeout: 30000,

  /**
   * 所有测试开始前执行
   */
  before: function(done) {
    console.log('\n' + '='.repeat(60));
    console.log('🚀 API 测试框架启动');
    console.log('='.repeat(60));
    console.log(`环境: ${process.env.TEST_ENV || 'dev'}`);
    console.log(`时间: ${new Date().toISOString()}`);
    console.log('='.repeat(60) + '\n');
    done();
  },

  /**
   * 所有测试结束后执行
   */
  after: function(done) {
    console.log('\n' + '='.repeat(60));
    console.log('✅ API 测试执行完成');
    console.log('='.repeat(60) + '\n');
    done();
  },

  beforeEach: function(browser, done) {
    done();
  },

  afterEach: function(browser, done) {
    done();
  }
};
