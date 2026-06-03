/** @format */

import { useEffect, useState } from "react";
import { AppShell, Loader, SimpleGrid, Container } from "@mantine/core";
import { Header } from "./components/Header/Header";
import { ProductCard } from "./components/ProductCard/ProductCard";
import { fetchProducts } from "./services/api";
import { useCart } from "./hooks/useCart";
import type { Product } from "./types";
import "./App.css";

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppShell>
      <Header />
      <Container
        size='xl'
        py='xl'>
        {loading ?
          <Loader
            data-testid='loader'
            size='xl'
            variant='dots'
          />
        : <SimpleGrid
            cols={{ base: 1, sm: 2, md: 4 }}
            spacing='lg'
            verticalSpacing='lg'>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </SimpleGrid>
        }
      </Container>
    </AppShell>
  );
}

export default App;
