/**
 * Pet API 测试用例
 * 
 * 【换接口时修改这里】
 * - 修改测试用例以匹配新的业务逻辑
 */

const framework = require('../../framework');
const envConfig = require('../config/env');
const petService = require('../services/pet.service');
const fixtures = require('../fixtures');
const { validator } = framework;

describe('Pet API 测试', function () {
  // 初始化框架
  before(function ({ supertest }) {
    framework.init(supertest, envConfig);
  });

  // ============ 查询测试 ============
  describe('查询功能', function () {
    it('按状态查询宠物列表 - 成功', async function () {
      const response = await petService
        .findByStatus(fixtures.pet.status.available)
        .expect(200);

      validator.isArray(response);
      validator.arrayNotEmpty(response);
    });

    it('获取单个宠物 - 成功', async function () {
      const response = await petService
        .getById(1)
        .expect(200);

      validator.hasFields(response, ['id', 'name']);
    });

    it('获取不存在的宠物 - 返回 404', async function () {
      await petService
        .getById(fixtures.pet.nonExistentId)
        .expect(404);
    });

    it('使用无效状态查询 - 返回空数组', async function () {
      const response = await petService
        .findByStatus(fixtures.pet.status.invalid)
        .expect(200);

      validator.isArray(response);
    });
  });

  // ============ 创建测试 ============
  describe('创建功能', function () {
    it('创建宠物 - 成功', async function () {
      const newPet = fixtures.pet.validPet();

      const response = await petService
        .create(newPet)
        .expect(200);

      validator.hasFields(response, ['id', 'name']);
      validator.fieldEquals(response, 'name', newPet.name);
    });

    it('创建宠物 - 缺少必填字段', async function () {
      await petService
        .create(fixtures.pet.invalidPet)
        .expect((res) => {
          validator.statusIn(res, [200, 400, 405, 500]);
        });
    });

    it('创建宠物 - 空请求体', async function () {
      await petService
        .create(fixtures.pet.emptyPet)
        .expect((res) => {
          validator.statusIn(res, [200, 400, 405, 500]);
        });
    });
  });

  // ============ 更新测试 ============
  describe('更新功能', function () {
    it('更新宠物信息 - 成功', async function () {
      const updatedPet = fixtures.pet.updatePet(1);

      const response = await petService
        .update(updatedPet)
        .expect(200);

      validator.fieldEquals(response, 'name', updatedPet.name);
      validator.fieldEquals(response, 'status', 'sold');
    });
  });

  // ============ 删除测试 ============
  describe('删除功能', function () {
    it('创建并删除宠物 - 成功', async function () {
      // 先创建
      const newPet = fixtures.pet.validPet();
      await petService.create(newPet).expect(200);

      // 再删除
      await petService
        .delete(newPet.id)
        .expect((res) => {
          validator.statusIn(res, [200, 404]);
        });
    });
  });
});
