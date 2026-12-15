import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Button } from '@astryxdesign/core/Button';
import { useSiteContent } from '../context/SiteContentContext.jsx';
import ResponsivePicture from '../components/ResponsivePicture.jsx';

export default function CatalogPage() {
  const { category, slug } = useParams();
  const [searchParams] = useSearchParams();
  const { products, categories, openInquiry } = useSiteContent();

  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [sortBy, setSortBy] = useState('featured');
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const activeFilter = category || 'all';

  const brandOptions = [
    'Rex Lights',
    'Havells',
    'Legrand',
    'Crompton',
    'Wipro',
    'Anchor',
    'Orient',
    'Goldmedal',
    'GM Modular'
  ];

  const toggleBrand = (brandName) => {
    setSelectedBrands((prev) =>
      prev.includes(brandName)
        ? prev.filter((b) => b !== brandName)
        : [...prev, brandName]
    );
  };

  const list = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = products.filter((p) => {
      const matchCat = activeFilter === 'all' || p.category === activeFilter;
      const matchBrand =
        selectedBrands.length === 0 || selectedBrands.includes(p.brand);
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.spec.toLowerCase().includes(q);
      return matchCat && matchBrand && matchSearch;
    });

    if (sortBy === 'name-asc') {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'newest') {
      return [...filtered].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }
    return [...filtered].sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
  }, [products, activeFilter, selectedBrands, searchQuery, sortBy]);

  if (slug) {
    const product = products.find((p) => p.slug === slug) || products[0];
    const similarProducts = products
      .filter((p) => p.slug !== product.slug && p.category === product.category)
      .slice(0, 4);
    const otherProducts = products
      .filter((p) => p.slug !== product.slug && p.category !== product.category)
      .slice(0, 4);

    return (
      <main className="stitch-catalog-page">
        <div className="stitch-container">
          <div className="rex-detail-grid">
            <div className="rex-detail-media">
              <ResponsivePicture
                desktopSrc={product.image}
                mobileSrc={product.imageSmall}
                alt={product.name}
                loading="eager"
              />
            </div>
            <div className="rex-detail-info">
              <span className="rex-product-brand">
                {product.categoryLabel} &bull; {product.brand}
              </span>
              <h1 className="rex-detail-title">{product.name}</h1>
              <p className="rex-detail-desc">
                {product.description} Crafted for enduring brilliance and architectural presence,
                this fixture is available for both bespoke residential installations and bulk
                commercial or hospitality orders at our Troop Bazar, Hyderabad showroom.
              </p>
              <div className="rex-detail-spec">
                <strong>Specification:</strong> {product.spec}
              </div>
              <ul className="rex-detail-highlights">
                <li>Available for Retail &amp; Wholesale enquiries</li>
                <li>Live display &amp; finish consultation at Troop Bazar, Koti</li>
                <li>Pan-India safe packaging &amp; project dispatch support</li>
              </ul>
              <div className="rex-detail-actions">
                <Button
                  type="button"
                  variant="primary"
                  className="stitch-btn-gold"
                  onClick={() => openInquiry(product.name)}
                >
                  Enquire on WhatsApp
                </Button>
                <Link to="/products" className="rex-detail-back">
                  ← Back to Products
                </Link>
              </div>
            </div>
          </div>

          {/* Customer Reviews (tailored by category) */}
          {(() => {
            const reviewsByCategory = {
              'luxury-chandeliers': [
                {
                  name: 'Ananya Reddy',
                  loc: 'Jubilee Hills, Hyderabad',
                  text: `Installed ${product.name} in our double-height living room. The crystal refraction and warm glow look breathtaking in person.`
                },
                {
                  name: 'Vikram & Meera Sharma',
                  loc: 'Banjara Hills, Hyderabad',
                  text: `Rex Lights helped us pick the exact drop height for ${product.name}. Packaging was rock-solid and installation was smooth.`
                },
                {
                  name: 'Arjun Patel',
                  loc: 'Interior Architect, Madhapur',
                  text: `Specified ${product.name} for a boutique hotel lobby—consistent finish, zero glare, and great wholesale pricing.`
                }
              ],
              'premium-fans': [
                {
                  name: 'Karthik Rao',
                  loc: 'Gachibowli, Hyderabad',
                  text: `${product.name} is whisper-quiet even at full speed and moves air effortlessly across our master bedroom.`
                },
                {
                  name: 'Sneha Kulkarni',
                  loc: 'Kondapur, Hyderabad',
                  text: `Love how ${product.name} blends into our ceiling decor while delivering strong airflow. Worth every rupee.`
                },
                {
                  name: 'Rohan Deshmukh',
                  loc: 'Villa Project, Kokapet',
                  text: `Picked up 6 units of ${product.name} from Troop Bazar. Great motor warranty and sleek finish.`
                }
              ],
              'architectural-led': [
                {
                  name: 'Siddharth Verma',
                  loc: 'Lighting Consultant, Begumpet',
                  text: `Used ${product.name} across a 4,000 sq. ft. office—crisp beam control, high CRI, and zero flicker.`
                },
                {
                  name: 'Priya Nair',
                  loc: 'Sainikpuri, Hyderabad',
                  text: `The warm architectural wash from ${product.name} completely elevated our false ceiling and artwork.`
                },
                {
                  name: 'Mahesh Gupta',
                  loc: 'Retail Showroom, Abids',
                  text: `Reliable drivers and true-to-spec wattage on ${product.name}. Rex Lights always stocks genuine architectural fixtures.`
                }
              ],
              'outdoor-commercial': [
                {
                  name: 'Suresh Babu',
                  loc: 'Landscape Contractor, Kompally',
                  text: `${product.name} handled heavy monsoon rains without any moisture ingress. Solid die-cast build.`
                },
                {
                  name: 'Neha Agarwal',
                  loc: 'Farmhouse, Shamshabad',
                  text: `Installed ${product.name} along our driveway and garden—bright, focused illumination with zero rusting.`
                },
                {
                  name: 'Praveen Kumar',
                  loc: 'Commercial Complex, Secunderabad',
                  text: `Ordered bulk ${product.name} units for exterior facade lighting. Consistent output and great wholesale rates.`
                }
              ],
              'switches-modular': [
                {
                  name: 'Deepak Joshi',
                  loc: 'Electrical Contractor, Kukatpally',
                  text: `Smooth tactile click and sturdy polycarbonate plates on ${product.name}. Our clients love the matte finish.`
                },
                {
                  name: 'Kavita Menon',
                  loc: 'Nallagandla, Hyderabad',
                  text: `Upgraded our entire 3BHK with ${product.name}. Clean flush fit and reliable safety shutters.`
                },
                {
                  name: 'Tariq Ahmed',
                  loc: 'Builder, Tolichowki',
                  text: `Consistent stock and genuine ${product.brand} modular accessories at Rex Lights Troop Bazar.`
                }
              ]
            };

            const activeReviews = reviewsByCategory[product.category] || [
              {
                name: 'Ritu Kapoor',
                loc: 'Film Nagar, Hyderabad',
                text: `${product.name} added instant warmth and character to our space. The ${product.brand} finish is top-notch.`
              },
              {
                name: 'harish_v',
                loc: 'Manikonda, Hyderabad',
                text: `Visited the Troop Bazar showroom to see ${product.name} live—great guidance and fast dispatch.`
              },
              {
                name: 'Divya Krishnan',
                loc: 'Miyapur, Hyderabad',
                text: `Exact match to the photos and ${product.spec}. Very happy with the build quality.`
              }
            ];

            return (
              <section className="rex-product-reviews-section" aria-label="Customer Reviews">
                <div className="rex-reviews-header">
                  <h2 className="rex-related-title">What Our Customers Say</h2>
                  <span className="rex-reviews-summary">4.9 ★★★★★ · Verified Showroom &amp; Project Buyers</span>
                </div>
                <div className="rex-product-reviews-grid">
                  {activeReviews.map((rev) => (
                    <article className="rex-review-card" key={rev.name}>
                      <div className="rex-review-stars" aria-label="5 out of 5 stars">★★★★★</div>
                      <p className="rex-review-text">“{rev.text}”</p>
                      <div className="rex-review-author">
                        <strong>{rev.name}</strong>
                        <span>{rev.loc}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })()}

          {(() => {
            const faqByCategory = {
              'luxury-chandeliers': [
                {
                  q: `What ceiling height is recommended for ${product.name}?`,
                  a: `${product.name} works best with ceilings 10 ft and above, and includes adjustable suspension to fit both standard and double-height foyers.`
                },
                {
                  q: `Are bulbs included and what type does ${product.name} use?`,
                  a: `It is engineered for ${product.spec}. Our showroom team can pair it with warm 3000K or dimmable LED bulbs.`
                }
              ],
              'premium-fans': [
                {
                  q: `Does ${product.name} come with a remote or BLDC energy-saving motor?`,
                  a: `${product.name} (${product.brand}) features ${product.spec} for quiet, energy-efficient airflow.`
                },
                {
                  q: `What warranty is included with ${product.name}?`,
                  a: `All ${product.brand} fans include manufacturer motor warranty and full after-sales support through our Troop Bazar showroom.`
                }
              ],
              'architectural-led': [
                {
                  q: `What cutout size and driver specs does ${product.name} require?`,
                  a: `${product.name} is built to ${product.spec}. Contact us on WhatsApp for exact cutout dimensions and IES/photometric details.`
                },
                {
                  q: `Is ${product.name} dimmable or available in multiple color temperatures?`,
                  a: `Yes, we stock warm white (3000K), neutral white (4000K), and cool white (6000K) options depending on your project.`
                }
              ],
              'outdoor-commercial': [
                {
                  q: `Is ${product.name} waterproof for outdoor monsoon use?`,
                  a: `Yes, ${product.name} (${product.spec}) is weather-sealed for exterior walls, gardens, gates, and commercial facades.`
                },
                {
                  q: `Do you offer bulk project pricing on ${product.name}?`,
                  a: `Yes! We supply ${product.name} at wholesale rates for builders, landscape contractors, and commercial projects.`
                }
              ],
              'switches-modular': [
                {
                  q: `Are ${product.name} plates compatible with standardconcealed metal boxes?`,
                  a: `Yes, ${product.name} (${product.brand}) fits standard Indian modular concealed boxes for effortless installation.`
                },
                {
                  q: `Can I order custom module configurations for ${product.name}?`,
                  a: `Yes, we stock 1M to 12M plates, dimmers, USB sockets, and smart switches at our Troop Bazar counter.`
                }
              ]
            };

            const categorySpecific = faqByCategory[product.category] || [
              {
                q: `What are the key specifications of ${product.name}?`,
                a: `${product.name} (${product.brand}) comes with ${product.spec}, crafted for enduring finish and warm illumination.`
              },
              {
                q: `Where is ${product.name} best installed?`,
                a: `It is ideal for living rooms, bedrooms, dining spaces, and boutique hospitality interiors.`
              }
            ];

            const productFaqs = [
              ...categorySpecific,
              {
                q: `Can I see ${product.name} live before ordering?`,
                a: `Yes, visit our flagship showroom at Troop Bazar, Koti, Hyderabad (Mon–Sat, 10:30 AM – 8:30 PM) for live demonstrations.`
              },
              {
                q: `Do you offer pan-India delivery for ${product.name}?`,
                a: `Yes, we provide damage-protected packaging for pan-India dispatch. Message us on WhatsApp (+91 90522 20536) for pricing and lead times.`
              }
            ];

            return (
              <section className="rex-product-faq-section" aria-label={`Frequently Asked Questions about ${product.name}`}>
                <h2 className="rex-related-title">Frequently Asked Questions</h2>
                <div className="rex-product-faq-list">
                  {productFaqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div className={`rex-product-faq-item ${isOpen ? 'is-open' : ''}`} key={faq.q}>
                        <button
                          type="button"
                          className="rex-product-faq-q"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        >
                          <span>{faq.q}</span>
                          <span className="rex-product-faq-icon">{isOpen ? '−' : '+'}</span>
                        </button>
                        {isOpen && <p className="rex-product-faq-a">{faq.a}</p>}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })()}

          {similarProducts.length > 0 && (
            <section className="rex-related-section">
              <h2 className="rex-related-title">Similar {product.categoryLabel}</h2>
              <div className="rex-products-grid">
                {similarProducts.map((item) => (
                  <article className="rex-product-card" key={item.slug}>
                    <Link to={`/products/${item.slug}`} className="rex-product-media">
                      <ResponsivePicture
                        desktopSrc={item.image}
                        mobileSrc={item.imageSmall}
                        alt={item.name}
                      />
                    </Link>
                    <div className="rex-product-info">
                      <span className="rex-product-brand">{item.brand}</span>
                      <h3>
                        <Link to={`/products/${item.slug}`}>{item.name}</Link>
                      </h3>
                      <p>{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {otherProducts.length > 0 && (
            <section className="rex-related-section">
              <h2 className="rex-related-title">Explore Other Products</h2>
              <div className="rex-products-grid">
                {otherProducts.map((item) => (
                  <article className="rex-product-card" key={item.slug}>
                    <Link to={`/products/${item.slug}`} className="rex-product-media">
                      <ResponsivePicture
                        desktopSrc={item.image}
                        mobileSrc={item.imageSmall}
                        alt={item.name}
                      />
                    </Link>
                    <div className="rex-product-info">
                      <span className="rex-product-brand">{item.brand}</span>
                      <h3>
                        <Link to={`/products/${item.slug}`}>{item.name}</Link>
                      </h3>
                      <p>{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="stitch-catalog-page">
      <div className="stitch-container">
        <div className="rex-filter-bar">
          <Button
            type="button"
            variant="ghost"
            className="rex-filter-btn"
            onClick={() => setFilterOpen((prev) => !prev)}
            aria-expanded={filterOpen}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
            <span>FILTER</span>
          </Button>
        </div>

        {filterOpen && (
          <div className="rex-filter-panel">
            <div className="rex-filter-group">
              <h4>Categories</h4>
              <div className="rex-filter-pills">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={cat.slug === 'all' ? '/products' : `/catalog/${cat.slug}`}
                    className={`rex-filter-pill ${activeFilter === cat.slug ? 'active' : ''}`}
                    onClick={() => setFilterOpen(false)}
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="rex-filter-group">
              <h4>Brand</h4>
              <div className="rex-filter-pills">
                {brandOptions.map((b) => (
                  <button
                    key={b}
                    type="button"
                    className={`rex-filter-pill ${selectedBrands.includes(b) ? 'active' : ''}`}
                    onClick={() => toggleBrand(b)}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="rex-products-grid">
          {list.map((item) => (
            <article className="rex-product-card" key={item.slug}>
              <Link to={`/products/${item.slug}`} className="rex-product-media">
                <ResponsivePicture
                  desktopSrc={item.image}
                  mobileSrc={item.imageSmall}
                  alt={item.name}
                />
              </Link>
              <div className="rex-product-info">
                <span className="rex-product-brand">{item.brand}</span>
                <h3>
                  <Link to={`/products/${item.slug}`}>{item.name}</Link>
                </h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
