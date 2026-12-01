import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Products from '@/pages/Products';
import ProductPage from '@/pages/ProductPage';
import NotFound from '@/pages/NotFound';
import { CatalogueProvider } from '@/context/CatalogueContext';
const titles = { '/': 'Discover the Extraordinary', '/about': 'About Us', '/products': 'Explore Our Collection', '/contact': 'Contact Us' };
function PageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const title = titles[pathname.replace(/\/$/, '') || '/'];
    if (!pathname.startsWith('/products/')) document.title = title ? `${title} | Unbox the Unusual` : 'Unbox the Unusual';
  }, [pathname]);
  return null;
}
export default function App() {
  return <CatalogueProvider><PageTitle /><Routes><Route element={<Layout />}>
    <Route index element={<Home />} /><Route path="about" element={<About />} /><Route path="contact" element={<Contact />} /><Route path="products" element={<Products />} /><Route path="products/:slug" element={<ProductPage />} /><Route path="*" element={<NotFound />} />
  </Route></Routes></CatalogueProvider>;
}
