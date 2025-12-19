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

// 페이지를 아래로 스크롤 시 home 섹션 투명하게 처리
const home = document.querySelector('.home__container');
const homeHeight = home.offsetHeight;

document.addEventListener('scroll', (e) => {
  home.style.opacity = 1 - window.scrollY / homeHeight;
});

// arrow-up 버튼 show/hide
const arrowUpButton = document.querySelector('.arrow-up');

document.addEventListener('scroll', (e) => {
  if (window.scrollY > homeHeight / 2) {
    arrowUpButton.style.opacity = 1;
  } else {
    arrowUpButton.style.opacity = 0;
  }
});

// 반응형 navbar
const navbarMenu = document.querySelector('.header__menu');
const navbarToggle = document.querySelector('.header__toggle');

navbarToggle.addEventListener('click', (e) => {
  navbarMenu.classList.toggle('open');
});

navbarMenu.addEventListener('click', (e) => {
  if (e.target.matches('.header__menu__item')) {
    navbarMenu.classList.remove('open');
  }
});
