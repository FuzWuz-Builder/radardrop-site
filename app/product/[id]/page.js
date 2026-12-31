
import { notFound } from "next/navigation";
import { products, findProduct } from "@/lib/products";
import ProductTracker from "@/components/ProductTracker";

export function generateStaticParams() {
  return products.map(product => ({
    id: product.id
  }));
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = findProduct(id);

  if (!product) {
    notFound();
  }

  return <ProductTracker product={product} />;
}

