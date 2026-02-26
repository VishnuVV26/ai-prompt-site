import { useState } from "react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useCart();
  const [showModal, setShowModal] = useState(false);

if (cart.length === 0 && !showModal) {
  return (
    <div className="text-center py-20 text-xl">
      Your cart is empty 😭
    </div>
  );
}

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left - Items */}
        <div className="lg:w-2/3 space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white shadow-md rounded-lg p-4 flex gap-4"
            >
              <img src={item.image} className="w-24 h-24 object-contain" />

              <div className="flex-1">
                <h2 className="font-semibold">{item.name}</h2>
                <p className="text-green-600 font-bold">FREE 🎉</p>
                <p className="text-sm">Qty: {item.quantity}</p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Right - Summary */}
        <div className="lg:w-1/3 bg-white shadow-md rounded-lg p-6 h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          <p className="mb-2">Total Items: {cart.length}</p>
          <p className="mb-4 text-green-600 font-bold">Total: $0.00 😎</p>

          <button
            onClick={() => {
              setShowModal(true);
              clearCart();
            }}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg"
          >
            Place Free Order 🚀
          </button>
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-md text-center shadow-2xl animate-scaleIn">
            <h2 className="text-2xl font-bold text-green-600 mb-4">
              Successfully Order Placed 🎉
            </h2>

            <p className="text-gray-700 mb-6">
              Vekkamavey illa la Etha free ah kuduthalum Order poda
              vandhuruvingala 😂
            </p>

            <button
              onClick={() => setShowModal(false)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
