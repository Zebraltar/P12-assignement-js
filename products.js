 //on recupere les infos de l'id dans l'adresse de la page internet
let params = new URLSearchParams(document.location.search)
let productId = params.get("id")
 

fetch(`data/smartphones/products.json`)
  .then((res) => res.json())
  .then((data) => {
 
data.products.forEach(product =>{

if(productId == product.id){
    afficheLeProduit(product)
}
    })  
})


function afficheLeProduit(product){
let section = document.querySelector(".product-page")

let template = `
    <article class="product-card">
          <a href="product.html" class="product-link">
            <div class="product-image">
              <img src="${product.thumbnail}" alt="product.title">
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


section.innerHTML = template

    }
