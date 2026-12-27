(function (w) {
  'use strict'; w.BNL = w.BNL || {};
  w.BNL.escapeHtml = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); };
  w.BNL.money = function(n){ return new Intl.NumberFormat('vi-VN').format(Math.round(Number(n)||0))+'đ'; };
  w.BNL.id = function(prefix){ return prefix+'-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-'+Math.random().toString(36).slice(2,6).toUpperCase(); };
  w.BNL.maskPhone = function(s){ s=String(s||''); return s.length<7 ? '••••••••••' : s.slice(0,3)+'****'+s.slice(-3); };
  w.BNL.maskAddress = function(s){ s=String(s||''); return s.length<5 ? '••••••' : s.slice(0,4)+'••••••'; };
  w.BNL.validate = { name:function(s){return String(s||'').trim().length>=2;}, phone:function(s){return /^0\d{9}$/.test(String(s||'').replace(/[\s.-]/g,''));}, address:function(s){return String(s||'').trim().length>=8;} };
})(window);
