// Array de productos
const products = [
  {
    name: 'HP Essentials 255 G8 AMD',
    price: 289,
    stars: 4,
    reviews: 250,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-300-300/articles/1005/10057282/1639-hp-essential-255-g8-amd-3020e-8gb-256gb-ssd-156.jpg'
  },
  {
    name: 'Portátil Apple Macbook Air M4 10 Núcleos/16 GB/256GB SSD/GPU 8 Núcleos/13.6" 70W Medianoche',
    price: 1.199,
    stars: '4,8/5',
    reviews: 183,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/1091/10917627/1526-apple-macbook-air-m4-10-nucleos-16-gb-256gb-ssd-gpu-8-nucleos-136-70w-medianoche.jpg'
  },
  {
    name: 'Sony PlayStation 5 Digital Slim',
    price: '499,99',
    stars: '4,7/5',
    reviews: 1831,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/1080/10801090/4367-sony-playstation-5-digital-slim-especificaciones.jpg'
  },
  {
    name: 'Portátil Acer Gaming Nitro V 15 ANV15-41 AMD Ryzen 7 7735HS/16GB/1TB SSD/RTX 4050/15.6"',
    price: 1.099,
    stars: '4,3/5',
    reviews: 120,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/1084/10848917/2699-acer-nitro-v-15-anv15-41-amd-ryzen-7-7735hs-16gb-1tb-ssd-rtx-4050-156-comprar.jpg'
  },
  {
    name: 'Ordenador Sobremesa PcCom Ready Intel Core i7-14700KF / 32GB / 2TB SSD / RTX 5060 Ti 16GB',
    price: 1.769,
    stars: '4,6/5',
    reviews: 50,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/1087/10875602/2473-pccom-ready-intel-core-i7-14700kf-32gb-2tb-ssd-rtx-5060-ti-comprar.jpg'
  },
  {
    name: 'Apple iPhone 16 Pro 128GB Titanio Negro Libre',
    price: 1.219,
    stars: '4,7/5',
    reviews: 386,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/1085/10855051/1647-apple-iphone-16-pro-128gb-titanio-negro-libre.jpg'
  },
  {
    name: 'Portátil Acer Aspire 3 A315-59-51SV Intel Core i5-1235U/16GB/512GB SSD/15.6"',
    price: '458,99',
    stars: '4,5/5',
    reviews: 596,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/1088/10886923/1680-acer-aspire-3-a315-59-intel-core-i5-1235u-16gb-512gb-ssd-156.jpg'
  },
  {
    name: 'Ordenador Sobremesa PcCom Ready V2 Intel Core i5-12400F / 32GB / 1TB SSD / RTX 5060',
    price: 1.199,
    stars: '4,6/5',
    reviews: 365,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/1090/10901279/1222-pccom-ready-v2-intel-core-i5-12400f-32gb-1tb-ssd-rtx-5060.jpg'
  },
  {
    name: 'Portátil HP 15-fd0080ns Intel Core i5-1334U/16GB/512GB SSD/15.6" + WIN 11',
    price: '778,99',
    stars: '4,6/5',
    reviews: 835,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/1082/10828801/1405-hp-15-fd0080ns-intel-core-i5-1334u-16gb-512gb-ssd-156.jpg'
  },
  {
    name: 'Portátil Lenovo IdeaPad Slim 3 15IRH8 Intel Core i5-13420H/16GB/512GB SSD/15.6"',
    price: 669,
    stars: '4,6/5',
    reviews: 568,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/1086/10864240/1998-lenovo-ideapad-slim-3-15irh8-intel-core-i5-13420h-16gb-512gb-ssd-156.jpg'
  }
];

// Contenedor de productos
const productsContainer = document.getElementById('productsContainer');

// Función para crear las tarjetas dinámicamente
function renderProducts(productList) {
  productsContainer.innerHTML = '';
  productList.forEach(product => {
    const card = document.createElement('article');
    card.classList.add('product-card');
    card.innerHTML = `
      <img src="${product.image}" alt="Imagen de ${product.name}">
      <h3>${product.name}</h3>
      <p>Precio: <strong>${product.price} €</strong></p>
      <p>Vendedor: ${product.seller}</p>
      <p>⭐ ${product.stars} (${product.reviews} reseñas)</p>
    `;
    productsContainer.appendChild(card);
  });
}

searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(query)
  );
  renderProducts(filtered);
});

renderProducts(products);
