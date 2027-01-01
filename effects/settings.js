// Tắt từng lớp bằng false hoặc đặt số lượng bằng 0. Sửa xong tải lại index.html.
const fx = {
  waveHeight: 1,      // Biên độ chung của sóng, thuyền và đèn
  wavePeriod: 5.8,    // Số giây cho một nhịp sóng
  lotusSpeed: 0.011,  // Tốc độ trôi đèn tự sinh theo chiều rộng sông
  riverFPS: 30,       // Giới hạn vẽ riêng vùng nước
  goatAngle: 8,       // Góc ngẩng tối đa (độ), 0 = đứng yên
  goatPeriod: 8.5,    // Số giây mỗi chu kỳ ngẩng đầu
  boatDrift: 1,       // Biên độ trôi, 0 = đứng yên
  boatPeriod: 30,     // Số giây một lượt đi và về
  drum: true,         // Hoạ tiết trống đồng trong màn chào
  lotusGlow: .38,     // Cường độ quầng sáng và bóng đèn trên nước (0 đến 1)
  windStrength: 1,    // Gió trên cành và ven bờ, 0 để tắt
  birdCount: 6,       // Số chim Lạc
  craneStars: 8,      // Sao mỗi giây cho mỗi hạc bay lên (0–14)
  starFall: 1,        // Tốc độ rơi, thử 0.7 nếu muốn chậm hơn
  flightSeconds: 30,  // Độ dài mỗi chu kỳ
  lotusCount: 2,      // Hoa đăng tự trôi
  water: true,        // Gợn nước và thả đèn khi chạm
  moon: true,         // Ánh trăng, ánh đèn lồng
  petals: 8,          // Cánh đào bay chéo
  stars: 54,
  fireworks: true,    // Pháo hoa và pháo hình hoa đào
  interval: 3.6,      // Khoảng cách giữa hai loạt pháo
  speed: 1            // Nhịp chung của cảnh nền
};
