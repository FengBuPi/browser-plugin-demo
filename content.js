// 内容脚本 - 在网页中运行
let originalBackgroundColor = '';

// 保存原始背景色
document.addEventListener('DOMContentLoaded', function() {
  originalBackgroundColor = document.body.style.backgroundColor || '';
});

// 监听来自弹出窗口的消息
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  switch(request.action) {
    case "changeColor":
      // 改变页面背景色
      document.body.style.backgroundColor = getRandomColor();
      sendResponse({success: true});
      break;
      
    case "getInfo":
      // 获取页面信息
      const pageInfo = {
        title: document.title,
        url: window.location.href,
        success: true
      };
      sendResponse(pageInfo);
      break;
      
    case "resetColor":
      // 重置页面背景色
      document.body.style.backgroundColor = originalBackgroundColor;
      sendResponse({success: true});
      break;
      
    default:
      sendResponse({success: false, error: "未知操作"});
  }
  
  return true; // 保持消息通道开放
});

// 生成随机颜色
function getRandomColor() {
  const colors = [
    '#ffeb3b', '#4caf50', '#2196f3', '#f44336', 
    '#9c27b0', '#ff9800', '#795548', '#607d8b'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

// 添加一个小的标识，表明插件正在运行
const pluginIndicator = document.createElement('div');
pluginIndicator.style.cssText = `
  position: fixed;
  top: 10px;
  right: 10px;
  background: #4285f4;
  color: white;
  padding: 5px 10px;
  border-radius: 15px;
  font-size: 12px;
  z-index: 10000;
  pointer-events: none;
  opacity: 0.8;
`;
pluginIndicator.textContent = '插件已加载';
document.body.appendChild(pluginIndicator);

// 3秒后隐藏标识
setTimeout(() => {
  pluginIndicator.style.opacity = '0';
  setTimeout(() => {
    if (pluginIndicator.parentNode) {
      pluginIndicator.parentNode.removeChild(pluginIndicator);
    }
  }, 500);
}, 3000);
