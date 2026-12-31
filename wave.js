/* 频率 → 波长 小工具：沿用实验三的公式 λ = 300 / f（MHz），c 取 300 Mm/s 的近似值。 */
(function () {
  var slider = document.getElementById('freq');
  if (!slider) { return; }
  var fv = document.getElementById('freqv');
  var wl = document.getElementById('wl');
  var wc = document.getElementById('wlcm');

  function update() {
    var f = Number(slider.value);
    var m = 300 / f;
    fv.textContent = String(f);
    wl.textContent = m.toFixed(4);
    wc.textContent = (m * 100).toFixed(1);
  }

  slider.addEventListener('input', update);
  var presets = document.querySelectorAll('.tool .presets button');
  for (var i = 0; i < presets.length; i++) {
    presets[i].addEventListener('click', function () {
      slider.value = this.getAttribute('data-f');
      update();
    });
  }
  update();
})();
