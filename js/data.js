(function (w) {
  'use strict'; w.BNL = w.BNL || {};
  w.BNL.CATEGORIES = ['Tất cả', 'Combo Tiết Kiệm', 'Gà Rán & Burger', 'Mì & Cơm', 'Đồ Ăn Vặt', 'Đồ Uống'];
  w.BNL.TOPPINGS = [{ id: 'cheese', name: 'Phô mai', price: 10000 }, { id: 'egg', name: 'Trứng ốp la', price: 8000 }, { id: 'fries', name: 'Khoai thêm', price: 12000 }];
  w.BNL.MENU = [
    ['combo-ga', 'Combo gà giòn vui vẻ', 'Combo Tiết Kiệm', 79000, 'Gà giòn, khoai và nước ngọt mát lạnh.', 15, ['Bán chạy'], false, '🍗'],
    ['combo-burger', 'Combo burger no nê', 'Combo Tiết Kiệm', 89000, 'Burger bò kèm khoai chiên vàng.', 18, ['Bán chạy'], false, '🍔'],
    ['combo-mi', 'Combo mì cay ấm bụng', 'Combo Tiết Kiệm', 75000, 'Mì cay thơm nóng cùng trà đào.', 15, [], true, '🍜'],
    ['ga-truyen-thong', 'Gà rán giòn truyền thống', 'Gà Rán & Burger', 45000, 'Lớp vỏ giòn rụm, thịt mềm mọng.', 12, ['Bán chạy'], false, '🍗'],
    ['ga-cay', 'Gà rán sốt cay', 'Gà Rán & Burger', 49000, 'Sốt cay ngọt đậm đà.', 14, [], true, '🌶️'],
    ['burger-bo', 'Burger bò phô mai', 'Gà Rán & Burger', 59000, 'Bò áp chảo, phô mai tan chảy.', 15, ['Bán chạy'], false, '🍔'],
    ['burger-ga', 'Burger gà giòn', 'Gà Rán & Burger', 52000, 'Gà giòn kẹp rau tươi và sốt nhà làm.', 13, [], false, '🍔'],
    ['mi-bo', 'Mì trộn bò sốt tiêu', 'Mì & Cơm', 65000, 'Mì dai trộn sốt tiêu thơm.', 15, [], false, '🍝'],
    ['mi-cay', 'Mì cay hải sản', 'Mì & Cơm', 69000, 'Tôm mực tươi trong nước dùng cay.', 17, ['Bán chạy'], true, '🍜'],
    ['com-ga', 'Cơm gà giòn sốt', 'Mì & Cơm', 59000, 'Cơm nóng, gà giòn và rau ăn kèm.', 15, [], false, '🍚'],
    ['com-bo', 'Cơm bò lúc lắc', 'Mì & Cơm', 79000, 'Bò mềm xào rau củ, cơm thơm.', 18, [], false, '🥘'],
    ['khoai', 'Khoai tây chiên', 'Đồ Ăn Vặt', 29000, 'Khoai vàng giòn, rắc muối nhẹ.', 8, [], false, '🍟'],
    ['xuc-xich', 'Xúc xích nướng', 'Đồ Ăn Vặt', 25000, 'Xúc xích nướng thơm, tương chấm.', 8, [], false, '🌭'],
    ['pho-mai-vien', 'Phô mai que (5 chiếc)', 'Đồ Ăn Vặt', 39000, 'Vỏ giòn, nhân phô mai kéo sợi.', 10, [], false, '🧀'],
    ['tra-dao', 'Trà đào cam sả', 'Đồ Uống', 35000, 'Trà thơm, đào ngọt dịu và cam.', 5, [], false, '🍑'],
    ['soda-chanh', 'Soda chanh mát lạnh', 'Đồ Uống', 30000, 'Chanh tươi, soda sủi bọt.', 5, [], false, '🍋'],
    ['tra-sua', 'Trà sữa trân châu', 'Đồ Uống', 39000, 'Trà sữa béo dịu với trân châu dai.', 5, ['Bán chạy'], false, '🧋'],
    ['nuoc-suoi', 'Nước suối', 'Đồ Uống', 20000, 'Chai nước suối mát lạnh.', 2, [], false, '💧']
  ].map(function (m) { return { id:m[0], name:m[1], category:m[2], price:m[3], description:m[4], minutes:m[5], tags:m[6], spicy:m[7], emoji:m[8], sizes:[{name:'Vừa', extra:0},{name:'Lớn', extra:12000}] }; });
  w.BNL.FAQ = ['Đơn hàng của tôi đang ở đâu?', 'Tôi đã chuyển QR nhưng chưa thấy xác nhận', 'Tôi muốn đổi địa chỉ/SĐT giao hàng', 'Bao lâu nhận được món?'];
})(window);
