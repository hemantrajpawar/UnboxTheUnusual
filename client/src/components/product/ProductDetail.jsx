import ProductHero from "@/components/product/ProductHero";
import Pricing from "@/components/product/Pricing";
import GallerySection from "@/components/product/GallerySection";
import StepsAndApps from "@/components/product/StepsAndApps";
import CustomSupport from "@/components/product/CustomSupport";
import Faq from "@/components/product/Faq";
import InquiryBar from "@/components/product/InquiryBar";

export default function ProductDetail({ product }) {
  return (
    <>
      <ProductHero product={product} />
      <Pricing product={product} />
      <GallerySection product={product} />
      <StepsAndApps product={product} />
      <CustomSupport product={product} />
      <Faq product={product} />
      <InquiryBar product={product} />
    </>
  );
}