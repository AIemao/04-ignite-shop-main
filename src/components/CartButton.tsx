import { Handbag } from "phosphor-react";
import { useCart } from "../contexts/CartContext";
import {
  CartButtonContainer,
  CartItemCount,
} from "../styles/components/CartButton";

interface CartButtonProps {
  onClick: () => void;
}

export function CartButton({ onClick }: CartButtonProps) {
  const { cartQuantity } = useCart();

  return (
    <CartButtonContainer onClick={onClick} type="button">
      <Handbag size={24} />
      {cartQuantity > 0 && <CartItemCount>{cartQuantity}</CartItemCount>}
    </CartButtonContainer>
  );
}
