/** @format */

import { useState } from "react";
import { Card, Text, Button, Group, ActionIcon } from "@mantine/core";
import { IconPlus, IconMinus, IconShoppingCart } from "@tabler/icons-react";
import type { Product } from "../../types";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const weightMatch = product.name.match(/\d+\s*kg/i);
  const weight = weightMatch ? weightMatch[0] : "1 kg";
  const cleanName = product.name.replace(/[-–]\s*\d+\s*kg/i, "").trim();

  return (
    <Card
      className='product-card'
      shadow='sm'
      padding='lg'
      radius='md'
      withBorder>
      <Card.Section>
        <img
          src={product.image}
          alt={product.name}
          height={180}
          style={{ objectFit: "cover" }}
        />
      </Card.Section>
      <Group
        justify='space-between'
        align='center'
        mt='md'>
        <Group gap={8}>
          <Text
            size='md'
            fw={500}>
            {cleanName}
          </Text>
          <Text
            size='sm'
            c='dimmed'>
            {weight}
          </Text>
        </Group>
        <Group gap={8}>
          <ActionIcon
            size='sm'
            onClick={decrement}
            aria-label='Decrease quantity'
            style={{
              backgroundColor: "#DEE2E6",
              border: "none",
              color: "#000",
            }}>
            <IconMinus size={14} />
          </ActionIcon>
          <Text
            size='sm'
            style={{ minWidth: 24, textAlign: "center", color: "#000" }}>
            {quantity}
          </Text>
          <ActionIcon
            size='sm'
            onClick={increment}
            aria-label='Increase quantity'
            style={{
              backgroundColor: "#DEE2E6",
              border: "none",
              color: "#000",
            }}>
            <IconPlus size={14} />
          </ActionIcon>
        </Group>
      </Group>
      <Group
        justify='space-between'
        align='center'
        mt='md'>
        <Text
          size='xl'
          fw={700}
          color='#54b46a'>
          ${product.price}
        </Text>
        <Button
          onClick={() => onAddToCart(product, quantity)}
          style={{ backgroundColor: "#E7FAEB", color: "#3B944E" }}
          rightSection={
            <IconShoppingCart
              size={18}
              color='#3B944E'
            />
          }>
          Add to cart
        </Button>
      </Group>
    </Card>
  );
};
