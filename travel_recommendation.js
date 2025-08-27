function searchDestinations() {
  const keyword = searchInput.value.toLowerCase().trim();
  resultsContainer.innerHTML = ""; // Clear old results

  if (!keyword) {
    resultsContainer.innerHTML = "<p>Please enter a keyword to search.</p>";
    return;
  }

  let filteredResults = [];

  // --- Special category checks ---
  if (keyword.includes("beach")) {
    filteredResults = travelData.filter(item =>
      item.keywords && item.keywords.includes("beach")
    );
  } else if (keyword.includes("temple")) {
    filteredResults = travelData.filter(item =>
      item.keywords && item.keywords.includes("temple")
    );
  } else {
    // Assume user typed a country or city
    filteredResults = travelData.filter(item =>
      item.country.toLowerCase().includes(keyword) ||
      item.name.toLowerCase().includes(keyword) ||
      (item.keywords && item.keywords.includes(keyword))
    );
  }

  if (filteredResults.length === 0) {
    resultsContainer.innerHTML = `<p>No destinations found for "${keyword}". Try beach, temple, or a country name.</p>`;
    return;
  }

  filteredResults.forEach(place => {
    const card = document.createElement("div");
    card.classList.add("result-card");
    card.innerHTML = `
      <img src="${place.imageUrl}" alt="${place.name}">
      <h3>${place.name}, ${place.country}</h3>
      <p>${place.description}</p>
    `;
    resultsContainer.appendChild(card);
  });
}
function clearResults() {
  searchInput.value = "";              // Clear the search box
  resultsContainer.innerHTML = "";     // Clear all results
}
