"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Sample related products data - replace with your actual data
const relatedProducts = [
  {
    id: 1,
    name: "Bully Stick (Pizzle) – 100% Natural Dog Chew Treat",
    description: "We are a trusted exporter and trader of Bully Sticks (Pizzle) from India, offering 100% natural, lon...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760514098_WhatsApp Image 2025-10-15 at 13.03.09_afc14320.jpg",
    slug: "bully-stick-pizzle"
  },
  {
    id: 2,
    name: "Natural Bully Stick Pizzle",
    description: "We are a leading exporter and trader of Bully Stick Pizzle (24–30 cm) from India, supplying 100% n...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760514558_WhatsApp Image 2025-10-15 at 13.10.56_6c16f7d2.jpg",
    slug: "natural-bully-stick-pizzle-"
  },
  {
    id: 3,
    name: "Bully sticks Weaves",
    description: "Bully Sticks Weaves offer a premium, long-lasting chew experience crafted from 100% natural buffalo/...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760515308_WhatsApp Image 2025-10-15 at 13.27.33_77a55e51.jpg",
    slug: "bully-sticks-weaves"
  },
  {
    id: 4,
    name: "Bully Bites",
    description: "Our Bully Bites are crafted from 100% natural buffalo/cattle pizzle, cut into bite-sized pieces and ...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760515625_WhatsApp Image 2025-10-15 at 13.32.14_4dbaf59c.jpg",
    slug: "bully-bites"
  },
  {
    id: 5,
    name: "Gullet Flat",
    description: "Our Gullet Flat Dog Chews are made from 100% natural buffalo/cattle gullet (esophagus), carefully cl...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760515809_WhatsApp Image 2025-10-15 at 13.38.36_2b0633fe.jpg",
    slug: "gullet-flat"
  },
  {
    id: 6,
    name: "Natural ear",
    description: "Our Natural Ears are premium dog chews produced from 100% natural buffalo/cattle ears, carefully cle...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760515878_WhatsApp Image 2025-10-15 at 13.40.22_9eb2f86a.jpg",
    slug: "natural-ear"
  },
  {
    id: 7,
    name: "Tripe Stick",
    description: "Our Tripe Sticks are premium single-ingredient dog treats made from 100% natural buffalo/cattle trip...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760516026_WhatsApp Image 2025-10-15 at 13.42.25_5405226f.jpg",
    slug: "tripe-stick"
  },
  {
    id: 8,
    name: "PaddyWack Braided 12-15 cm",
    description: "Our Paddywack Braided (12–15 cm) dog chews are crafted from 100% natural buffalo/cattle neck tendo...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760516211_WhatsApp Image 2025-10-15 at 13.44.33_fd68203b.jpg",
    slug: "paddywack-braided-12-15cm"
  },
  {
    id: 9,
    name: "PaddyWack twisted",
    description: "Our Paddywack Twisted Dog Chews are premium long-lasting treats produced using 100% natural buffalo/...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760516373_WhatsApp Image 2025-10-15 at 13.47.50_7a313d4a.jpg",
    slug: "paddywack-twisted"
  },
  {
    id: 10,
    name: "Blader braided",
    description: "Our Bladder Braided Dog Chews are premium single-ingredient pet treats crafted by braiding natural b...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760516524_WhatsApp Image 2025-10-15 at 13.50.24_ace754e4.jpg",
    slug: "blader-braided"
  },
  {
    id: 11,
    name: "Blader twisted",
    description: "Bladder Twisted is a natural, high-protein dog chew made from 100% dried buffalo/cattle bladder, twi...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760516642_WhatsApp Image 2025-10-15 at 13.52.18_a6a506ae.jpg",
    slug: "blader-twisted"
  },
  {
    id: 12,
    name: "Pizzle Wrap Gullet",
    description: "Our Pizzle Wrap Gullet is a high-value natural dog chew crafted by wrapping nutritious beef gullet w...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760516725_WhatsApp Image 2025-10-15 at 13.54.13_d0ff8b52.jpg",
    slug: "pizzle-wrap-gullet"
  },
  {
    id: 13,
    name: "Dried Intestine – Premium Natural Pet Chew",
    description: "Our Dried Intestine is a high-quality natural pet chew, processed under hygienic conditions and drie...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760517087_WhatsApp Image 2025-10-15 at 13.56.18_df039978.jpg",
    slug: "dried-intestine-size"
  },
  {
    id: 14,
    name: "Dried Trachea size",
    description: "We are a reliable exporter and trader of Dried Trachea from India, offering 100% natural, protein-ri...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760518064_WhatsApp Image 2025-10-15 at 14.15.06_3c04f1a2.jpg",
    slug: "dried-trachea-size"
  },
  {
    id: 15,
    name: "Dried Trachea small bits",
    description: "We are a reputed exporter and trader of Dried Trachea Small Bits from India, supplying 100% natural,...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760518134_WhatsApp Image 2025-10-15 at 14.17.15_fad7489a.jpg",
    slug: "dried-trachea-small-bits"
  },
  {
    id: 16,
    name: "Chiken feet",
    description: "We are a reliable exporter and trader of Chicken Feet for Dogs from India, offering 100% natural, pr...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760518228_WhatsApp Image 2025-10-15 at 14.17.46_fa3b264b.jpg",
    slug: "chiken-feet"
  },
  {
    id: 17,
    name: "PaddyWack wrap gullet",
    description: "We are a trusted exporter and trader of Paddywack Wrap Gullet from India, offering 100% natural, hig...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760518437_WhatsApp Image 2025-10-15 at 14.19.51_70851eee.jpg",
    slug: "paddywack-wrap-gullet"
  },
  {
    id: 18,
    name: "Pizzle Wrap Lamb Skin – Premium Natural Dog Chew",
    description: "We are a trusted exporter and trader of Pizzle Wrap Lamb Skin from India, offering 100% natural, hig...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760518609_WhatsApp Image 2025-10-15 at 14.25.07_4bfd6a1a.jpg",
    slug: "pizzle-wrap-lamp-skin"
  },
  {
    id: 19,
    name: "Lamb Skin Roll – Premium Natural Treat",
    description: "We are a reliable exporter and trader of Lamb Skin Rolls from India, offering 100% natural and high-...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760518666_WhatsApp Image 2025-10-15 at 14.25.21_0b2112ee.jpg",
    slug: "lamp-skin-roll"
  },
  {
    id: 20,
    name: "Fish Skin Stick (Code)",
    description: "We are a trusted exporter and trader of Fish Skin Stick (Cod) from India, offering high-protein, nat...",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1760518815_WhatsApp Image 2025-10-15 at 14.29.02_9ba994fe.jpg",
    slug: "fish-skin-stick-code"
  }
];

