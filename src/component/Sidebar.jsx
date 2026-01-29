import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  LogOut,
  Plus,
  Trash2,
  Edit2,
  Eye,
  X,
  Loader,
} from "lucide-react";
import { useAuth } from "../context/useAuth";
import Swal from "sweetalert2";
import { productService } from "../services/productService";
import { salesService } from "../services/salesService";

export default function Sidebar() {
  const location = useLocation();
  const { logout } = useAuth();

  // Sidebar states
  const [activeTab, setActiveTab] = useState("menu"); // menu, products, sales
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [loadingSales, setLoadingSales] = useState(false);

  // Modal states
  const [showProductModal, setShowProductModal] = useState(false);
  const [showSaleModal, setShowSaleModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSale, setSelectedSale] = useState(null);

  // Form states - Initialized with empty strings to prevent "uncontrolled to controlled" warning
  const [productForm, setProductForm] = useState({
    name: "",
    sku: "",
    price: "",
    stock_quantity: "",
  });

  // ============ PRODUCTS FUNCTIONS ============
  const fetchProducts = async () => {
    setLoadingProducts(true);
    try {
      const data = await productService.getAllProducts();
      setProducts(data.products || data || []);
    } catch (error) {
      Swal.fire("Error", error, "error");
    } finally {
      setLoadingProducts(false);
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();

    // Validation check including SKU
    if (
      !productForm.name ||
      (!selectedProduct && !productForm.sku) ||
      !productForm.price
    ) {
      Swal.fire("Error", "Name, SKU, and Price are required", "error");
      return;
    }

    try {
      const payload = {
        name: productForm.name,
        sku: productForm.sku,
        price: parseFloat(productForm.price),
        stock_quantity: parseInt(productForm.stock_quantity || 0, 10),
      };

      if (selectedProduct) {
        // Update only price and stock as per your DTO/Logic
        await productService.updateProduct(selectedProduct.id, {
          price: payload.price,
          stock_quantity: payload.stock_quantity,
        });
        Swal.fire("Success", "Product updated", "success");
      } else {
        await productService.createProduct(payload);
        Swal.fire("Success", "Product created", "success");
      }

      // Reset state with empty strings
      setProductForm({ name: "", sku: "", price: "", stock_quantity: "" });
      setSelectedProduct(null);
      setShowProductModal(false);
      fetchProducts();
    } catch (error) {
      const displayError = Array.isArray(error) ? error.join(", ") : error;
      Swal.fire("Error", displayError, "error");
    }
  };

  const handleDeleteProduct = async (id) => {
    const result = await Swal.fire({
      title: "Delete Product?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      confirmButtonText: "Delete",
    });

    if (result.isConfirmed) {
      try {
        await productService.deleteProduct(id);
        Swal.fire("Deleted!", "Product deleted", "success");
        fetchProducts();
      } catch (error) {
        Swal.fire("Error", error, "error");
      }
    }
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setProductForm({
      // Using logical OR "" ensures the input never receives null/undefined
      name: product.name || "",
      sku: product.sku || "",
      price: product.price || "",
      stock_quantity: product.stock_quantity ?? 0,
    });
    setShowProductModal(true);
  };

  const handleViewProduct = async (id) => {
    try {
      const product = await productService.getProductById(id);
      Swal.fire({
        title: product.name,
        html: `
          <div class="text-left">
            <p><strong>SKU:</strong> ${product.sku || "N/A"}</p>
            <p><strong>Price:</strong> $${parseFloat(product.price).toFixed(2)}</p>
            <p><strong>Stock Quantity:</strong> ${product.stock_quantity || 0}</p>
            <p><strong>Created:</strong> ${new Date(product.createdAt).toLocaleDateString()}</p>
          </div>
        `,
        icon: "info",
      });
    } catch (error) {
      Swal.fire("Error", error, "error");
    }
  };

  // ============ SALES FUNCTIONS ============
  const fetchSales = async () => {
    setLoadingSales(true);
    try {
      const data = await salesService.getAllSales();
      setSales(data.sales || data || []);
    } catch (error) {
      Swal.fire("Error", error, "error");
    } finally {
      setLoadingSales(false);
    }
  };

  const handleDeleteSale = async (id) => {
    const result = await Swal.fire({
      title: "Delete Sale?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      confirmButtonText: "Delete",
    });

    if (result.isConfirmed) {
      try {
        await salesService.deleteSale(id);
        Swal.fire("Deleted!", "Sale deleted", "success");
        fetchSales();
      } catch (error) {
        Swal.fire("Error", error, "error");
      }
    }
  };

  const handleViewSale = async (id) => {
    try {
      const sale = await salesService.getSaleById(id);
      Swal.fire({
        title: `Sale #${id.slice(0, 8)}`,
        html: `
          <div class="text-left">
            <p><strong>Total:</strong> $${parseFloat(sale.total).toFixed(2)}</p>
            <p><strong>Items:</strong> ${sale.items?.length || 0}</p>
            <p><strong>Date:</strong> ${new Date(sale.createdAt).toLocaleString()}</p>
            <p><strong>Status:</strong> ${sale.status}</p>
          </div>
        `,
        icon: "info",
      });
    } catch (error) {
      Swal.fire("Error", error, "error");
    }
  };

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-slate-900 to-slate-800 text-slate-300">
      {/* HEADER */}
      <div className="p-4 border-b border-slate-700 bg-slate-800/50">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            Q
          </div>
          <span className="text-xl font-bold text-white">QuickPOS</span>
        </div>

        {/* TAB BUTTONS */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("menu")}
            className={`flex-1 px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
              activeTab === "menu"
                ? "bg-blue-600 text-white"
                : "bg-slate-700 hover:bg-slate-600"
            }`}
          >
            Menu
          </button>
          <button
            onClick={() => {
              setActiveTab("products");
              fetchProducts();
            }}
            className={`flex-1 px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
              activeTab === "products"
                ? "bg-green-600 text-white"
                : "bg-slate-700 hover:bg-slate-600"
            }`}
          >
            Products
          </button>
          <button
            onClick={() => {
              setActiveTab("sales");
              fetchSales();
            }}
            className={`flex-1 px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
              activeTab === "sales"
                ? "bg-purple-600 text-white"
                : "bg-slate-700 hover:bg-slate-600"
            }`}
          >
            Sales
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* MENU TAB */}
        {activeTab === "menu" && (
          <nav className="space-y-2">
            <Link
              to="/"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                location.pathname === "/"
                  ? "bg-blue-600 text-white"
                  : "hover:bg-slate-700"
              }`}
            >
              <LayoutDashboard size={20} />
              <span className="font-medium">Dashboard</span>
            </Link>

            <Link
              to="/pos"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                location.pathname === "/pos"
                  ? "bg-blue-600 text-white"
                  : "hover:bg-slate-700"
              }`}
            >
              <ShoppingCart size={20} />
              <span className="font-medium">POS Terminal</span>
            </Link>

            <Link
              to="/history"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                location.pathname === "/history"
                  ? "bg-blue-600 text-white"
                  : "hover:bg-slate-700"
              }`}
            >
              <ShoppingCart size={20} />
              <span className="font-medium">Sales History</span>
            </Link>

            <Link
              to="/users"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                location.pathname === "/users"
                  ? "bg-blue-600 text-white"
                  : "hover:bg-slate-700"
              }`}
            >
              <Users size={20} />
              <span className="font-medium">Staff Management</span>
            </Link>
          </nav>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === "products" && (
          <div className="space-y-3">
            <button
              onClick={() => {
                setSelectedProduct(null);
                setProductForm({
                  name: "",
                  sku: "",
                  price: "",
                  stock_quantity: "",
                });
                setShowProductModal(true);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all active:scale-95"
            >
              <Plus size={20} />
              Create Product
            </button>

            {loadingProducts ? (
              <div className="flex justify-center py-8">
                <Loader className="animate-spin text-blue-400" size={32} />
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <Package size={40} className="mx-auto mb-2 opacity-50" />
                <p>No products yet</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="bg-slate-700 rounded-lg p-3 border border-slate-600 hover:border-green-500 transition-all"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white truncate">
                          {product.name}
                        </p>
                        <p className="text-sm text-slate-400">
                          SKU: {product.sku} | Price: $
                          {parseFloat(product.price).toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleViewProduct(product.id)}
                        className="flex-1 flex items-center justify-center gap-1 px-2 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white text-xs font-semibold transition-all"
                        title="View"
                      >
                        <Eye size={14} />
                        View
                      </button>
                      <button
                        onClick={() => handleEditProduct(product)}
                        className="flex-1 flex items-center justify-center gap-1 px-2 py-2 bg-yellow-600 hover:bg-yellow-700 rounded text-white text-xs font-semibold transition-all"
                        title="Edit"
                      >
                        <Edit2 size={14} />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="flex-1 flex items-center justify-center gap-1 px-2 py-2 bg-red-600 hover:bg-red-700 rounded text-white text-xs font-semibold transition-all"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SALES TAB */}
        {activeTab === "sales" && (
          <div className="space-y-3">
            <button
              onClick={() => {
                setSelectedSale(null);
                setShowSaleModal(true);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all active:scale-95"
            >
              <Plus size={20} />
              Create Sale
            </button>

            {loadingSales ? (
              <div className="flex justify-center py-8">
                <Loader className="animate-spin text-blue-400" size={32} />
              </div>
            ) : sales.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <ShoppingCart size={40} className="mx-auto mb-2 opacity-50" />
                <p>No sales yet</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {sales.map((sale) => (
                  <div
                    key={sale.id}
                    className="bg-slate-700 rounded-lg p-3 border border-slate-600 hover:border-purple-500 transition-all"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white truncate">
                          #{sale.id.slice(0, 8).toUpperCase()}
                        </p>
                        <p className="text-sm text-slate-400">
                          ${parseFloat(sale.total).toFixed(2)}
                        </p>
                      </div>
                      <span className="bg-green-600/30 text-green-300 px-2 py-1 rounded text-xs font-semibold">
                        {sale.status}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleViewSale(sale.id)}
                        className="flex-1 flex items-center justify-center gap-1 px-2 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white text-xs font-semibold transition-all"
                      >
                        <Eye size={14} />
                        View
                      </button>
                      <button
                        onClick={() => handleDeleteSale(sale.id)}
                        className="flex-1 flex items-center justify-center gap-1 px-2 py-2 bg-red-600 hover:bg-red-700 rounded text-white text-xs font-semibold transition-all"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* FOOTER - LOGOUT */}
      <div className="border-t border-slate-700 p-4 bg-slate-800/50">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-all active:scale-95"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>

      {/* PRODUCT MODAL */}
      {showProductModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">
                {selectedProduct ? "Edit Product" : "Create Product"}
              </h2>
              <button
                onClick={() => {
                  setShowProductModal(false);
                  setSelectedProduct(null);
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-3">
              {/* Product Name Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  placeholder="Enter product name"
                  value={productForm.name || ""}
                  onChange={(e) =>
                    setProductForm({ ...productForm, name: e.target.value })
                  }
                  disabled={!!selectedProduct}
                  className={`w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 ${selectedProduct ? "bg-gray-100 text-gray-500 cursor-not-allowed" : ""}`}
                  required
                />
              </div>

              {/* SKU Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  SKU (Stock Keeping Unit) *
                </label>
                <input
                  type="text"
                  placeholder="e.g. PROD-001"
                  value={productForm.sku || ""}
                  onChange={(e) =>
                    setProductForm({ ...productForm, sku: e.target.value })
                  }
                  disabled={!!selectedProduct}
                  className={`w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 ${selectedProduct ? "bg-gray-100 text-gray-500 cursor-not-allowed" : ""}`}
                  required
                />
              </div>

              {/* Price field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Price *
                </label>
                <input
                  type="number"
                  placeholder="Enter price"
                  step="0.01"
                  value={productForm.price || ""}
                  onChange={(e) =>
                    setProductForm({ ...productForm, price: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              {/* Stock Quantity field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  placeholder="Enter stock quantity"
                  value={productForm.stock_quantity ?? ""}
                  onChange={(e) =>
                    setProductForm({
                      ...productForm,
                      stock_quantity: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              {selectedProduct && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-700">
                  <p className="font-semibold">Edit Mode</p>
                  <p>Updates Price and Stock Quantity only.</p>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg transition-colors"
                >
                  {selectedProduct ? "Update" : "Create"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowProductModal(false);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SALE MODAL */}
      {showSaleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">Create Sale</h2>
              <button
                onClick={() => {
                  setShowSaleModal(false);
                  setSelectedSale(null);
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>

            <div className="text-center py-8 text-gray-600">
              <ShoppingCart size={48} className="mx-auto mb-3 text-gray-400" />
              <p className="font-semibold">Sale Creation Feature</p>
              <p className="text-sm text-gray-500">Coming soon...</p>
            </div>

            <button
              onClick={() => {
                setShowSaleModal(false);
                setSelectedSale(null);
              }}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
