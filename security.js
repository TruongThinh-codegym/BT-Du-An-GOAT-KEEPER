// Yêu cầu nhập mã nhân viên
let employeeCode = prompt("Vui lòng nhập Mã nhân viên:");

// Kiểm tra nếu người dùng bấm Cancel hoặc để trống
if (employeeCode === null || employeeCode.trim() === "") {
  alert("Truy cập bị từ chối");
} else {
  // Xác nhận đăng nhập
  let confirmLogin = confirm(
    `Bạn có chắc chắn muốn sử dụng mã ${employeeCode} để đăng nhập không?`,
  );

  // Kiểm tra kết quả confirm
  if (confirmLogin) {
    alert("Truy cập thành công!");
  } else {
    alert("Hủy đăng nhập");
  }
}
