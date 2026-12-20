// 화면에 보이는 영상만 재생하고, 벗어나면 멈춥니다.
// 영상이 많아도 페이지가 무거워지지 않도록 하기 위한 코드예요.
document.addEventListener("DOMContentLoaded", () => {
  // 파일이 없는 영상은 숨겨서 뒤의 안내 문구(또는 배경 이미지)가 보이게 합니다.
  document.querySelectorAll("video").forEach(v => {
    const hide = () => { v.style.display = "none"; };
    v.addEventListener("error", hide, true);
    v.querySelectorAll("source").forEach(s => s.addEventListener("error", hide));
    if (v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) hide(); // 이미 실패한 경우
  });
  const videos = document.querySelectorAll("video[data-autoplay]");
  if (!("IntersectionObserver" in window)) {
    videos.forEach(v => v.play().catch(() => {}));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
  }, { threshold: 0.25 });
  videos.forEach(v => {
    io.observe(v);
  });
});
