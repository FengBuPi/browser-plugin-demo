// 弹出窗口的JavaScript逻辑
document.addEventListener('DOMContentLoaded', function () {
  const changeColorBtn = document.getElementById('changeColor');
  const getInfoBtn = document.getElementById('getInfo');
  const resetColorBtn = document.getElementById('resetColor');
  const statusDiv = document.getElementById('status');

  // 改变页面颜色
  changeColorBtn.addEventListener('click', function () {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      chrome.tabs.sendMessage(tabs[0].id, { action: "changeColor" }, function (response) {
        if (response && response.success) {
          statusDiv.textContent = "页面颜色已改变！";
          statusDiv.style.backgroundColor = "#d4edda";
          statusDiv.style.color = "#155724";
        }
      });
    });
  });

  // 获取页面信息
  getInfoBtn.addEventListener('click', function () {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      chrome.tabs.sendMessage(tabs[0].id, { action: "getInfo" }, function (response) {
        if (response && response.success) {
          statusDiv.textContent = `页面标题: ${response.title}, URL: ${response.url}`;
          statusDiv.style.backgroundColor = "#d1ecf1";
          statusDiv.style.color = "#0c5460";
        }
      });
    });
  });

  // 重置页面颜色
  resetColorBtn.addEventListener('click', function () {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      chrome.tabs.sendMessage(tabs[0].id, { action: "resetColor" }, function (response) {
        if (response && response.success) {
          statusDiv.textContent = "页面颜色已重置！";
          statusDiv.style.backgroundColor = "#f8d7da";
          statusDiv.style.color = "#721c24";
        }
      });
    });
  });
});
