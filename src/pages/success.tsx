import { GetServerSideProps } from "next";
import Image from "next/future/image";
import Head from "next/head";
import Link from "next/link";
import Stripe from "stripe";
import { stripe } from "../lib/stripe";
import { ImageContainer, SuccessContainer } from "../styles/pages/success";

interface SuccessProps {
  costumerName: string;
  products: {
    name: string;
    imageUrl: string;
    quantity: number;
  }[];
  totalQuantity: number;
}

export default function Success({
  costumerName,
  products,
  totalQuantity,
}: SuccessProps) {
  return (
    <>
      <Head>
        <title>Compra efetuada | Ignite Shop</title>

        <meta name="robots" content="noindex" />
      </Head>

      <SuccessContainer>
        <h1>Compra efetuada!</h1>

        <div>
          {products.map((product, index) => (
            <ImageContainer key={index}>
              <Image src={product.imageUrl} width={120} height={110} alt="" />
            </ImageContainer>
          ))}
        </div>

        <p>
          Uhuul <strong>{costumerName}</strong>, sua compra de {totalQuantity}{" "}
          {totalQuantity === 1 ? "item" : "itens"} já está a caminho da sua
          casa.
        </p>

        <Link href="/">Voltar ao catálogo</Link>
      </SuccessContainer>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ query }) => {
  if (!query.session_id) {
    return {
      redirect: {
        destination: "/",
        permanent: false,
      },
    };
  }

  const sessionId = String(query.session_id);

  const session = await stripe.checkout.sessions.retrieve(sessionId, {
    expand: ["line_items", "line_items.data.price.product"],
  });

  const costumerName = session.customer_details.name;
  const products = session.line_items.data.map((item) => {
    const product = item.price.product as Stripe.Product;
    return {
      name: product.name,
      imageUrl: product.images[0],
      quantity: item.quantity,
    };
  });

  const totalQuantity = products.reduce(
    (total, product) => total + product.quantity,
    0
  );

  return {
    props: {
      costumerName,
      products,
      totalQuantity,
    },
  };
};
