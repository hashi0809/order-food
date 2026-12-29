function hienTomTat() {
  var gio = layGio();
  var html = "";
  for (var i = 0; i < gio.length; i++) {
    var mon = timMon(gio[i].id);
    html =
      html +
      mon.ten +
      " × " +
      gio[i].soLuong +
      " — " +
      mon.gia * gio[i].soLuong +
      "đ<br>";
  }
  if (gio.length === 0) {
    document.querySelector("#tom-tat").innerHTML = "Giỏ hàng đang trống.";
  } else {
    document.querySelector("#tom-tat").innerHTML =
      html + "<b>Tổng tiền: " + tongTien(gio) + "đ</b>";
  }
  document.querySelector("#nut-xac-nhan").disabled = gio.length === 0;
}
function kiemTraDienThoai(so) {
  if (so.length < 9 || so.length > 11) {
    return false;
  }
  for (var i = 0; i < so.length; i++) {
    if ("0123456789".indexOf(so[i]) === -1) {
      return false;
    }
  }
  return true;
}
document
  .querySelector("#form-dat-mon")
  .addEventListener("submit", function (suKien) {
    suKien.preventDefault();
    var ten = document.querySelector("#ho-ten").value.trim();
    var dienThoai = document.querySelector("#dien-thoai").value.trim();
    var diaChi = document.querySelector("#dia-chi").value.trim();
    var hopLe = true;
    if (ten.length < 2) {
      document.querySelector("#loi-ten").textContent = "Vui lòng nhập họ tên";
      hopLe = false;
    } else {
      document.querySelector("#loi-ten").textContent = "";
    }
    if (kiemTraDienThoai(dienThoai) === false) {
      document.querySelector("#loi-dien-thoai").textContent =
        "Số điện thoại phải gồm 9 đến 11 chữ số";
      hopLe = false;
    } else {
      document.querySelector("#loi-dien-thoai").textContent = "";
    }
    if (diaChi.length < 8) {
      document.querySelector("#loi-dia-chi").textContent =
        "Vui lòng nhập địa chỉ giao hàng đầy đủ";
      hopLe = false;
    } else {
      document.querySelector("#loi-dia-chi").textContent = "";
    }
    if (hopLe === false || layGio().length === 0) {
      return;
    }
    var khach = { ten: ten, dienThoai: dienThoai, diaChi: diaChi };
    localStorage.setItem("food_thong_tin_khach", JSON.stringify(khach));
    luuGio([]);
    document.querySelector("#khung-form").innerHTML =
      '<div class="thanh-cong"><div class="hinh">🎉</div><h2>Đặt món thành công!</h2>' +
      "<p>Cảm ơn bạn. Món sẽ giao tới địa chỉ của bạn trong khoảng 30 phút.</p><br>" +
      '<a class="btn" href="../home/index.html">Về trang chủ</a></div>';
  });
var khach = localStorage.getItem("food_thong_tin_khach");
if (khach !== null) {
  khach = JSON.parse(khach);
  document.querySelector("#ho-ten").value = khach.ten;
  document.querySelector("#dien-thoai").value = khach.dienThoai;
  document.querySelector("#dia-chi").value = khach.diaChi;
}
hienTomTat();
capNhatSoGio();
