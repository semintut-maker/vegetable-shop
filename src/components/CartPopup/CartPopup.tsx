/** @format */

import {
  Modal,
  Stack,
  Text,
  Button,
  Group,
  NumberInput,
  Image,
  Paper,
} from "@mantine/core";
import { IconShoppingCartOff } from "@tabler/icons-react";
import { useCart } from "../../hooks/useCart";

interface CartPopupProps {
  opened: boolean;
  onClose: () => void;
}

export const CartPopup = ({ opened, onClose }: CartPopupProps) => {
  const { cart, updateQuantity, removeItem } = useCart();

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title='Your Cart'
      size='lg'>
      {cart.length === 0 ?
        <Stack
          align='center'
          gap='md'
          py='xl'>
          <IconShoppingCartOff
            size={80}
            stroke={1.5}
            color='gray'
          />
          <Text
            size='lg'
            c='dimmed'>
            Your cart is empty
          </Text>
          <Button
            variant='light'
            onClick={onClose}>
            Continue shopping
          </Button>
        </Stack>
      : <Stack>
          {cart.map((item) => (
            <Paper
              key={item.id}
              shadow='xs'
              p='md'
              radius='md'
              withBorder>
              <Group
                align='center'
                justify='space-between'>
                <Group
                  align='center'
                  gap='md'>
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={60}
                    height={60}
                    fit='contain'
                    radius='md'
                  />
                  <Text
                    fw={500}
                    w={150}>
                    {item.name}
                  </Text>
                </Group>
                <NumberInput
                  value={item.quantity}
                  min={1}
                  onChange={(val) => updateQuantity(item.id, Number(val))}
                  style={{ width: 80 }}
                />
                <Text fw={500}>${(item.price * item.quantity).toFixed(2)}</Text>
                <Button
                  color='red'
                  size='xs'
                  onClick={() => removeItem(item.id)}>
                  Remove
                </Button>
              </Group>
            </Paper>
          ))}
          <Paper
            p='md'
            withBorder>
            <Text
              fw={700}
              size='lg'>
              Total: $
              {cart
                .reduce((sum, i) => sum + i.price * i.quantity, 0)
                .toFixed(2)}
            </Text>
          </Paper>
        </Stack>
      }
    </Modal>
  );
};
