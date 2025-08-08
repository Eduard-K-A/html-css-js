// Handle Contact Form Submission
function handleSubmit(event) {
 event.preventDefault();
  alert("Thank you for contacting me! I will get back to you soon.");
}

// Change Portfolio Background on Title Click
function changeBackground() {
  const portfolioSection = document.getElementById("portfolio");
  const hue = Math.floor(Math.random() * 360); // Random color
  const randomColor = `hsl(${hue}, 70%, 85%)`;
  portfolioSection.style.backgroundColor = randomColor;
}

//makes each card a little transparent
document.querySelectorAll(".portfolio-item").forEach(card => {
  card.style.backgroundColor = "rgba(255, 255, 255, 0.8)";
});

function resetBackground() {
  const portfolioSection = document.getElementById("portfolio");
  portfolioSection.style.backgroundColor = ""; 
}


