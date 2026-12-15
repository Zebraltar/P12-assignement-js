const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
  
  // Je crée une fonction de création de carte produit
  // Role : prendre un objet produit dans le fichier products json
  // Paramètres : products
  // Retour : une chaîne HTML construite par un template avec une interpolation.

  function createProductCard(products){
    let template = `
<article class="product-card">
          <a href="product.html" class="product-link">
            <div class="product-image">
              <img src="data/smartphones/media/iphone-5s/thumbnail.webp" alt="iPhone 5s, vue de face">
              </div>
            <div class="product-info">
              <p class="product-brand">Apple</p>
              <h3>iPhone 5s</h3>
              <p class="product-description">L’iPhone 5s est un smartphone classique, réputé pour son format compact et
                ses fonctionnalités avancées à sa sortie. Bien qu’il s’agisse d’un modèle ancien, il offre toujours une
                expérience utilisateur fiable.</p>
              <div class="product-meta flex align-center space-between">
                <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> 2,83</span>
                <span class="product-stock">25 en stock</span>
              </div>
              <p class="product-price">199,99 €</p>
            </div>
          </a>
          <!-- Boutton des favoris -->
          <div class="favorite-button-wrapper hidden">
            <button class="favorite-button" type="button" aria-label="Ajouter iPhone 5s aux favoris">
              <i class="fa-regular fa-heart" aria-hidden="true"></i>
              <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
            </button>
          </div>
        </article>`

  }

});