// Category data
const categories = [
  {
    name: "Dog Food",
    description: "We specialize in supplying premium-quality dog food for bulk and export orders worldwide. Our range...",
    slug: "dog-food"
  },
  {
    name: "Frozen Meat",
    description: "Delivering freshness that travels the world — our Frozen Meat category offers a wide range...",
    slug: "frozen-meat"
  },
  {
    name: "Omasum & Offal",
    description: "We specialize in the export of high-quality frozen Omasum and Offal, sourced from healthy livestock...",
    slug: "omasum-offal"
  },
  {
    name: "Dry Guts",
    description: "We supply high-quality frozen tendons and hocks, carefully processed from healthy livestock and preserved under...",
    slug: "tendons-frozen-hock"
  },
  {
    name: "Tail Hairs",
    description: "Our Premium Tail Hair Category features carefully selected Goat Tail Hair and Buffalo Tail Hair,...",
    slug: "tail-hairs"
  }
];

export default function TailHairsPage() {
  return (
    <>
      {/* Font Awesome for icons */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <div className="container">
        {/* Main Product Showcase */}
        <div className="product-showcase">
          <div className="showcase-content">
            <picture>
              <img
                src="https://alnabiexports.com//admin/Assets/uploaded-img/1759824741_tail-hair-1.jpg"
                alt="Tail Hairs - Premium Quality Products"
                className="showcase-image"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
              />
            </picture>
            <div className="showcase-overlay">
              <h1 className="showcase-title">Tail Hairs</h1>
              <div className="showcase-buttons">
                <a
                  href="https://wa.me/?text=I%20would%20like%20to%20get%20a%20quote%20for%20Tail+Hairs"
                  target="_blank"
                  className="btn btn-success"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-whatsapp"></i>
                  GET QUOTE ON WHATSAPP
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="product-description">
                <h2>About Tail Hairs</h2>
                <p></p>
                <p>Our Premium Tail Hair Category features carefully selected Goat Tail Hair and Buffalo Tail Hair, sourced from healthy livestock and processed to meet the highest industry standards. Known for their durability, strength, and natural texture, these animal fibers are widely used in various commercial and artisanal applications.</p>
                <p>Goat and buffalo tail hairs are essential materials in the manufacturing of high-quality brushes (such as cosmetic, industrial, and artists' brushes), textiles, upholstery, and traditional crafts. Each batch is thoroughly cleaned, washed, and sterilized to ensure it is free from impurities and safe for immediate use.</p>
                <p>We offer sorted and graded tail hair in different lengths and colors, accommodating bulk orders with customizable packaging for global export. Trust petfoodbuffen.com for consistent quality and reliable supply in natural animal fibers.</p>
                <p></p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="related-section">
          <div className="container">
            <div className="mb-4 bg-warning text-white p-2 px-4 rounded" style={{ backgroundColor: '#d32f2f !important' }}>
              <h4 className="mb-0">Products related To Tail Hairs</h4>
            </div>
          </div>

          <div className="related-grid">
            {relatedProducts.map((product) => (
              <div key={product.id} className="related-card">
                <div className="related-image-wrapper">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="related-image"
                  />
                </div>
                <div className="related-info">
                  <h4>{product.name}</h4>
                  <p>{product.description}</p>
                  <Link
                    href={`/product/${product.slug}`}
                    className="view-btn"
                  >
                    View Product
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Category Range Section */}
        <section className="py-5">
          <div className="container">
            <div className="mb-4 bg-warning text-white p-2 px-4 rounded" style={{ backgroundColor: '#d32f2f !important' }}>
              <h4 className="mb-0">All Category Range</h4>
            </div>

            <div className="row gy-4">
              {categories.map((category, index) => (
                <div key={index} className="col-md-4">
                  <div className="d-flex bg-dark text-white p-3 rounded">
                    <div>
                      <h6 className="text-warning">{category.name}</h6>
                      <hr style={{ borderColor: '#666' }} />
                      <p style={{ fontSize: '0.9rem' }}>
                        {category.description}
                      </p>
                      <div className="d-flex gap-2">
                        <a
                          href={`https://alnabiexports.com/category/${category.slug}`}
                          className="btn btn-outline-danger btn-sm"
                        >
                          VIEW MORE
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <style jsx>{`
        .container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        /* Product Showcase */
        .product-showcase {
          margin-bottom: 2rem;
        }

        .showcase-content {
          position: relative;
          width: 100%;
          overflow: hidden;
          border-radius: 16px;
        }

        .showcase-image {
          width: 100%;
          height: auto;
          object-fit: cover;
          display: block;
        }

        .showcase-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 2rem;
        }

        .showcase-title {
          color: white;
          font-size: 3rem;
          font-weight: bold;
          margin-bottom: 1rem;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
        }

        .btn-success {
          background-color: #25D366;
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 50px;
          font-weight: bold;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
        }

        .btn-success:hover {
          background-color: #128C7E;
          transform: scale(1.05);
        }

        /* Product Description */
        .product-description {
          padding: 2rem 0;
        }

        .product-description h2 {
          font-size: 2rem;
          color: #2c3e50;
          margin-bottom: 1rem;
        }

        .product-description p {
          color: #555;
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        /* Related Section */
        .related-section {
          margin-top: 2rem;
        }

        .related-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-top: 1.5rem;
        }

        .related-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .related-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }

        .related-image-wrapper {
          aspect-ratio: 1 / 1;
          overflow: hidden;
        }

        .related-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .related-card:hover .related-image {
          transform: scale(1.05);
        }

        .related-info {
          padding: 1rem;
        }

        .related-info h4 {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: #2c3e50;
          line-height: 1.4;
        }

        .related-info p {
          font-size: 0.85rem;
          color: #666;
          margin-bottom: 1rem;
          line-height: 1.5;
        }

        .view-btn {
          display: inline-block;
          background: #d4a373;
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          text-decoration: none;
          font-size: 0.85rem;
          transition: background 0.3s ease;
        }

        .view-btn:hover {
          background: #b8865a;
        }

        /* Category Cards */
        .bg-dark {
          background-color: #2c3e50 !important;
        }

        .text-warning {
          color: #d4a373 !important;
        }

        .btn-outline-danger {
          border: 1px solid #d32f2f;
          background: transparent;
          color: #d32f2f;
          padding: 0.25rem 0.75rem;
          border-radius: 4px;
          text-decoration: none;
          font-size: 0.8rem;
          transition: all 0.3s ease;
        }

        .btn-outline-danger:hover {
          background: #d32f2f;
          color: white;
        }

        .rounded {
          border-radius: 8px;
        }

        .py-5 {
          padding-top: 3rem;
          padding-bottom: 3rem;
        }

        .row {
          display: flex;
          flex-wrap: wrap;
          margin: -0.5rem;
        }

        .col-md-4 {
          flex: 0 0 33.333%;
          padding: 0.5rem;
        }

        .gy-4 {
          margin-top: -1rem;
        }

        .gy-4 > [class*="col-"] {
          margin-top: 1rem;
        }

        .gap-2 {
          display: flex;
          gap: 0.5rem;
        }

        @media (max-width: 992px) {
          .col-md-4 {
            flex: 0 0 50%;
          }
        }

        @media (max-width: 768px) {
          .showcase-title {
            font-size: 2rem;
          }

          .btn-success {
            padding: 0.5rem 1rem;
            font-size: 0.85rem;
          }

          .product-description h2 {
            font-size: 1.5rem;
          }

          .col-md-4 {
            flex: 0 0 100%;
          }

          .related-grid {
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          }
        }
      `}</style>
    </>
  );
}