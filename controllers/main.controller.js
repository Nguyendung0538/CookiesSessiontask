module.exports.home = (req, res) => {
  // Lấy theme từ cookie (hoặc mặc định 'light')
  const theme = req.cookies.theme || 'light';

  res.send(`
    <html>
      <head><title>Trang chủ</title></head>
      <body style="background-color: ${theme === 'dark' ? '#333' : '#fff'}; color: ${theme === 'dark' ? '#fff' : '#000'}; font-family: sans-serif; padding: 20px;">
        <p>
          <a href="/set-theme/light"><button>Light Theme</button></a> |
          <a href="/set-theme/dark"><button>Dark Theme</button></a>
        </p>
        <hr />
        <p>
          <a href="/login">>> Trang Đăng nhập</a> <br/><br/>
          <a href="/profile">>> Xem Trang cá nhân (Yêu cầu đăng nhập)</a> <br/><br/>
          <a href="/logout">>> Đăng xuất</a>
        </p>
      </body>
    </html>
  `);
};

module.exports.setTheme = (req, res) => {
  const { theme } = req.params;

  // Chỉ chấp nhận light và dark
  if (['light', 'dark'].includes(theme)) {
    // Lưu vào cookie với maxAge
    res.cookie('theme', theme, { maxAge: 1000 * 60 * 60 * 24 * 30 }); // sống 30 ngày
    res.send(`
      <p>Đã đổi theme thành ${theme} thành công.</p>
      <a href="/">Quay lại trang chủ</a>
    `);
  } else {
    res.status(400).send('Theme không hợp lệ. Chỉ chấp nhận light hoặc dark. <a href="/">Quay lại</a>');
  }
};

module.exports.getLogin = (req, res) => {
  // Nếu đã đăng nhập thì tự chuyển về profile
  if (req.session.username) {
    return res.redirect('/profile');
  }

  res.send(`
    <html>
    <head><title>Đăng nhập</title></head>
    <body style="font-family: sans-serif; padding: 20px;">
      <h2>Đăng nhập Hệ thống</h2>
      <form action="/login" method="POST">
        <label>Username:</label><br/>
        <input type="text" name="username" required /><br/><br/>
        <button type="submit">Login</button>
      </form>
      <br/>
      <a href="/">Quay lại trang chủ</a>
    </body>
    </html>
  `);
};

module.exports.postLogin = (req, res) => {
  const { username } = req.body;

  if (username) {
    // Lưu username vào session
    req.session.username = username;
    // Lưu loginTime
    req.session.loginTime = new Date().toLocaleString('vi-VN');
    // Khởi tạo bộ đếm truy cập /profile trong phiên
    req.session.viewCount = 0;

    res.redirect('/profile');
  } else {
    res.status(400).send('Vui lòng nhập username. <a href="/login">Thử lại</a>');
  }
};

module.exports.profile = (req, res) => {
  // Kiểm tra trạng thái đăng nhập
  if (!req.session.username) {
    return res.status(401).send('Bạn chưa đăng nhập. <a href="/login">Đăng nhập tại đây</a>');
  }

  // Tăng bộ đếm cho phiên hiện tại
  req.session.viewCount = (req.session.viewCount || 0) + 1;

  res.send(`
    <html>
    <head><title>Trang cá nhân</title></head>
    <body style="font-family: sans-serif; padding: 20px;">
      <h2>Thông tin cá nhân</h2>
      <div style="background: #f4f4f4; padding: 15px; border-radius: 5px; color: #000;">
        <p><strong>Username:</strong> ${req.session.username}</p>
        <p><strong>Thời điểm đăng nhập:</strong> ${req.session.loginTime}</p>
        <p><strong>Số lần F5/truy cập trang profile trong phiên này:</strong> ${req.session.viewCount}</p>
      </div>
      <br/>
      <a href="/">Về trang chủ</a> | <a href="/logout">Đăng xuất</a>
    </body>
    </html>
  `);
};

module.exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send('Đã có lỗi xảy ra khi đăng xuất.');
    }
    // Xóa session cookie phía client (mặc định của express-session là connect.sid)
    res.clearCookie('connect.sid');
    res.send('Đăng xuất thành công và đã xóa Session. <a href="/">Trở về trang chủ</a>');
  });
};
