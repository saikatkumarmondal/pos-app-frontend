import { motion } from "framer-motion";
import { ShoppingCart, AlertTriangle, Loader2 } from "lucide-react"; // Added Loader2

export default function ProductCard({ product, onSale, isPending }) {
  const isOutOfStock = product.stock_quantity <= 0;

  return (
    <motion.div
      whileTap={!isOutOfStock && !isPending ? { scale: 0.98 } : {}}
      className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between hover:border-blue-200 transition-colors"
    >
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3
            className="font-bold text-gray-800 truncate pr-2"
            title={product.name}
          >
            {product.name}
          </h3>
          <span className="text-[10px] bg-gray-100 px-2 py-1 rounded text-gray-500 font-mono shrink-0">
            {product.sku}
          </span>
        </div>

        <p className="text-2xl font-black text-blue-600 mb-4">
          ${Number(product.price).toFixed(2)}
        </p>

        <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg mb-6">
          <span className="text-xs text-gray-500 uppercase font-semibold">
            In Stock
          </span>
          <span
            className={`text-sm font-bold ${
              isOutOfStock ? "text-red-500" : "text-gray-800"
            }`}
          >
            {product.stock_quantity}
          </span>
        </div>
      </div>

      <button
        onClick={() => onSale(product.id)}
        // Disable button if out of stock OR if a sale is currently processing
        disabled={isOutOfStock || isPending}
        className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
          isOutOfStock || isPending
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-black text-white hover:bg-gray-800 active:bg-blue-600"
        }`}
      >
        {isPending ? (
          <Loader2 size={18} className="animate-spin" />
        ) : isOutOfStock ? (
          <AlertTriangle size={18} />
        ) : (
          <ShoppingCart size={18} />
        )}

        {isPending
          ? "Processing..."
          : isOutOfStock
            ? "Out of Stock"
            : "Create Sale"}
      </button>
    </motion.div>
  );
}
