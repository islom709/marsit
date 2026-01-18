fetch("https://fakestoreapi.com/products?limit=20")
  .then((firi) => firi.json())
  .then(products => {
    products.forEach(malumot => {
      let mainWrapper = document.querySelector('.main-wrapper');
      let div = document.createElement('div');
      div.classList = 'card';

      div.innerHTML = `
      <img src="${malumot.image}" width="150">
       <h1><i></i> ${malumot.title}</h1>
        <p><i></i> ${malumot.category}</p>
        <p><i></i> $${malumot.price}</p>  <button>sotib olish</button>

      `;

      mainWrapper.append(div);
    });
  })
  

