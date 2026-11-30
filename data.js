const LEVELS=['Dễ','Trung bình','Khá','Khó'];
const CHAPTERS=[
{t:'Làm quen Java và cú pháp cơ bản',d:'JDK, JVM, biến, kiểu dữ liệu, nhập xuất.',
 lec:[
 {h:'1.1 Java là gì?',p:'Java là ngôn ngữ lập trình hướng đối tượng, chạy trên máy ảo JVM nên mã nguồn viết một lần có thể chạy trên nhiều hệ điều hành. Mã .java được trình biên dịch javac dịch thành bytecode (.class), sau đó JVM thực thi. Cần cài JDK để biên dịch và chạy.'},
 {h:'1.2 Cấu trúc một chương trình',p:'Mỗi chương trình có ít nhất một lớp (class), điểm bắt đầu chạy là phương thức main.',code:'public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println("Xin chao Java!");\n    }\n}'},
 {h:'1.3 Kiểu dữ liệu và biến',p:'Kiểu nguyên: byte, short, int, long. Kiểu thực: float, double. Ngoài ra có char, boolean và String (chuỗi). Biến phải khai báo kiểu trước khi dùng.',code:'int tuoi = 20;\ndouble diem = 8.5;\nboolean dau = true;\nString ten = "An";'},
 {h:'1.4 Nhập xuất dữ liệu',p:'Dùng System.out.println để in ra màn hình và lớp Scanner để đọc dữ liệu từ bàn phím.',code:'Scanner sc = new Scanner(System.in);\nint n = sc.nextInt();\nSystem.out.println("n = " + n);'}],
 ex:[
 {l:0,q:'In ra dòng chữ "Xin chao Java".',a:'public class Bai1 {\n    public static void main(String[] args) {\n        System.out.println("Xin chao Java");\n    }\n}'},
 {l:1,q:'Nhập chiều dài và chiều rộng, tính chu vi và diện tích hình chữ nhật.',a:'Scanner sc = new Scanner(System.in);\ndouble d = sc.nextDouble(), r = sc.nextDouble();\nSystem.out.println("Chu vi: " + 2 * (d + r));\nSystem.out.println("Dien tich: " + d * r);'},
 {l:2,q:'Nhập số giây, đổi ra dạng giờ:phút:giây.',a:'int s = new Scanner(System.in).nextInt();\nint gio = s / 3600, phut = s % 3600 / 60, giay = s % 60;\nSystem.out.println(gio + ":" + phut + ":" + giay);'},
 {l:3,q:'Nhập số nguyên dương n, tính tổng các chữ số của n.',a:'int n = new Scanner(System.in).nextInt(), tong = 0;\nwhile (n > 0) {\n    tong += n % 10;\n    n /= 10;\n}\nSystem.out.println(tong);'}]},
{t:'Cấu trúc điều khiển',d:'if, switch, for, while, break, continue.',
 lec:[
 {h:'2.1 Rẽ nhánh if - else',p:'Câu lệnh if thực hiện khối lệnh khi điều kiện đúng, else xử lý trường hợp còn lại. Có thể lồng nhiều else if.',code:'if (diem >= 8) xep = "Gioi";\nelse if (diem >= 6.5) xep = "Kha";\nelse xep = "Trung binh";'},
 {h:'2.2 switch',p:'switch chọn nhánh theo giá trị của biến. Nhớ dùng break để không chạy tiếp sang nhánh sau.',code:'switch (thu) {\n    case 2: System.out.println("Thu hai"); break;\n    default: System.out.println("Khac");\n}'},
 {h:'2.3 Vòng lặp',p:'for dùng khi biết trước số lần lặp, while và do-while dùng khi lặp theo điều kiện. break thoát vòng lặp, continue bỏ qua lần lặp hiện tại.',code:'for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}'}],
 ex:[
 {l:0,q:'Viết phương thức kiểm tra số nguyên n là chẵn hay lẻ.',a:'static boolean laChan(int n) {\n    return n % 2 == 0;\n}'},
 {l:1,q:'Kiểm tra một số nguyên n có phải số nguyên tố không.',a:'static boolean laSoNguyenTo(int n) {\n    if (n < 2) return false;\n    for (int i = 2; i * i <= n; i++)\n        if (n % i == 0) return false;\n    return true;\n}'},
 {l:2,q:'Tìm ước chung lớn nhất của hai số nguyên dương a và b.',a:'static int ucln(int a, int b) {\n    while (b != 0) {\n        int r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}'},
 {l:3,q:'Kiểm tra n có phải số hoàn hảo không (tổng các ước nhỏ hơn n bằng n).',a:'static boolean laSoHoanHao(int n) {\n    int tong = 0;\n    for (int i = 1; i < n; i++)\n        if (n % i == 0) tong += i;\n    return n > 1 && tong == n;\n}'}]},
{t:'Mảng và chuỗi',d:'Mảng một chiều, duyệt mảng, String và các phương thức.',
 lec:[
 {h:'3.1 Mảng một chiều',p:'Mảng lưu nhiều phần tử cùng kiểu, chỉ số bắt đầu từ 0, độ dài lấy bằng thuộc tính length.',code:'int[] a = {4, 8, 1};\nint[] b = new int[5];\nfor (int x : a) System.out.println(x);'},
 {h:'3.2 Chuỗi String',p:'String là đối tượng bất biến. Các phương thức hay dùng: length(), charAt(i), substring(a, b), indexOf(c), toUpperCase(), equals(s). Dùng equals để so sánh nội dung, không dùng ==.',code:'String s = "Java";\nSystem.out.println(s.length());      // 4\nSystem.out.println(s.charAt(0));     // J'},
 {h:'3.3 Duyệt và xử lý',p:'Hầu hết bài toán trên mảng và chuỗi đều dựa vào vòng for duyệt từng phần tử, kết hợp biến phụ để tính tổng, tìm max, đếm hoặc đảo ngược.'}],
 ex:[
 {l:0,q:'Tính tổng các phần tử của mảng số nguyên.',a:'static int tong(int[] a) {\n    int s = 0;\n    for (int x : a) s += x;\n    return s;\n}'},
 {l:1,q:'Tìm phần tử lớn nhất của mảng.',a:'static int max(int[] a) {\n    int m = a[0];\n    for (int i = 1; i < a.length; i++)\n        if (a[i] > m) m = a[i];\n    return m;\n}'},
 {l:2,q:'Đảo ngược một chuỗi.',a:'static String daoChuoi(String s) {\n    String r = "";\n    for (int i = s.length() - 1; i >= 0; i--)\n        r += s.charAt(i);\n    return r;\n}'},
 {l:3,q:'Sắp xếp mảng tăng dần bằng thuật toán nổi bọt, trả về mảng đã sắp xếp.',a:'static int[] sapXep(int[] a) {\n    for (int i = 0; i < a.length - 1; i++)\n        for (int j = 0; j < a.length - 1 - i; j++)\n            if (a[j] > a[j + 1]) {\n                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;\n            }\n    return a;\n}'}]},
{t:'Lập trình hướng đối tượng',d:'Lớp, đối tượng, kế thừa, đa hình, interface.',
 lec:[
 {h:'4.1 Lớp và đối tượng',p:'Lớp (class) là khuôn mẫu gồm thuộc tính và phương thức, đối tượng là thể hiện cụ thể của lớp, tạo bằng từ khóa new. Hàm tạo (constructor) khởi tạo giá trị ban đầu.',code:'class SinhVien {\n    private String ten;\n    SinhVien(String ten) { this.ten = ten; }\n    String getTen() { return ten; }\n}\nSinhVien sv = new SinhVien("An");'},
 {h:'4.2 Đóng gói',p:'Khai báo thuộc tính private và truy cập qua getter/setter để bảo vệ dữ liệu.'},
 {h:'4.3 Kế thừa và đa hình',p:'Lớp con kế thừa lớp cha bằng extends, có thể ghi đè (override) phương thức. Biến kiểu lớp cha có thể trỏ tới đối tượng lớp con, đó là đa hình.',code:'class DongVat { void keu() { } }\nclass Cho extends DongVat {\n    @Override void keu() { System.out.println("Gau gau"); }\n}'},
 {h:'4.4 Interface',p:'Interface định nghĩa tập phương thức mà lớp cài đặt (implements) phải có, giúp tách rời thiết kế khỏi cài đặt.'}],
 ex:[
 {l:0,q:'Tạo lớp SinhVien có thuộc tính ten, mssv và phương thức in thông tin.',a:'class SinhVien {\n    String ten, mssv;\n    void inThongTin() {\n        System.out.println(mssv + " - " + ten);\n    }\n}'},
 {l:1,q:'Bổ sung hàm tạo và getter/setter cho lớp SinhVien (thuộc tính private).',a:'class SinhVien {\n    private String ten;\n    SinhVien(String ten) { this.ten = ten; }\n    String getTen() { return ten; }\n    void setTen(String ten) { this.ten = ten; }\n}'},
 {l:2,q:'Tạo lớp cha HinhHoc có phương thức dienTich(), hai lớp con HinhTron và HinhChuNhat ghi đè phương thức này.',a:'class HinhHoc { double dienTich() { return 0; } }\nclass HinhTron extends HinhHoc {\n    double r;\n    HinhTron(double r) { this.r = r; }\n    @Override double dienTich() { return Math.PI * r * r; }\n}\nclass HinhChuNhat extends HinhHoc {\n    double d, c;\n    HinhChuNhat(double d, double c) { this.d = d; this.c = c; }\n    @Override double dienTich() { return d * c; }\n}'},
 {l:3,q:'Dùng interface Shape và danh sách ArrayList<Shape> để tính tổng diện tích nhiều hình (đa hình).',a:'interface Shape { double area(); }\nclass Sq implements Shape {\n    double a;\n    Sq(double a) { this.a = a; }\n    public double area() { return a * a; }\n}\nstatic double tong(ArrayList<Shape> ds) {\n    double s = 0;\n    for (Shape h : ds) s += h.area();\n    return s;\n}'}]}
];
function renderNav(on){
 const l=[['index.html','Trang chủ']].concat(CHAPTERS.map((c,i)=>['chuong.html?c='+(i+1),'Chương '+(i+1)])).concat([['thuchanh.html','Thực hành']]);
 document.querySelector('header').innerHTML='<div class="bar"><a class="brand" href="index.html">Lập trình <b>Java</b></a><nav>'+l.map(x=>'<a href="'+x[0]+'"'+(x[1]===on?' class="on"':'')+'>'+x[1]+'</a>').join('')+'</nav></div>';
}
