# Nightwatch API Automation Framework

基于 [Nightwatch.js](https://nightwatchjs.org/) 的**可复用 API 自动化测试框架**。

## 特性

- **核心与业务分离**：框架代码和业务测试代码完全分离，换接口只需修改业务代码
- **多环境支持**：支持 dev/staging/prod 多环境切换
- **认证模块**：支持 Bearer Token、Basic Auth、API Key 多种认证方式
- **请求日志**：自动记录请求和响应信息，便于调试
- **响应验证器**：提供丰富的断言方法，简化测试代码
- **测试数据管理**：统一管理测试数据，支持动态生成

## 项目结构

```
nightwatch-api-automation/
├── framework/                 # 【核心框架】- 不需要修改
│   ├── client.js             # HTTP 客户端封装
│   ├── auth.js               # 认证模块
│   ├── logger.js             # 日志记录
│   ├── validator.js          # 响应验证器
│   ├── config-loader.js      # 配置加载器
│   └── index.js              # 统一导出
│
├── test/                      # 【业务测试】- 换接口修改这里
│   ├── config/               # 环境配置
│   │   ├── env.js           # 环境地址配置
│   │   └── endpoints.js     # API 端点定义
│   ├── fixtures/             # 测试数据
│   │   ├── pet.data.js      # Pet 模块数据
│   │   └── index.js         # 数据导出
│   ├── services/             # API 服务封装
│   │   ├── pet.service.js   # Pet 服务
│   │   └── index.js         # 服务导出
│   └── specs/                # 测试用例
│       └── pet.spec.js      # Pet 测试
│
├── .env.example              # 环境变量模板
├── nightwatch.conf.js        # Nightwatch 配置
├── globals.js                # 全局配置
└── package.json
```

## 换接口指南

**只需修改 `test/` 目录下的文件：**

| 需要修改的文件 | 说明 |
|---------------|------|
| `test/config/env.js` | 修改各环境的 API 地址 |
| `test/config/endpoints.js` | 修改 API 端点路径 |
| `test/fixtures/*.data.js` | 修改测试数据结构 |
| `test/services/*.service.js` | 修改业务方法 |
| `test/specs/*.spec.js` | 修改测试用例 |

**不需要修改的文件：**

- `framework/*` - 核心框架代码
- `nightwatch.conf.js` - 框架配置
- `globals.js` - 全局钩子

## 快速开始

### 安装

```bash
npm install
```

### 运行测试

```bash
# 运行所有测试（默认 dev 环境）
npm test

# 指定环境运行
TEST_ENV=staging npm test

# 开启详细日志
LOG_LEVEL=debug npm test
```

### 可用命令

| 命令 | 说明 |
|------|------|
| `npm test` | 运行所有测试 |
| `npm run test:api` | 运行 API 测试 |
| `npm run test:parallel` | 并行运行测试 |
| `npm run test:verbose` | 详细输出模式 |

## 添加新模块示例

以添加 User 模块为例：

### 1. 添加端点定义

```javascript
// test/config/endpoints.js
module.exports = {
  // ... 现有端点
  user: {
    create: '/user',
    getById: (id) => `/user/${id}`,
    update: (id) => `/user/${id}`,
    delete: (id) => `/user/${id}`
  }
};
```

### 2. 添加测试数据

```javascript
// test/fixtures/user.data.js
module.exports = {
  validUser: (overrides = {}) => ({
    id: Date.now(),
    username: `user_${Date.now()}`,
    email: 'test@example.com',
    ...overrides
  })
};
```

### 3. 添加服务

```javascript
// test/services/user.service.js
const { client } = require('../../framework');
const endpoints = require('../config/endpoints');

class UserService {
  create(userData) {
    return client.post(endpoints.user.create, userData);
  }
  
  getById(id) {
    return client.get(endpoints.user.getById(id));
  }
}

module.exports = new UserService();
```

### 4. 添加测试用例

```javascript
// test/specs/user.spec.js
const framework = require('../../framework');
const envConfig = require('../config/env');
const userService = require('../services/user.service');
const fixtures = require('../fixtures');

describe('User API 测试', function () {
  before(function ({ supertest }) {
    framework.init(supertest, envConfig);
  });

  it('创建用户', async function () {
    const newUser = fixtures.user.validUser();
    await userService.create(newUser).expect(200);
  });
});
```

## 框架 API

### client - HTTP 客户端

```javascript
const { client } = require('./framework');

// GET 请求
client.get('/endpoint', { query: { key: 'value' } });

// POST 请求
client.post('/endpoint', { name: 'test' });

// PUT 请求
client.put('/endpoint', { name: 'updated' });

// DELETE 请求
client.delete('/endpoint');
```

### auth - 认证模块

```javascript
const { auth } = require('./framework');

// Bearer Token
auth.setBearerToken('your-token');

// Basic Auth
auth.setBasicAuth('username', 'password');

// API Key
auth.setApiKey('your-key', 'X-API-Key');

// 清除认证
auth.clear();
```

### validator - 响应验证器

```javascript
const { validator } = require('./framework');

// 状态码验证
validator.status(response, 200);
validator.statusIn(response, [200, 201]);
validator.isSuccess(response);

// 响应体验证
validator.isJson(response);
validator.isArray(response);
validator.arrayNotEmpty(response);
validator.hasFields(response, ['id', 'name']);
validator.fieldEquals(response, 'status', 'active');

// Schema 验证
validator.matchesSchema(response, {
  id: 'number',
  name: 'string'
});
```

### logger - 日志记录

```javascript
const { logger } = require('./framework');

logger.info('信息日志');
logger.success('成功日志');
logger.warn('警告日志');
logger.error(new Error('错误'));
```

## 环境配置

### 使用环境变量

```bash
# .env 文件
TEST_ENV=staging
API_BASE_URL=https://api.example.com
LOG_ENABLED=true
LOG_LEVEL=debug
```

### 修改 env.js

```javascript
// test/config/env.js
module.exports = {
  environments: {
    dev: {
      baseUrl: 'https://dev-api.example.com'
    },
    staging: {
      baseUrl: 'https://staging-api.example.com'
    },
    prod: {
      baseUrl: 'https://api.example.com'
    }
  }
};
```

## 依赖

| 依赖包 | 版本 | 说明 |
|-------|------|------|
| `nightwatch` | ^3.15.0 | 测试框架 |
| `@nightwatch/apitesting` | ^3.1.4 | API 测试插件 |

## License

ISC
