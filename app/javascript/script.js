function openFileInput() {
  document.getElementById("fileInput").click();
}

document.getElementById("fileInput").addEventListener("change", function (event) {
  const file = event.target.files[0];
  const preview = document.getElementById("preview");

  if (file) {
    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
  }
});

// Dummy search (later connect API)
function searchDisease() {
  const input = document.getElementById("searchInput").value;
  const result = document.getElementById("result");

  if (input === "") {
    result.innerHTML = "⚠️ Please enter a disease name";
    return;
  }

  // Dummy response
  result.innerHTML = `
    <h3>${input}</h3>
    <p>This is a plant disease. Treatment includes proper watering, sunlight, and fungicide spray.</p>
  `;
}