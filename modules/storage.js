export function addTocard(cartProduct) {
  localStorage.setItem("cartAdded", JSON.stringify(cartProduct));
}
