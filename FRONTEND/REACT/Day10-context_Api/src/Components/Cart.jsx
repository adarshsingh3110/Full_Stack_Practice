import React from "react";
import { useContext } from "react";
import { MyShop } from "../Context/MyWebsite";

const Cart = () => {

let {cartItems} = useContext(MyShop);

  const total = cartItems.reduce(
    (sum, product) => sum + Number(product.price),
    0
  );

  return (
    <div className="min-h-screen bg-[#111827] text-white px-6 md:px-12 lg:px-20 py-10">

      {/* ================= HEADING ================= */}
      <h1 className="text-3xl md:text-4xl font-bold mb-10">
        Shopping Cart ({cartItems.length})
      </h1>

      {cartItems.length === 0 ? (

        /* ================= EMPTY CART ================= */
        <div className="flex flex-col items-center justify-center h-[60vh]">

          <h2 className="text-2xl font-semibold text-gray-300">
            Your cart is empty
          </h2>

          <p className="text-gray-500 mt-2">
            Add some products to your cart
          </p>

        </div>

      ) : (

        /* ================= CART CONTENT ================= */
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">

          {/* ================= PRODUCTS ================= */}
          <div className="space-y-5">

            {cartItems.map((product) => (

              <div
                key={product.id}
                className="
                  bg-[#1e293b]
                  rounded-xl
                  border
                  border-[#334155]
                  px-5
                  py-5
                  flex
                  items-center
                  gap-6
                "
              >

                {/* PRODUCT IMAGE */}
                <div
                  className="
                    w-28
                    h-32
                    md:w-32
                    md:h-36
                    bg-[#0f172a]
                    rounded-lg
                    overflow-hidden
                    flex
                    items-center
                    justify-center
                    flex-shrink-0
                  "
                >
                  <img
                    src={product.image}
                    alt={product.title || product.name}
                    className="w-full h-full object-contain"
                  />
                </div>


                {/* PRODUCT DETAILS */}
                <div className="flex-1 min-w-0">

                  {/* CATEGORY */}
                  <span
                    className="
                      inline-block
                      bg-blue-500/20
                      text-blue-400
                      text-xs
                      px-3
                      py-1
                      rounded-full
                      mb-2
                    "
                  >
                    {product.category}
                  </span>


                  {/* TITLE */}
                  <h2 className="text-lg md:text-xl font-bold text-white mb-2">
                    {product.title || product.name}
                  </h2>


                  {/* DESCRIPTION */}
                  <p className="text-sm text-gray-400 leading-5 line-clamp-2">
                    {product.description ||
                      "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight and soft fabric for breathable and comfortable wear."}
                  </p>


                  {/* RATING */}
                  <div className="flex items-center gap-2 mt-4">

                    <span className="text-yellow-400 text-lg">
                      ★
                    </span>

                    <span className="text-gray-300 text-sm">
                      {product.rating?.rate ||
                        product.rating ||
                        "4.1"}
                    </span>

                    <span className="text-gray-500 text-sm">
                      ({product.rating?.count || "259"})
                    </span>

                  </div>

                </div>


                {/* PRICE */}
                <div className="flex-shrink-0">

                  <span className="text-xl md:text-2xl font-bold text-emerald-400">
                    ${Number(product.price).toFixed(2)}
                  </span>

                </div>

              </div>

            ))}

          </div>


          {/* ================= ORDER SUMMARY ================= */}
          <div
            className="
              bg-[#1e293b]
              border
              border-[#334155]
              rounded-xl
              p-6
              h-fit
            "
          >

            <h2 className="text-xl md:text-2xl font-bold mb-8">
              Order Summary
            </h2>


            {/* ITEMS */}
            <div className="flex justify-between items-center mb-6">

              <span className="text-gray-400">
                Items
              </span>

              <span className="text-gray-200">
                {cartItems.length}
              </span>

            </div>


            {/* TOTAL */}
            <div className="flex justify-between items-center mb-8">

              <span className="text-gray-400">
                Total
              </span>

              <span className="text-emerald-400 font-bold text-lg">
                ${total.toFixed(2)}
              </span>

            </div>


            {/* CHECKOUT */}
            <button
              className="
                w-full
                bg-[#0f172a]
                hover:bg-[#020617]
                border
                border-[#334155]
                text-white
                font-semibold
                py-3
                rounded-lg
                transition
              "
            >
              Checkout
            </button>

          </div>

        </div>

      )}

    </div>
  );
};

export default Cart;