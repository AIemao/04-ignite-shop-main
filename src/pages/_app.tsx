import { AppProps } from "next/app";
import { useState } from "react";
import { globalStyles } from "../styles/global";

import logoImg from "../assets/logo.svg";
import { Container, Header } from "../styles/pages/app";

import Image from "next/future/image";
import Link from "next/link";
import { Cart } from "../components/Cart";
import { CartButton } from "../components/CartButton";
import { CartProvider } from "../contexts/CartContext";

globalStyles();

function App({ Component, pageProps }: AppProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);

  function handleOpenCart() {
    setIsCartOpen(true);
  }

  function handleCloseCart() {
    setIsCartOpen(false);
  }

  return (
    <CartProvider>
      <Container>
        <Header>
          <Link href="/">
            <Image src={logoImg} alt="" />
          </Link>

          <CartButton onClick={handleOpenCart} />
        </Header>

        <Component {...pageProps} />

        <Cart isOpen={isCartOpen} onClose={handleCloseCart} />
      </Container>
    </CartProvider>
  );
}

export default App;
