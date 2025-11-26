// 1. 找到那个按钮
// document 就是指当前的网页，getElementById 就是通过 ID 抓取元素
const button = document.getElementById('myBtn');

// 2. 给按钮装上“耳朵”（监听器）
// 'click' 意思是监听“点击”这个动作
button.addEventListener('click', function() {
    
    // 3. 这是点击后要执行的代码
    
    // 弹出一个系统对话框
    alert('嘿！你点击了我！JS 代码运行成功！');

    // 甚至可以修改网页内容（把按钮颜色变红，文字变了）
    button.textContent = '我被点过了';
    button.style.backgroundColor = '#ff4757';
});