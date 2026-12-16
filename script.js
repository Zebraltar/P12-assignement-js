const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

  createProductCard(data.products)

})

  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML

  // Je crée une fonction de création de carte produit
  // Role : prendre un objet produit dans le fichier products json
  // Paramètres : products
  // Retour : une chaîne HTML construite par un template avec une interpolation.

  function createProductCard(products) {

  //je vais chercher la section dans laquelle construire mes cartes
    let section = document.getElementById("productsContainer")
  // Interpolations
  // Pour chacun des produits de mon tableau :
    products.forEach(product => {
  // Je construis le petit bout de template
      let template = `
    <article class="product-card">
          <a href="product.html" class="product-link">
            <div class="product-image">
              <img src="${product.thumbnail}" alt="iPhone 5s, vue de face">
              </div>
            <div class="product-info">
              <p class="product-brand">Apple</p>
               <h3>${product.title}</h3>
              <p class="product-description">${product.description}</p>
              <div class="product-meta flex align-center space-between">
                <span class="product-rating">${product.rating}</span>
                <span class="product-stock">${product.stock}</span>
              </div>
              <p class="product-price">${product.price} €</p>
            </div>
          </a>
          <!-- Bouton des favoris -->
          <div class="favorite-button-wrapper hidden">
            <button class="favorite-button" type="button" aria-label="Ajouter iPhone 5s aux favoris">
              <i class="fa-regular fa-heart" aria-hidden="true"></i>
              <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
            </button>
          </div>
        </article>`
  // Je l'ajoute à ma section
      section.innerHTML += template
    }
    )
  }