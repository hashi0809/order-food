var MON_AN = [
  { id: 1, ten: "Phở bò tái nạm", gia: 55000, hinh: "🍜" },
  { id: 2, ten: "Cơm gà xối mỡ", gia: 45000, hinh: "🍗" },
  { id: 3, ten: "Bánh mì thịt nướng", gia: 30000, hinh: "🥖" },
  { id: 4, ten: "Bún chả Hà Nội", gia: 50000, hinh: "🍲" },
  { id: 5, ten: "Cơm tấm sườn bì chả", gia: 52000, hinh: "🍚" },
  { id: 6, ten: "Mì Ý sốt bò bằm", gia: 65000, hinh: "🍝" },
  { id: 7, ten: "Gà rán giòn cay", gia: 59000, hinh: "🍟" },
  { id: 8, ten: "Trà đào cam sả", gia: 35000, hinh: "🧋" },
  { id: 9, ten: "Chè khúc bạch", gia: 32000, hinh: "🍮" },
];
function timMon(id) {
  for (var i = 0; i < MON_AN.length; i++) {
    if (MON_AN[i].id === id) {
      return MON_AN[i];
    }
  }
}
function layGio() {
  var gio = localStorage.getItem("food_gio_hang");
  if (gio === null) {
    return [];
  }
  return JSON.parse(gio);
}
function luuGio(gio) {
  localStorage.setItem("food_gio_hang", JSON.stringify(gio));
  capNhatSoGio();
}
function capNhatSoGio() {
  var gio = layGio();
  var tong = 0;
  for (var i = 0; i < gio.length; i++) {
    tong = tong + gio[i].soLuong;
  }
  document.querySelector("#so-gio").textContent = tong;
}
function themVaoGio(id) {
  var gio = layGio();
  var daCo = false;
  for (var i = 0; i < gio.length; i++) {
    if (gio[i].id === id) {
      gio[i].soLuong = gio[i].soLuong + 1;
      daCo = true;
    }
  }
  if (daCo === false) {
    gio.push({ id: id, soLuong: 1 });
  }
  luuGio(gio);
  hienThongBao("Đã thêm " + timMon(id).ten + " vào giỏ");
}
function tongTien(gio) {
  var tong = 0;
  for (var i = 0; i < gio.length; i++) {
    tong = tong + timMon(gio[i].id).gia * gio[i].soLuong;
  }
  return tong;
}
var dongHoThongBao;
function hienThongBao(noiDung) {
  var hop = document.querySelector("#thong-bao");
  hop.textContent = "✓ " + noiDung;
  hop.className = "thong-bao hien";
  clearInterval(dongHoThongBao);
  dongHoThongBao = setInterval(function () {
    hop.className = "thong-bao";
    clearInterval(dongHoThongBao);
  }, 2600);
}
