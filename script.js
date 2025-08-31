document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const playPauseBtn = document.getElementById("play-pause-btn");
  const volumeBtn = document.getElementById("volume-btn");
  const progressBar = document.getElementById("progress");
  const audio = document.getElementById("background-music");

  let currentSlide = 0;
  let isPlaying = false;
  let isMuted = false;
  let slideInterval;

  // Fungsi untuk memulai slideshow otomatis
  function startSlideShow() {
    slideInterval = setInterval(() => {
      nextSlide();
    }, 5000); // Ganti slide setiap 5 detik
  }

  // Fungsi untuk menghentikan slideshow otomatis
  function stopSlideShow() {
    clearInterval(slideInterval);
  }

  // Fungsi untuk menampilkan slide tertentu
  function showSlide(index) {
    slides.forEach((slide) => slide.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");
    currentSlide = index;

    // Update progress bar berdasarkan slide
    progressBar.style.width = ((currentSlide + 1) / slides.length) * 100 + "%";
  }

  // Fungsi untuk slide berikutnya
  function nextSlide() {
    let nextIndex = (currentSlide + 1) % slides.length;
    showSlide(nextIndex);
  }

  // Fungsi untuk slide sebelumnya
  function prevSlide() {
    let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prevIndex);
  }

  // Fungsi untuk memutar/menjeda musik
  function togglePlayPause() {
    if (isPlaying) {
      audio.pause();
      playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
      stopSlideShow();
    } else {
      audio.play().catch((error) => {
        console.log("Autoplay prevented:", error);
      });
      playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
      startSlideShow();
    }
    isPlaying = !isPlaying;
  }

  // Fungsi untuk mute/unmute audio
  function toggleMute() {
    if (isMuted) {
      audio.volume = 1;
      volumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
    } else {
      audio.volume = 0;
      volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
    }
    isMuted = !isMuted;
  }

  // Event listeners untuk tombol kontrol
  prevBtn.addEventListener("click", prevSlide);
  nextBtn.addEventListener("click", nextSlide);
  playPauseBtn.addEventListener("click", togglePlayPause);
  volumeBtn.addEventListener("click", toggleMute);

  // Event listeners untuk dots navigation
  dots.forEach((dot) => {
    dot.addEventListener("click", function () {
      const slideIndex = parseInt(this.getAttribute("data-index"));
      showSlide(slideIndex);
    });
  });

  // Event listener untuk keyboard navigation
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") {
      prevSlide();
    } else if (e.key === "ArrowRight") {
      nextSlide();
    } else if (e.key === " ") {
      e.preventDefault();
      togglePlayPause();
    }
  });

  // Event listener untuk progress bar click
  progressBar.addEventListener("click", function (e) {
    const progressWidth = this.offsetWidth;
    const clickPosition = e.offsetX;
    const slideIndex = Math.floor(
      (clickPosition / progressWidth) * slides.length
    );
    showSlide(slideIndex);
  });

  // Auto start slideshow setelah 2 detik
  setTimeout(() => {
    togglePlayPause();
  }, 2000);

  // Update progress bar secara real-time untuk audio
  audio.addEventListener("timeupdate", function () {
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    // Progress bar untuk audio bisa ditambahkan jika diperlukan
  });
});
