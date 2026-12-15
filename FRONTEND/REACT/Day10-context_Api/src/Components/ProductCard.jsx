import React, { useContext } from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { MyShop } from "../Context/MyWebsite";

const ProductCard = ({ product }) => {
 
let {setCartItems} = useContext(MyShop);

  return (
   <div className="group relative w-full max-w-sm overflow-hidden
    rounded-2xl border border-zinc-800 bg-zinc-950 text-white shadow-lg 
    transition-all duration-300 hover:-translate-y-2 hover:border-zinc-700">

  {/* Wishlist */}
  <button className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900/90 text-zinc-300">
    <Heart size={19} />
  </button>

  {/* Image */}
  <div className="flex h-72 items-center justify-center overflow-hidden bg-zinc-900 p-8">
    <img
      src={product.image}
      alt={product.title}
      className="h-full w-full object-contain transition duration-500 group-hover:scale-110"
    />
  </div>

  {/* Category */}
  <div className="px-5 pt-4">
    <span className="rounded-full bg-zinc-950 font-size-19 px-3 py-1 text-xs font-semibold capitalize text-[#495F8D]">
      {product.category}
    </span>
  </div>

  {/* Content */}
  <div className="p-5 pt-3">

    {/* Rating */}
    <div className="mb-3 flex items-center gap-2">
      <div className="flex items-center gap-1 rounded-md bg-yellow-400 px-2 py-1 text-xs font-bold text-black">
        <Star size={13} fill="currentColor" />
        {product.rating.rate}
      </div>

      <span className="text-xs text-zinc-500">
        ({product.rating.count} reviews)
      </span>
    </div>

    {/* Title */}
    <h2 className="line-clamp-2 min-h-[48px] text-lg font-semibold leading-6">
      {product.title}
    </h2>

    {/* Description */}
    <p className="mt-3 line-clamp-2 text-sm leading-5 text-zinc-400">
      {product.description}
    </p>

    {/* Price + Cart */}
    <div className="mt-5 flex items-center justify-between">
      <div>
        <p className="text-xs text-zinc-500">Price</p>
        <p className="text-2xl font-bold text-[#6DE0A5]">
          ${product.price}
        </p>
      </div>

      <button onClick={()=> setCartItems((prev) =>[...prev, product])} className="flex items-center gap-2 rounded-xl bg-black px-4 py-3 text-sm font-semibold text-white hover:bg-zinc-600">
        <ShoppingCart size={18} />
        Add to Cart
      </button>
    </div>

  </div>
</div>
  );
};

export default ProductCard;
