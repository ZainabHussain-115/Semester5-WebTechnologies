// Numbers from roll number FA24-BCS-115
const N = 15;

module.exports = {
  N,
  P: (N % 5) + 8, // products to seed = 8
  Q: (N % 5) + 3, // most of one product in a cart = 3
  T: N * 100, // free shipping from Rs. 1500
  SHIPPING: 200,
};
