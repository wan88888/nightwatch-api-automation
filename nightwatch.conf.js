// Nightwatch.js Configuration
// https://nightwatchjs.org/gettingstarted/configuration/

module.exports = {
  // 测试文件目录
  src_folders: ['test/specs'],

  // 插件配置
  plugins: ['@nightwatch/apitesting'],

  // 全局配置文件
  globals_path: './globals.js',

  // 测试报告输出目录
  output_folder: 'tests_output',

  // 禁用输出框（CI 环境建议开启）
  disable_output_boxes: false,

  // 并行执行配置
  test_workers: {
    enabled: true,
    workers: 'auto'
  },

  // WebDriver 全局配置
  webdriver: {
    timeout_options: {
      timeout: 60000,
      retry_attempts: 3
    }
  },

  // 测试环境配置
  test_settings: {
    // 默认环境
    default: {
      disable_error_log: false,
      launch_url: 'http://localhost',
      
      // 全局超时配置
      globals: {
        waitForConditionTimeout: 10000,
        retryAssertionTimeout: 5000
      },

      // 截图配置
      screenshots: {
        enabled: true,
        path: 'tests_output/screenshots',
        on_failure: true,
        on_error: true
      },

      desiredCapabilities: {
        browserName: 'chrome'
      },

      webdriver: {
        start_process: true,
        server_path: ''
      }
    },

    // API 测试环境（无需浏览器）
    api_testing: {
      start_session: false,
      webdriver: {
        start_process: false
      },
      globals: {
        asyncHookTimeout: 30000
      }
    },

    // Chrome 浏览器环境
    chrome: {
      desiredCapabilities: {
        browserName: 'chrome',
        'goog:chromeOptions': {
          args: [
            '--disable-gpu',
            '--window-size=1920,1080'
          ]
        }
      },
      webdriver: {
        start_process: true,
        server_path: ''
      }
    },

    // Chrome Headless 环境（CI/CD 推荐）
    'chrome.headless': {
      desiredCapabilities: {
        browserName: 'chrome',
        'goog:chromeOptions': {
          args: [
            '--headless=new',
            '--no-sandbox',
            '--disable-gpu',
            '--disable-dev-shm-usage',
            '--window-size=1920,1080'
          ]
        }
      },
      webdriver: {
        start_process: true,
        server_path: ''
      }
    }
  }
};
