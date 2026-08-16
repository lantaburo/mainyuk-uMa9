import type { Block } from "@/lib/blocks-types";
import { HeroBlock } from "./HeroBlock";
import { FeaturedProductsBlock } from "./FeaturedProductsBlock";
import { BannerBlock } from "./BannerBlock";
import { TestimonialBlock } from "./TestimonialBlock";
import { AboutBlock } from "./AboutBlock";
import { FeaturesBlock } from "./FeaturesBlock";
import { CtaBlock } from "./CtaBlock";
import { ContactBlock } from "./ContactBlock";
import { FaqBlock } from "./FaqBlock";
import { ProductHighlightBlock } from "./ProductHighlightBlock";
import { BlockWrapper } from "./BlockWrapper";

interface BlockRendererProps {
  blocks: Block[];
  storeSlug: string;
  whatsappNumber?: string | null;
}

export function BlockRenderer({ blocks, storeSlug, whatsappNumber }: BlockRendererProps) {
  const sorted = [...blocks].sort((a, b) => a.order - b.order);

  return (
    <>
      {sorted.map((block) => {
        let content = null;
        switch (block.type) {
          case "hero":
            content = <HeroBlock data={block.data} />;
            break;
          case "featured_products":
            content = <FeaturedProductsBlock data={block.data} storeSlug={storeSlug} />;
            break;
          case "banner":
            content = <BannerBlock data={block.data} />;
            break;
          case "testimonial":
            content = <TestimonialBlock data={block.data} />;
            break;
          case "about":
            content = <AboutBlock data={block.data} />;
            break;
          case "features":
            content = <FeaturesBlock data={block.data} />;
            break;
          case "cta":
            content = <CtaBlock data={block.data} whatsappNumber={whatsappNumber} />;
            break;
          case "contact":
            content = <ContactBlock data={block.data} whatsappNumber={whatsappNumber} />;
            break;
          case "faq":
            content = <FaqBlock data={block.data} />;
            break;
          case "product_highlight":
            content = <ProductHighlightBlock data={block.data} whatsappNumber={whatsappNumber} />;
            break;
        }
        
        return content ? (
          <BlockWrapper key={block.id} styles={block.style_overrides}>
            {content}
          </BlockWrapper>
        ) : null;
      })}
    </>
  );
}
