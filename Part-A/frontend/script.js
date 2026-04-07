document.getElementById('searchForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const q = document.getElementById('q').value.trim();
  const category = document.getElementById('category').value;
  const minPrice = document.getElementById('minPrice').value;
  const maxPrice = document.getElementById('maxPrice').value;

  const params = new URLSearchParams();
  if (q) params.append('q', q);
  if (category) params.append('category', category);
  if (minPrice) params.append('minPrice', minPrice);
  if (maxPrice) params.append('maxPrice', maxPrice);

  const url = `http://localhost:3000/search?${params.toString()}`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        return response.json().then(err => { throw new Error(err.message); });
      }
      return response.json();
    })
    .then(data => {
      displayResults(data);
    })
    .catch(error => {
      document.getElementById('results').innerHTML = `<p class="no-results">Error: ${error.message}</p>`;
    });
});

function displayResults(results) {
  const resultsDiv = document.getElementById('results');

  if (results.length === 0) {
    resultsDiv.innerHTML = '<p class="no-results">No results found</p>';
    return;
  }

  let html = '';
  results.forEach(item => {
    html += `
      <div class="result-item">
        <h3>${item.productName}</h3>
        <p><strong>Category:</strong> ${item.category}</p>
        <p><strong>Price:</strong> $${item.price}</p>
        <p><strong>Supplier:</strong> ${item.supplier}</p>
      </div>
    `;
  });

  resultsDiv.innerHTML = html;
}