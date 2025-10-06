const songs = [
  { title: "Shiv Tandav Stotram", image: "A80DE2C0-1740-419E-91B2-2B6869A42CB4.jpg", src: "day.mp3" },
  { title: "Calm Breeze", image: "don't!.jpg", src: "DON'T.mp3" },
  { title: "Love You Forever", image: "lookfor.jpg", src: "LOOK.mp3" },
  { title: "Our Memories", image: "s.jpg", src: "SHELL.mp3" },
  
];

const carouselTrack = document.querySelector(".carousel-track");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const playBtn = document.getElementById("play");
const pauseBtn = document.getElementById("pause");
const audio = document.getElementById("audio");
const songTitle = document.getElementById("song-title");

let currentIndex = 0;

// โหลดรูปทั้งหมด
songs.forEach((song, index) => {
  const img = document.createElement("img");
  img.src = song.image;
  if (index === 0) img.classList.add("active");
  carouselTrack.appendChild(img);
});

const allImages = document.querySelectorAll(".carousel-track img");

// ฟังก์ชันเลื่อนให้รูปตรงกลาง
function scrollToCenter(index) {
  const selected = allImages[index];
  const trackRect = carouselTrack.getBoundingClientRect();
  const imgRect = selected.getBoundingClientRect();
  const offset = imgRect.left - trackRect.left - (trackRect.width / 2 - imgRect.width / 2);
  carouselTrack.scrollBy({ left: offset, behavior: "smooth" });
}

// ฟังก์ชันโหลดเพลง
function loadSong(index) {
  allImages.forEach(img => img.classList.remove("active"));
  allImages[index].classList.add("active");

  audio.src = songs[index].src;
  songTitle.textContent = songs[index].title;
  audio.play();

  scrollToCenter(index);
}

// ปุ่มก่อนหน้า / ถัดไป
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
});

// เมื่อคลิกที่รูป ให้เปลี่ยนเพลง
allImages.forEach((img, index) => {
  img.addEventListener("click", () => {
    currentIndex = index;
    loadSong(index);
  });
});

// ปุ่มควบคุม
playBtn.addEventListener("click", () => audio.play());
pauseBtn.addEventListener("click", () => audio.pause());

// โหลดเพลงแรก
loadSong(currentIndex);
