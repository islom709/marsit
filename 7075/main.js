const apiKey = "0acbbec2463b6f0839fa06e8b1d8d7de"; // API key
const appLang = "uz";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", onSearch);
cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") onSearch();
});
