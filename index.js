const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const routes = require('./routes/index.route');

const app = express();
const PORT = 3000;

// Cấu hình để parse form data và JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Cấu hình Cookie Parser
app.use(cookieParser());

// Cấu hình Session
app.use(session({
  secret: 'my-super-secret-key', // Secret để ký session ID cookie
  resave: false,                 // Không lưu lại session nếu không có thay đổi
  saveUninitialized: true,       // Ghi session mới ngay cả khi chưa có dữ liệu
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // Thời gian sống của session (ví dụ 1 ngày)
}));

// Gắn các đường dẫn từ router
app.use('/', routes);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
