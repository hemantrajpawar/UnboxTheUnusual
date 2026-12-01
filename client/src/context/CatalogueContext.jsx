import { createContext, useContext, useEffect, useState } from 'react';
import { getProducts, getCategories } from '@/api/client';
const CatalogueContext = createContext(null);
export function CatalogueProvider({ children }) {
  const [state, setState] = useState({ products: [], categories: [], loading: true, error: '' });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setState(s => ({ ...s, loading: true, error: '' }));
   Promise.all([
  getProducts(controller.signal),
  getCategories(controller.signal)
])
  .then(([products, categories]) => {

    const solarProduct = products.find(
      p => p.slug === "solar-mandala-lamp"
    );

    console.log("API Product Data:", solarProduct);
    console.log("API Support Value:", solarProduct?.support);

    if (!controller.signal.aborted) {
      setState({
        products,
        categories,
        loading: false,
        error: ''
      });
    }
  })
  .catch(error => {
    if (!controller.signal.aborted) {
      setState(s => ({
        ...s,
        loading: false,
        error: error.message
      }));
    }
  });
  }, [attempt]);
  return <CatalogueContext.Provider value={{ ...state, retry: () => setAttempt(a => a + 1) }}>{children}</CatalogueContext.Provider>;
}
export function useCatalogue() { return useContext(CatalogueContext); }
export function CatalogueStatus() {
  const { loading, error, retry } = useCatalogue();
  if (loading) return <p role="status" className="px-5 py-4 text-center text-sm text-clay">Loading catalogue…</p>;
  if (error) return <div role="alert" className="bg-sand px-5 py-4 text-center text-ink">Catalogue unavailable. {error} <button className="font-semibold underline" onClick={retry}>Retry</button></div>;
  return null;
}
