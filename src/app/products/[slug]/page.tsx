import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SchemaOrg from "@/components/SchemaOrg";
import { SITE_CONFIG } from "@/lib/seo-data";
import { getBreadcrumbSchema } from "@/lib/schema";
import { LOCK_PRODUCTS, getLockProductBySlug } from "@/lib/products-data";

export function generateStaticParams() {
  return LOCK_PRODUCTS.map((product) => ({
    slug: product.productSlug!,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getLockProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | TechSmart Systems",
    };
  }

  return {
    title: `${product.name} | Smart & Hotel Locks | TechSmart Systems`,
    description: product.description,
    alternates: {
      canonical: `${SITE_CONFIG.url}${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | TechSmart Systems`,
      description: product.description,
      url: `${SITE_CONFIG.url}${product.slug}`,
      images: [{ url: product.image, alt: product.alt }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getLockProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Products", url: "/products" },
    { name: product.name, url: product.slug },
  ]);

  return (
    <>
      <SchemaOrg schema={breadcrumbSchema} />

      <div className="pt-24 sm:pt-28 bg-white text-[#111827]">
        {/* Breadcrumb Navigation Bar */}
        <div className="bg-slate-50 border-b border-slate-200/80 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center text-xs font-medium text-slate-500 overflow-x-auto whitespace-nowrap"
            >
              <Link href="/" className="hover:text-slate-900 transition-colors">
                Home
              </Link>
              <span className="mx-2 text-slate-400">/</span>
              <Link
                href="/products"
                className="hover:text-slate-900 transition-colors"
              >
                Products
              </Link>
              <span className="mx-2 text-slate-400">/</span>
              <span className="text-slate-900 font-semibold truncate">
                {product.name}
              </span>
            </nav>
          </div>
        </div>

        {/* Product Detail Section */}
        <section className="py-12 sm:py-20 bg-slate-50/70 border-b border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Main Heading, Description & Action Buttons */}
              <div className="lg:col-span-7 space-y-5 text-left">
                <h1 className="text-[clamp(2rem,3.5vw,3rem)] font-bold text-[#111827] tracking-tight leading-[1.18]">
                  {product.name}
                </h1>

                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-xl">
                  {product.description}
                </p>

                {/* CTA Action Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111827] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold tracking-wide uppercase transition-all shadow-sm"
                  >
                    <span>Request Free Quote</span>
                    <span>→</span>
                  </Link>

                  <a
                    href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(
                      `Hello TechSmart Systems, I would like to enquire about ${product.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-semibold transition-all shadow-sm"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.212 8.212 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.45 0-2.87-.38-4.12-1.1l-.3-.17-3.12.82.83-3.04-.19-.31a8.196 8.196 0 01-1.26-4.44c0-4.54 3.7-8.24 8.24-8.24zm4.5 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.25-1.5-1.4-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01s-.44.06-.67.31c-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1 1.04-.15 2.17-.89 2.48-1.75.3-.86.3-1.6.21-1.75-.09-.15-.25-.23-.5-.36z" />
                    </svg>
                    <span>WhatsApp Chat</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Product Image */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-white shadow-md border border-slate-200">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    className="object-contain p-6"
                    sizes="(max-width: 1024px) 100vw, 500px"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
