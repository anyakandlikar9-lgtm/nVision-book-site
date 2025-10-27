export let cart;

reloadStorage();

export function reloadStorage() {
  cart = JSON.parse(localStorage.getItem('cart'));

  if(!cart) {
    cart = [{
      productId: 'book-one',
      quantity: 2,
      deliveryOptionId: '1'
    }, {
      productId: 'book-ten',
      quantity: 1,
      deliveryOptionId: '2'
    }]
  }
}

export function addToCart (productId, quantity) {
  let matchingItem;

  cart.forEach((cartItem)=> {
    if(productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  if(matchingItem) {
    matchingItem.quantity += 1;
  } else {
    cart.push({
      productId: productId,
      quantity: 1,
      deliveryOptionId: '1'
    })
  };

  saveToStorage();
}

export function removeFromCart (productId) {
  const newCart = [];

  cart.forEach((cartItem) => {
    if(cartItem.productId != productId) {
      newCart.push(cartItem);
    }
  });
  cart = newCart;

  saveToStorage()
}

export function calculateCartQuantity(){
  let cartQuantity = 0;

  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
  return cartQuantity;
}

function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
};

export function updateQuantity (productId, newQuantity) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if(productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });
  matchingItem.quantity = newQuantity;

  saveToStorage();
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  let matchingItem;

  cart.forEach((cartItem)=> {
    if(productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  matchingItem.deliveryOptionId = deliveryOptionId;

  saveToStorage();
}