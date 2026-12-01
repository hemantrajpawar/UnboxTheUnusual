import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductDetail from '@/components/product/ProductDetail';
import { useCatalogue } from '@/context/CatalogueContext';
import NotFound from './NotFound';
export default function ProductPage() {
  const { slug } = useParams();
  const { products, loading, error, retry } = useCatalogue();
  const product = products.find(p => p.slug === slug);
  useEffect(() => { document.title = `${product?.name || "Product"} | Unbox the Unusual`; }, [product, slug]);
  if (loading) return <p role="status" className="py-24 text-center">Loading product…</p>;
  if (error) return <div role="alert" className="py-24 text-center">Could not load this product. <button className="underline" onClick={retry}>Retry</button></div>;
  if (!product) return <NotFound/>;
  return <ProductDetail product={product}/>;
}
