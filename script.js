// 平滑滚动功能
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        // 阻止默认跳转行为
        e.preventDefault();
        
        // 获取目标区域的ID并找到对应元素
        const targetElement = document.querySelector(this.getAttribute('href'));
        
        // 平滑滚动到目标元素
        window.scrollTo({
            top: targetElement.offsetTop - 70, // 减去导航栏高度
            behavior: 'smooth'
        });
    });
});

// 寄语提交功能
// 获取DOM元素
const messageInput = document.getElementById('message-input');
const submitBtn = document.getElementById('submit-btn');
const messageList = document.getElementById('message-list');


submitBtn.addEventListener('click', function() {
    const messageText = messageInput.value.trim();
    // 检查是否输入了内容
    if (messageText === '') {
        alert('请输入你的心声再提交哦！');
        return;
    }
    
    // 获取当前日期
    const today = new Date();
    const date = today.toLocaleDateString();
    
    // 创建新的寄语元素
    const newMessage = document.createElement('div');
    newMessage.className = 'message-item';
    newMessage.innerHTML = `
        <p>${messageText}</p>
        <p class="message-time">${date}</p>
    `;
    
    // 添加到列表的最前面
    messageList.insertBefore(newMessage, messageList.firstChild);
    
    // 清空输入框
    messageInput.value = '';
    
    // 提示成功
    alert('你的微光已被分享！');
});
