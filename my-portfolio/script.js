// 中间轮播
let index = 0;
const carousel = document.getElementById("carousel");
const images = document.querySelectorAll(".carousel-img");
function showSlide() {
  index = (index + 1) % images.length;
  carousel.style.transform = `translateY(-${index * 600}px)`;
}
setInterval(showSlide, 3000); // 每3秒切换

// 点击放大
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
images.forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });
});
document.querySelector(".close").onclick = () => {
  lightbox.style.display = "none";
};

// 鼠标旋转效果
document.addEventListener("mousemove", (e) => {
  document.querySelectorAll(".rotate").forEach(flower => {
    let x = (window.innerWidth / 2 - e.pageX) / 50;
    let y = (window.innerHeight / 2 - e.pageY) / 50;
    flower.style.transform = `rotateX(${y}deg) rotateY(${x}deg)`;
  });
});

// 拖拽效果
let dragged = null;
document.querySelectorAll(".draggable").forEach(flower => {
  flower.onmousedown = (e) => {
    dragged = flower;
    flower.style.position = "absolute";
    flower.style.zIndex = 1000;
  };
});
document.onmousemove = (e) => {
  if (dragged) {
    dragged.style.left = e.pageX - dragged.offsetWidth / 2 + "px";
    dragged.style.top = e.pageY - dragged.offsetHeight / 2 + "px";
  }
};
document.onmouseup = () => { dragged = null; };