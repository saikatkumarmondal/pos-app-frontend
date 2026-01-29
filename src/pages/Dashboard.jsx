import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { Loader2, AlertCircle } from "lucide-react";
import api from "../api/axios";
import ProductCard from "../component/ProductCard";

export default function Dashboard() {
  const queryClient = useQueryClient();

  // 1. Fetch Products from http://localhost:3000/products
  const {
    data: products,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await api.get("/products");
      return response.data;
    },
  });

  // 2. Mutation to Create a Sale (POST /sales)
  const saleMutation = useMutation({
    mutationFn: (productId) => {
      // Based on your CreateSaleDto, you likely need { productId, quantity: 1 }
      return api.post("/sales", { productId, quantity: 1 });
    },
    onSuccess: () => {
      // This tells TanStack Query to refetch products so the stock_quantity updates!
      queryClient.invalidateQueries(["products"]);
    },
  });

  if (isLoading) {
    return (
      <div className="h-64 flex flex-col items-center justify-center text-blue-600">
        <Loader2 className="animate-spin mb-2" size={40} />
        <p className="font-medium">Loading Inventory...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl flex items-center gap-3">
        <AlertCircle />
        <p>Could not connect to the backend server.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">POS Terminal</h1>
        <p className="text-gray-500">Live inventory from NestJS backend</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products?.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSale={() => saleMutation.mutate(product.id)}
            // Check if this specific product is being sold
            isPending={
              saleMutation.isPending && saleMutation.variables === product.id
            }
          />
        ))}
      </div>
    </div>
  );
}
