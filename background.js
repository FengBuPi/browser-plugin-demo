// 后台服务工作者脚本
chrome.runtime.onInstalled.addListener(function () {
  console.log('简单浏览器插件已安装');

  // 设置默认配置
  chrome.storage.local.set({
    pluginEnabled: true,
    lastUsed: new Date().toISOString()
  });
});

// 监听标签页更新
chrome.tabs.onUpdated.addListener(function (tabId, changeInfo, tab) {
  if (changeInfo.status === 'complete' && tab.url) {
    console.log('页面加载完成:', tab.url);
  }
});

// 监听插件图标点击
chrome.action.onClicked.addListener(function (tab) {
  // 如果用户直接点击插件图标（而不是弹出窗口），可以在这里添加逻辑
  console.log('插件图标被点击，当前标签页:', tab.id);
});

// 处理来自内容脚本的消息
chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
  if (request.type === 'log') {
    console.log('来自内容脚本的日志:', request.message);
    sendResponse({ success: true });
  }
  return true;
});
