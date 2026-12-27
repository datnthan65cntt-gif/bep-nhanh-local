(function (w) {
  'use strict';
  w.BNL = w.BNL || {};
  w.BNL.CONFIG = {
    brand: 'Bếp Nhanh Local', slogan: 'Đặt nhanh 30 giây – Nóng giòn tận cửa',
    shop: '12 Đường Hoa Sữa, Phường Bình An', radiusKm: 5, openHours: '09:00 – 22:00',
    hotline: '0900000000', zaloUrl: 'https://zalo.me/', messengerUrl: 'https://m.me/',
    freeShipThreshold: 120000,
    zones: [
      { id: 'binh-an', name: 'Phường Bình An', fee: 12000, eta: '20–30 phút' },
      { id: 'an-phu', name: 'Phường An Phú', fee: 15000, eta: '25–35 phút' },
      { id: 'thao-dien', name: 'Phường Thảo Điền', fee: 18000, eta: '30–40 phút' },
      { id: 'cat-lai', name: 'Phường Cát Lái', fee: 20000, eta: '35–45 phút' }
    ],
    bank: { name: 'Ngân hàng Demo', account: '0123456789', holder: 'BEP NHANH LOCAL', minutes: 15 },
    coupons: [
      { code: 'FREESHIP', min: 120000, type: 'ship', value: 0, description: 'Miễn phí giao hàng cho đơn từ 120.000đ' },
      { code: 'GIAM20K', min: 100000, type: 'fixed', value: 20000, description: 'Giảm 20.000đ cho đơn từ 100.000đ' },
      { code: 'COMBO15', min: 150000, type: 'percent', value: 15, description: 'Giảm 15% tối đa 35.000đ cho đơn từ 150.000đ' }
    ]
  };
})(window);
