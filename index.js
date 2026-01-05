// BAI 1: IN RA MÀN HÌNH + PHÉP TÍNH
// In ra màn hình
console.log("Xin chào JavaScript");

// Khai báo biến
let a = 10;
let b = 5;

// Phép toán
let tong = a + b;
let hieu = a - b;
let tich = a * b;
let thuong = a / b;

console.log("Tổng:", tong);
console.log("Hiệu:", hieu);
console.log("Tích:", tich);
console.log("Thương:", thuong);

const prompt = require("prompt-sync")();

// BÀI 2: NHẬP DỮ LIỆU TỪ BÀN PHÍM
let ten = prompt("Nhập tên của bạn: ");
let tuoi = prompt("Nhập tuổi của bạn: ");

console.log("Xin chào", ten);
console.log("Tuổi của bạn là", tuoi);


//BÀI 3: KIỂM TRA CHẲN LẺ
let n = parseInt(prompt("Nhập số n: "));

if (n % 2 === 0) {
    console.log(n, "là số chẵn");
} else {
    console.log(n, "là số lẻ");
}

//BÀI 4: VÒNG LẶP FOR
for (let i = 1; i <= 5; i++) {
    console.log("Lần lặp:", i);
}
