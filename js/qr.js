(function(w){'use strict';w.BNL=w.BNL||{};
  w.BNL.renderQR=function(canvas,payload){
    if(!canvas) return false;
    var ctx=canvas.getContext && canvas.getContext('2d'); if(!ctx) return false;
    canvas.width=240; canvas.height=240; ctx.fillStyle='#fff';ctx.fillRect(0,0,240,240);
    ctx.fillStyle='#57534e';ctx.font='600 14px system-ui';ctx.textAlign='center';ctx.fillText('QR demo cần thư viện ngoài',120,106);
    ctx.font='12px system-ui';ctx.fillText('Thông tin chuyển khoản bên dưới',120,132);
    canvas.dataset.payload=payload; return false;
  };
})(window);
