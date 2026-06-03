/** @format */

import { useState } from "react";
import { AppShell, Group, Text, Badge, Button } from "@mantine/core";
import { IconShoppingCart } from "@tabler/icons-react";
import { CartPopup } from "../CartPopup/CartPopup";
import { useCart } from "../../hooks/useCart";

export const Header = () => {
  const [opened, setOpened] = useState(false);
  const { totalItems, totalPrice } = useCart();

  return (
    <AppShell.Header style={{ position: "sticky", top: 0, zIndex: 100 }}>
      <Group
        p='md'
        justify='space-between'>
        <Text
          size='xl'
          fw={700}>
          🍅 VegetableShop
        </Text>
        <Group>
          <Badge size='lg'>Items: {totalItems}</Badge>
          <Badge
            size='lg'
            color='blue'>
            ${totalPrice.toFixed(2)}
          </Badge>
          <Button
            variant='subtle'
            onClick={() => setOpened(true)}>
            <IconShoppingCart size={24} />
          </Button>
        </Group>
      </Group>
      <CartPopup
        opened={opened}
        onClose={() => setOpened(false)}
      />
    </AppShell.Header>
  );
};
