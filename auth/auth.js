var sha256 = (function() {
  var _rotl = function(n, b) { return (n << b) | (n >>> (32 - b)); };
  var _rotr = function(n, b) { return (n >>> b) | (n << (32 - b)); };
  var _sha = function(msg) {
    var K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    var h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    var h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    var msg = unescape(encodeURIComponent(msg));
    var msgBytes = [];
    for (var i = 0; i < msg.length; i++) msgBytes.push(msg.charCodeAt(i));
    msgBytes.push(0x80);
    while (msgBytes.length % 64 !== 56) msgBytes.push(0);
    var totalBits = msg.length * 8;
    for (var i = 0; i < 8; i++) msgBytes.push(Math.floor(totalBits / Math.pow(256, 7 - i)) & 0xff);
    for (var ci = 0; ci < msgBytes.length; ci += 64) {
      var w = new Array(64);
      for (var i = 0; i < 16; i++) w[i] = (msgBytes[ci + i * 4] << 24) | (msgBytes[ci + i * 4 + 1] << 16) | (msgBytes[ci + i * 4 + 2] << 8) | msgBytes[ci + i * 4 + 3];
      for (var i = 16; i < 64; i++) {
        var s0 = _rotr(w[i - 15], 7) ^ _rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        var s1 = _rotr(w[i - 2], 17) ^ _rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      var a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, hh = h7;
      for (var i = 0; i < 64; i++) {
        var S1 = _rotr(e, 6) ^ _rotr(e, 11) ^ _rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var temp1 = (hh + S1 + ch + K[i] + w[i]) | 0;
        var S0 = _rotr(a, 2) ^ _rotr(a, 13) ^ _rotr(a, 22);
        var maj = (a & b) | (c & (a | b));
        var temp2 = (S0 + maj) | 0;
        hh = g; g = f; f = e; e = (d + temp1) | 0; d = c; c = b; b = a; a = (temp1 + temp2) | 0;
      }
      h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0;
      h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + hh) | 0;
    }
    return _hex(h0) + _hex(h1) + _hex(h2) + _hex(h3) + _hex(h4) + _hex(h5) + _hex(h6) + _hex(h7);
  };
  var _hex = function(n) {
    var s = (n >>> 0).toString(16);
    return '00000000'.slice(s.length) + s;
  };
  return _sha;
})();

var USERS_KEY = 'baizhan_users';
var SESSION_KEY = 'baizhan_session';

function getUsers() { return JSON.parse(localStorage.getItem(USERS_KEY) || '{}'); }
function saveUsers(u) { localStorage.setItem(USERS_KEY, JSON.stringify(u)); }

function register(username, password) {
  var users = getUsers();
  if (users[username]) return { ok: false, msg: '用户名已存在' };
  if (!username || !password) return { ok: false, msg: '用户名和密码不能为空' };
  if (username.length < 2) return { ok: false, msg: '用户名至少 2 个字符' };
  if (password.length < 4) return { ok: false, msg: '密码至少 4 个字符' };
  users[username] = { hash: sha256(password), created: Date.now() };
  saveUsers(users);
  return { ok: true, msg: '注册成功，请登录' };
}

function login(username, password) {
  var users = getUsers();
  var user = users[username];
  if (!user) return { ok: false, msg: '用户名或密码错误' };
  if (user.hash !== sha256(password)) return { ok: false, msg: '用户名或密码错误' };
  localStorage.setItem(SESSION_KEY, username);
  return { ok: true, msg: '登录成功' };
}

function logout() { localStorage.removeItem(SESSION_KEY); window.location.href = 'index.html'; }
function getSession() { return localStorage.getItem(SESSION_KEY); }
function isLoggedIn() { return !!getSession(); }
function getCurrentUser() { return getSession(); }

function requireAuth() { if (!isLoggedIn()) { window.location.href = 'login.html'; } }

function initNav() {
  var nav = document.getElementById('auth-links');
  if (!nav) return;
  var user = getCurrentUser();
  if (user) {
    nav.innerHTML =
      '<span class="login-link" style="font-size:14px">👤 ' + user + '</span> ' +
      '<a href="dashboard.html" style="color:#3b82f6;margin-left:16px;text-decoration:none">个人中心</a> ' +
      '<a href="javascript:void(0)" onclick="logout()" style="color:#ef4444;margin-left:16px;text-decoration:none">退出</a>';
  } else {
    nav.innerHTML =
      '<a href="login.html" class="login-link" style="margin-right:16px">登录</a> ' +
      '<a href="register.html" style="color:#3b82f6;text-decoration:none">注册</a>';
  }
}
