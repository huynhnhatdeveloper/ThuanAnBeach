// Đăng ký / đăng nhập bản DEMO: tài khoản chỉ lưu trên trình duyệt này.
const form = document.getElementById("auth-form");
const msg = document.getElementById("auth-msg");

// Băm mật khẩu để không lưu mật khẩu dạng chữ thường
async function hash(text) {
  const data = new TextEncoder().encode(text);
  const buffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, "0")).join("");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  msg.textContent = "";
  const username = document.getElementById("username").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  try {
    // Object.create(null) để các tên như "constructor" không bị nhầm là đã tồn tại
    const users = Object.assign(Object.create(null), JSON.parse(localStorage.getItem("thuanan-users")));
    const hashed = await hash(username + ":" + password);

    if (form.dataset.mode === "register") {
      if (username.length < 3) { msg.textContent = "Tên đăng nhập cần ít nhất 3 ký tự."; return; }
      if (users[username]) { msg.textContent = "Tên đăng nhập đã tồn tại."; return; }
      if (password !== document.getElementById("confirm").value) { msg.textContent = "Mật khẩu nhập lại không khớp."; return; }
      users[username] = hashed;
      localStorage.setItem("thuanan-users", JSON.stringify(users));
    } else if (users[username] !== hashed) {
      msg.textContent = "Sai tên đăng nhập hoặc mật khẩu.";
      return;
    }
    localStorage.setItem("thuanan-user", username);
    location.href = "index.html#binh-luan";
  } catch (e) {
    msg.textContent = "Trình duyệt không cho lưu dữ liệu. Hãy thử Chrome hoặc Edge.";
  }
});

// Nút hiện / ẩn mật khẩu
document.querySelectorAll(".eye").forEach((button) => {
  button.onclick = () => {
    const input = document.getElementById(button.dataset.for);
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.textContent = show ? "🙈" : "👁";
    button.setAttribute("aria-label", show ? "Ẩn mật khẩu" : "Hiện mật khẩu");
  };
});
