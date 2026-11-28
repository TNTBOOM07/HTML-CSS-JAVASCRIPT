// Câu 1: Sử dụng alert()
function thongBao() {
    alert("Chào mừng bạn đến với trang quản lý sinh viên!");
}

// Câu 2: Sử dụng confirm()
function xoaSinhVien() {
    let ketQua = confirm(
        "Bạn có chắc chắn muốn xóa sinh viên này không?"
    );

    if (ketQua == true) {
        alert("Đã xóa sinh viên!");

        // Xóa dòng sinh viên cuối cùng trong bảng
        let bang = document.getElementById("danhSach");

        if (bang.rows.length > 0) {
            bang.deleteRow(bang.rows.length - 1);
        }
    } else {
        alert("Bạn đã hủy thao tác!");
    }
}

// Câu 3: Sử dụng prompt()
function nhapSinhVien() {

    let maSV = prompt("Nhập mã sinh viên:");

    if (maSV == null || maSV.trim() == "") {
        alert("Mã sinh viên không hợp lệ!");
        return;
    }

    let hoTen = prompt("Nhập họ tên sinh viên:");

    if (hoTen == null || hoTen.trim() == "") {
        alert("Họ tên không hợp lệ!");
        return;
    }

    // Thêm phần nhập lớp / phòng học
    let phongHoc = prompt("Nhập lớp / phòng học:");

    if (phongHoc == null || phongHoc.trim() == "") {
        alert("Lớp / phòng học không hợp lệ!");
        return;
    }

    let diemTB = prompt("Nhập điểm trung bình:");

    if (diemTB == null || diemTB.trim() == "") {
        alert("Điểm trung bình không hợp lệ!");
        return;
    }

    diemTB = Number(diemTB);

    if (isNaN(diemTB) || diemTB < 0 || diemTB > 10) {
        alert("Điểm phải nằm trong khoảng từ 0 đến 10!");
        return;
    }

    // Hiển thị thông tin
    alert(
        "THÔNG TIN SINH VIÊN\n" +
        "Mã sinh viên: " + maSV + "\n" +
        "Họ tên: " + hoTen + "\n" +
        "Lớp / Phòng học: " + phongHoc + "\n" +
        "Điểm trung bình: " + diemTB.toFixed(1)
    );

    // Thêm sinh viên vào bảng
    let bang = document.getElementById("danhSach");

    let dong = bang.insertRow();

    dong.insertCell(0).innerHTML = bang.rows.length;
    dong.insertCell(1).innerHTML = maSV;
    dong.insertCell(2).innerHTML = hoTen;
    dong.insertCell(3).innerHTML = phongHoc;
    dong.insertCell(4).innerHTML = diemTB.toFixed(1);
}