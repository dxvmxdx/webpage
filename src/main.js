// 페이지를 아래로 스크롤 시 header에 다크 스타일링 적용
const header = document.querySelector('header');
const headerHeight = header.offsetHeight;

document.addEventListener('scroll', (e) => {
  if (window.scrollY > headerHeight) {
    header.classList.add('header--dark');
  } else {
    header.classList.remove('header--dark');
  }
});
