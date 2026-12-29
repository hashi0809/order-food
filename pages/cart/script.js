function hienGio() {
  var gio = layGio();
  var html = "";
  for (var i = 0; i < gio.length; i++) {
    var mon = timMon(gio[i].id);
    html =
      html +
      '<div class="dong-gio"><div><div class="ten-mon">' +
      mon.hinh +
      " " +
      mon.ten +
      '</div><div class="gia-mon">' +
      mon.gia +
      "đ" +
      " × " +
      gio[i].soLuong +
      " = " +
      mon.gia * gio[i].soLuong +
      "đ" +
      '</div></div><div class="dieu-khien">' +
      '<button class="nut-nho nut-giam" value="' +
      mon.id +
      '">−</button><b>' +
      gio[i].soLuong +
      '</b><button class="nut-nho nut-tang" value="' +
      mon.id +
      '">+</button>' +
      '<button class="nut-xoa" value="' +
      mon.id +
      '">Xóa</button></div></div>';
  }
  if (html === "") {
    html = "<p>Giỏ hàng đang trống. Hãy chọn món ở thực đơn nhé!</p>";
  }
  document.querySelector("#danh-sach-gio").innerHTML = html;
  document.querySelector("#tong-tien").textContent =
    "Tổng tiền: " + tongTien(gio) + "đ";
  var cacNutGiam = document.querySelectorAll(".nut-giam");
  for (var a = 0; a < cacNutGiam.length; a++) {
    cacNutGiam[a].addEventListener("click", function () {
      doiSoLuong(Number(this.value), -1);
    });
  }
  var cacNutTang = document.querySelectorAll(".nut-tang");
  for (var b = 0; b < cacNutTang.length; b++) {
    cacNutTang[b].addEventListener("click", function () {
      doiSoLuong(Number(this.value), 1);
    });
  }
  var cacNutXoa = document.querySelectorAll(".nut-xoa");
  for (var c = 0; c < cacNutXoa.length; c++) {
    cacNutXoa[c].addEventListener("click", function () {
      xoaMon(Number(this.value));
    });
  }
}
function doiSoLuong(id, thayDoi) {
  var gio = layGio();
  for (var i = 0; i < gio.length; i++) {
    if (gio[i].id === id) {
      gio[i].soLuong = gio[i].soLuong + thayDoi;
      if (gio[i].soLuong < 1) {
        gio[i].soLuong = 1;
      }
    }
  }
  luuGio(gio);
  hienGio();
}
function xoaMon(id) {
  var gio = layGio();
  var gioMoi = [];
  for (var i = 0; i < gio.length; i++) {
    if (gio[i].id !== id) {
      gioMoi.push(gio[i]);
    }
  }
  luuGio(gioMoi);
  hienGio();
}
hienGio();
capNhatSoGio();
