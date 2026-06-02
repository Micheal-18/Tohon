export const addToWishlist = (product) => {
  const wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];

  const exists = wishlist.find(
    (item) => item.id === product.id
  );

  if (exists) return;

  wishlist.push(product);

  localStorage.setItem(
    "wishlist",
    JSON.stringify(wishlist)
  );
};