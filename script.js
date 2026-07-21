const images = [
  "https://picsum.photos/1200/500?random=1",
  "https://picsum.photos/1200/500?random=2",
  "https://picsum.photos/1200/500?random=3",
  "https://picsum.photos/1200/500?random=4"
];

let current = 0;

setInterval(() => {
  current++;
  if (current >= images.length) {
    current = 0;
  }

  document.getElementById("slideImage").src = images[current];

}, 3000);
function searchProduct() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {
        let name = card.getAttribute("data-name").toLowerCase();

        if (name.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}