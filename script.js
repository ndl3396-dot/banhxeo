// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form Submission Handling
document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent standard form submission
    
    // Get form values
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const time = document.getElementById('time').value;
    const dish = document.getElementById('dish').value;
    const notes = document.getElementById('notes').value;
    
    // Log to console as requested
    console.log('--- ĐƠN ĐẶT HÀNG MỚI ---');
    console.log(`Tên: ${name}`);
    console.log(`SĐT: ${phone}`);
    console.log(`Giờ đến: ${time}`);
    console.log(`Món: ${dish}`);
    console.log(`Ghi chú: ${notes}`);
    
    // Show alert
    alert(`Đơn đã gửi! Cảm ơn anh/chị ${name} đã đặt bàn.\nQuán sẽ chuẩn bị sẵn ${dish !== "" && dish !== "Khác" ? dish : 'món ăn'} vào lúc ${time}.`);
    
    // Reset form
    this.reset();
});
