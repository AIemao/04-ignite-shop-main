import axios from "axios";
import Image from "next/future/image";
import { Minus, Plus, X } from "phosphor-react";
import { useState } from "react";
import { useCart } from "../contexts/CartContext";
import {
  CartContainer,
  CartContent,
  CartFooter,
  CartHeader,
  CartItem,
  CartItems,
  CartSummary,
  CheckoutButton,
  CloseButton,
  EmptyCart,
  ItemActions,
  ItemDetails,
  ItemImage,
  QuantityButton,
  RemoveButton,
} from "../styles/components/Cart";

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Cart({ isOpen, onClose }: CartProps) {
  const {
    items,
    cartQuantity,
    cartTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const [isCreatingCheckoutSession, setIsCreatingCheckoutSession] =
    useState(false);

  async function handleCheckout() {
    try {
      setIsCreatingCheckoutSession(true);

      const lineItems = items.map((item) => ({
        price: item.defaultPriceId,
        quantity: item.quantity,
      }));

      const response = await axios.post("/api/checkout", {
        lineItems,
      });

      const { checkoutUrl } = response.data;

      window.location.href = checkoutUrl;
    } catch (err) {
      setIsCreatingCheckoutSession(false);
      alert("Falha ao redirecionar ao checkout!");
    }
  }

  if (!isOpen) return null;

  return (
    <CartContainer>
      <CartContent>
        <CartHeader>
          <h2>Sacola de compras</h2>
          <CloseButton onClick={onClose}>
            <X size={24} />
          </CloseButton>
        </CartHeader>

        {items.length === 0 ? (
          <EmptyCart>
            <p>Sua sacola está vazia</p>
          </EmptyCart>
        ) : (
          <>
            <CartItems>
              {items.map((item) => (
                <CartItem key={item.id}>
                  <ItemImage>
                    <Image
                      src={item.imageUrl}
                      width={94}
                      height={94}
                      alt={item.name}
                    />
                  </ItemImage>

                  <ItemDetails>
                    <span>{item.name}</span>
                    <strong>{item.price}</strong>

                    <ItemActions>
                      <div>
                        <QuantityButton
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={16} />
                        </QuantityButton>
                        <span>{item.quantity}</span>
                        <QuantityButton
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          <Plus size={16} />
                        </QuantityButton>
                      </div>

                      <RemoveButton onClick={() => removeFromCart(item.id)}>
                        Remover
                      </RemoveButton>
                    </ItemActions>
                  </ItemDetails>
                </CartItem>
              ))}
            </CartItems>

            <CartFooter>
              <CartSummary>
                <div>
                  <span>Quantidade</span>
                  <span>
                    {cartQuantity} {cartQuantity === 1 ? "item" : "itens"}
                  </span>
                </div>
                <div>
                  <strong>Valor total</strong>
                  <strong>{cartTotal}</strong>
                </div>
              </CartSummary>

              <CheckoutButton
                onClick={handleCheckout}
                disabled={isCreatingCheckoutSession}
              >
                {isCreatingCheckoutSession
                  ? "Finalizando..."
                  : "Finalizar compra"}
              </CheckoutButton>
            </CartFooter>
          </>
        )}
      </CartContent>
    </CartContainer>
  );
}
