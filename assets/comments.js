// Bình luận và đánh giá. Dữ liệu lưu trong localStorage của trình duyệt đang dùng,
// nên người ở máy khác KHÔNG thấy được (muốn dùng chung phải có máy chủ).
const KEY = "thuanan-comments";
const form = document.getElementById("cmt-form");
const list = document.getElementById("cmt-list");
const summary = document.getElementById("summary");

// Người đang đăng nhập (do auth.js lưu)
let user = null;
try { user = localStorage.getItem("thuanan-user"); } catch (e) {}

if (user) {
  form.hidden = false;
  document.getElementById("login-hint").hidden = true;
  document.getElementById("cmt-user").textContent = user;
  const link = document.getElementById("nav-auth");
  link.textContent = `Đăng xuất (${user})`;
  link.href = "#";
  link.onclick = (event) => {
    event.preventDefault();
    localStorage.removeItem("thuanan-user");
    location.reload();
  };
}

let comments = [];
try { comments = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(comments)); } catch (e) {}
}

// Tạo thẻ bằng textContent để người dùng không chèn được mã HTML
function make(tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  return el;
}

function render() {
  list.textContent = "";
  comments.forEach((c, index) => {
    const li = document.createElement("li");
    const stars = "★".repeat(c.star) + "☆".repeat(5 - c.star);
    const del = make("button", "Xóa");
    del.type = "button";
    del.onclick = () => { comments.splice(index, 1); save(); render(); };
    li.append(make("strong", c.name), make("span", `${stars} (${c.star}/5)`, "rate"),
              make("p", c.text), make("small", c.date));
    // chỉ chủ bình luận mới thấy nút Xóa
    if (user && c.name === user) li.append(make("small", " · "), del);
    list.append(li);
  });

  if (comments.length === 0) {
    summary.textContent = "Chưa có đánh giá nào.";
    return;
  }
  const total = comments.reduce((sum, c) => sum + c.star, 0);
  summary.textContent = `Điểm trung bình: ${(total / comments.length).toFixed(1)}/5 (${comments.length} lượt đánh giá)`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = user;
  const text = document.getElementById("cmt-text").value.trim();
  if (!name || !text) return;
  const star = Number(form.querySelector("input[name=star]:checked").value);
  comments.unshift({ name, text, star, date: new Date().toLocaleDateString("vi-VN") });
  save();
  form.reset();
  render();
});

render();
