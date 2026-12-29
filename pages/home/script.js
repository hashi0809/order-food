var slide = 0;
var monNoiBat = [MON_AN[0], MON_AN[5], MON_AN[6]];
var dongHo;
function hienSlide() {
  var mon = monNoiBat[slide];
  document.querySelector("#slide-hinh").textContent = mon.hinh;
  document.querySelector("#slide-ten").textContent = mon.ten;
  document.querySelector("#slide-gia").textContent = mon.gia + "đ";
}
function doiSlide(buoc) {
  slide = (slide + buoc + monNoiBat.length) % monNoiBat.length;
  hienSlide();
  tuChaySlide();
}
function tuChaySlide() {
  clearInterval(dongHo);
  dongHo = setInterval(function () {
    doiSlide(1);
  }, 5000);
}
function hienThucDon() {
  var html = "";
  for (var i = 0; i < MON_AN.length; i++) {
    var mon = MON_AN[i];
    html =
      html +
      '<div class="the-mon"><div class="hinh">' +
      mon.hinh +
      "</div><h3>" +
      mon.ten +
      '</h3><div class="gia">' +
      mon.gia +
      "đ</div>" +
      '<button class="btn nut-them" value="' +
      mon.id +
      '">Thêm vào giỏ</button></div>';
  }
  document.querySelector("#luoi-mon").innerHTML = html;
  var cacNut = document.querySelectorAll(".nut-them");
  for (var j = 0; j < cacNut.length; j++) {
    cacNut[j].addEventListener("click", function () {
      themVaoGio(Number(this.value));
    });
  }
}
document.querySelector("#nut-sau").addEventListener("click", function () {
  doiSlide(1);
});
document.querySelector("#nut-truoc").addEventListener("click", function () {
  doiSlide(-1);
});
document.querySelector("#nut-dat-slide").addEventListener("click", function () {
  themVaoGio(monNoiBat[slide].id);
});
hienSlide();
tuChaySlide();
hienThucDon();
capNhatSoGio();
