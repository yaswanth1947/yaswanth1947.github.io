document.getElementById('year').textContent = new Date().getFullYear();

// Keep anchor destinations clear of the navigation at every screen width.
const siteHeader = document.querySelector('.header-band');
const updateHeaderHeight = () => {
  document.documentElement.style.setProperty('--header-height', `${siteHeader.getBoundingClientRect().height}px`);
};
updateHeaderHeight();
new ResizeObserver(updateHeaderHeight).observe(siteHeader);
