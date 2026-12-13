/* 카톡 문의 링크 — 주소를 조각으로 조립해 클릭할 때만 연다 (2026-12-13) */
(function(){
  var P = ["https://","pf.","ka","kao",".com/","_DwW","nxl/","chat"].join('');
  window.KK_URL = P;
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a[data-kk]') : null;
    if(!a || e.defaultPrevented) return;
    e.preventDefault();
    try { window.open(P, '_blank', 'noopener'); } catch(err) { location.href = P; }
  }, false);
})();
