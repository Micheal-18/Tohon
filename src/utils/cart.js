export const addToCart = (product) => {
  const cart =
    JSON.parse(localStorage.getItem("cart")) || [];

  const exists = cart.find(
    (item) => item.id === product.id
  );

  if (exists) {
    if (exists.quantity < product.stock) {
      exists.quantity += 1;
    }
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  try {
    window.dispatchEvent(new CustomEvent("cartUpdated", { detail: cart }));
  } catch (e) {
    // ignore non-browser environments
  }
};