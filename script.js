const screens = [...document.querySelectorAll(".screen")];
const music = document.getElementById("backgroundMusic");
const photos = [
  ["assets/foto-1.jpeg", "Momentos que eu voltaria do seu lado."],
  ["assets/foto-2.jpeg", "Porque meu lugar favorito é ao seu lado."],
  ["assets/foto-3.jpeg", "Em todos momentos existe nós."],
  ["assets/foto-4.jpeg", "É no seu abraço que eu queria morar."],
  ["assets/foto-5.jpeg", "Você me faz bem em todos momentos."],
  ["assets/foto-6.jpeg", "Que a vida nos permita viver muitos momentos juntos, obrigado por tanto."],
  ["assets/foto-7.jpeg", "Te amo! Te amo!"]
];
let currentPhoto = 0;

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({top: 0, behavior: "smooth"});
}
function renderPhoto() {
  const [src, caption] = photos[currentPhoto];
  const image = document.getElementById("galleryImage");
  image.style.opacity = "0";
  window.setTimeout(() => {
    image.src = src;
    image.onload = () => { image.style.opacity = "1"; };
  }, 100);
  document.getElementById("photoCaption").textContent = caption;
  document.getElementById("photoCounter").textContent =
    `${String(currentPhoto + 1).padStart(2, "0")} / 07`;
}
document.getElementById("galleryImage").style.transition = "opacity .25s ease";
document.getElementById("openBtn").addEventListener("click", async () => {
  try { await music.play(); } catch (error) {
    // O navegador pode bloquear o áudio; a experiência continua normalmente.
  }
  showScreen("letter");
});
document.querySelectorAll("[data-next]").forEach(button =>
  button.addEventListener("click", () => showScreen(button.dataset.next))
);
document.getElementById("prevPhoto").addEventListener("click", () => {
  currentPhoto = (currentPhoto - 1 + photos.length) % photos.length;
  renderPhoto();
});
document.getElementById("nextPhoto").addEventListener("click", () => {
  currentPhoto = (currentPhoto + 1) % photos.length;
  renderPhoto();
});
document.getElementById("galleryContinue").addEventListener("click", () => showScreen("ending"));
document.getElementById("replayBtn").addEventListener("click", () => {
  currentPhoto = 0;
  renderPhoto();
  showScreen("welcome");
});
