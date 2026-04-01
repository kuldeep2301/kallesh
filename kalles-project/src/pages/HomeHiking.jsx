import React, { useState } from "react";
import { Link } from "react-router-dom"; // Link ઈમ્પોર્ટ કરવું જરૂરી છે
import styles from "./HomeHiking.module.css";
import { 
  FiSearch, FiUser, FiHeart, FiShoppingCart, 
  FiTruck, FiRotateCcw, FiCreditCard, FiHeadphones, FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiMapPin, FiMail, FiPhone , FiArrowRight, FiX
} from "react-icons/fi";

export default function HomeHiking() {
  const [showDemos, setShowDemos] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const hotspotList = [
    { id: 'sp1', posClass: styles.spotPosOne, name: 'Hiking Backpack', price: '$120.00', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=300' },
    { id: 'sp2', posClass: styles.spotPosTwo, name: 'Trekking Poles', price: '$55.00', img: 'https://images.unsplash.com/photo-1601633519881-2287f73587b1?q=80&w=300' },
    { id: 'sp3', posClass: styles.spotPosThree, name: 'Water Bottle', price: '$25.00', img: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?q=80&w=300' },
    { id: 'sp4', posClass: styles.spotPosFour, name: 'Portable Binoculars', price: '$85.00', img: 'https://images.unsplash.com/photo-1511994298241-608e28f14f66?q=80&w=300' }
  ];

  const allDemos = [
    { name: "Home Hiking", badge: "New", bType: styles.badgeNew, path: "/home-hiking", img: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=400" },
    { name: "Home Digital", badge: "New", bType: styles.badgeNew, path: "/home-digital", img: "https://images.unsplash.com/photo-1526733158272-a1b4212cd0fc?q=80&w=400" },
    { name: "Home Fashion default", path: "/home-fashion", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=400" },
    { name: "Multi brand", badge: "Hot", bType: styles.badgeHot, path: "/multi-brand", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=400" },
    { name: "Home POD", path: "/home-pod", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400" },
    { name: "Home Barber", path: "/home-barber", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=400" },
    { name: "Home Cosmetic", path: "/home-cosmetic", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=400" },
    { name: "Home Drone", path: "/home-drone", img: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?q=80&w=400" },
    { name: "Home Electric Vertical", path: "/home-electric-vertical", img: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=400" },
    { name: "Home Flower", path: "/home-flower", img: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=400" },
    ...Array.from({ length: 37 }).map((_, i) => ({
      name: `Home Demo ${i + 11}`,
      path: `/home-demo-${i + 11}`,
      img: `https://picsum.photos/400/500?random=${i + 100}`
    }))
  ];

  const visibleDemos = isExpanded ? allDemos : allDemos.slice(0, 10);
  const [openSpot, setOpenSpot] = useState(null);
  const toggleSpot = (id) => { setOpenSpot(openSpot === id ? null : id); };

  return (
    <>
    
      {showDemos && (
        <div className={styles.demoOverlay}>
          <div className={styles.closeBtn} onClick={() => { setShowDemos(false); setIsExpanded(false); }}>
            <FiX />
          </div>
          
          <h1 style={{ textAlign: 'center', fontWeight: '800', marginBottom: '40px' }}>Choose A Demo</h1>
          
          <div className={styles.demoGrid}>
            {visibleDemos.map((demo, index) => (
              <Link 
                to={demo.path} 
                key={index} 
                className={styles.demoItem} 
                style={{ textDecoration: 'none', color: 'inherit' }}
                onClick={() => { setShowDemos(false); setIsExpanded(false); }}
              >
                <div className={styles.demoImgWrapper}>
                  <img src={demo.img} alt={demo.name} className={styles.demoImg} />
                  {demo.badge && <span className={`${styles.badge} ${demo.bType}`}>{demo.badge}</span>}
                </div>
                <p className={styles.demoName}>{demo.name}</p>
              </Link>
            ))}
          </div>
          
          {!isExpanded && (
            <div style={{ textAlign: 'center', margin: '40px 0' }}>
              <button 
                className={styles.btn} 
                onClick={(e) => {
                  e.stopPropagation(); 
                  setIsExpanded(true);
                }}
                style={{ padding: '15px 60px', fontSize: '16px' }}
              >
                VIEW ALL DEMOS (47+)
              </button>
            </div>
          )}
        </div>
      )}

      <div className={styles.container}>
        <nav className={styles.navbar}>
          <div className={styles.logo}>kalles</div>
          <ul className={styles.menu}>
         <li onMouseEnter={() => setShowDemos(true)}>Home</li>
            <li>Shop</li>
            <li>Products</li>
            <li>Sale</li>
            <li>Pages</li>
            <li>Lookbook</li>
            <li>Blog</li>
          </ul>
          <div className={styles.navIcons}>
            <FiSearch />
            <FiUser />
            <FiHeart />
            <FiShoppingCart />
          </div>
        </nav>

        <div className={styles.hero}>
          <p className={styles.sale}>SALE UP TO 50% OFF</p>
          <h1 className={styles.title}>RUCKSACKS</h1>
          <button className={styles.btn}>PURCHASE NOW</button>
        </div>
      </div>

      <section className={styles.featuresContainer}>
        <h2 className={styles.welcomeTitle}>Welcome to Kalles Hiking</h2>
        <p className={styles.welcomeDesc}>
          I feel so proud of my website now! I want everyone to see it and find myself sharing the link anywhere I can. 
          I feel so relieved that this foundational part of my business is finally 'done' and the best part.
        </p>
        <div className={styles.featuresGrid}>
          <div className={styles.featureBox}>
            <FiTruck className={styles.featureIcon} />
            <h3 className={styles.featureTitle}>Free Shipping</h3>
            <p className={styles.featureSub}>on all orders over $100</p>
          </div>
          <div className={styles.featureBox}>
            <FiRotateCcw className={styles.featureIcon} />
            <h3 className={styles.featureTitle}>Easy & Fast Return</h3>
            <p className={styles.featureSub}>30 days money guarantee</p>
          </div>
          <div className={styles.featureBox}>
            <FiCreditCard className={styles.featureIcon} />
            <h3 className={styles.featureTitle}>100% Secure Payment</h3>
            <p className={styles.featureSub}>Paypal / Mastercard / Visa</p>
          </div>
          <div className={styles.featureBox}>
            <FiHeadphones className={styles.featureIcon} />
            <h3 className={styles.featureTitle}>24/7 Customer Help</h3>
            <p className={styles.featureSub}>Online customer support</p>
          </div>
        </div>
      </section>

      <section className={styles.productSection}>
        <div className={styles.largeImageContainer}>
          <img 
            src="https://images.unsplash.com/photo-1533240332313-0db49b459ad6" 
            alt="Hiking Backpack" 
            className={styles.largeImage} 
          />
        </div>
        <div className={styles.productGrid}>
          {/* Product 1 */}
          <div className={styles.productCard}>
            <div className={styles.imgWrapper}>
              <img src="https://images.unsplash.com/photo-1549466699-9773f2803e6b?q=80&w=500" alt="LED Bulb" />
            </div>
            <h4 className={styles.productName}>LED Bulb for Hiking</h4>
            <p className={styles.productPrice}>$47.50</p>
            <div className={styles.colorDots}>
              <span className={styles.dot} style={{ backgroundColor: '#ccc' }}></span>
              <span className={styles.dot} style={{ backgroundColor: '#a3c1da' }}></span>
              <span className={styles.dot} style={{ backgroundColor: '#ff4500' }}></span>
            </div>
          </div>

          <div className={styles.productCard}>
            <div className={styles.imgWrapper}>
              <img src="https://images.unsplash.com/photo-1511994298241-608e28f14f66?q=80&w=500" alt="Binocular" />
            </div>
            <h4 className={styles.productName}>Adventure Binocular</h4>
            <p className={styles.productPrice}>$65.00</p>
          </div>

          <div className={styles.productCard}>
            <div className={styles.imgWrapper}>
              <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500" alt="Trekking Shoe" />
            </div>
            <h4 className={styles.productName}>Trekking Leather Shoe</h4>
            <p className={styles.productPrice}>$47.50</p>
          </div>
         
          <div className={styles.productCard}>
            <div className={styles.imgWrapper}>
              <img src="https://images.unsplash.com/photo-1591485423007-765bde4139ef?q=80&w=500" alt="Portable Knife" />
            </div>
            <h4 className={styles.productName}>Portable Hiking</h4>
            <p className={styles.productPrice}>$45.00</p>
          </div>
        </div>
      </section>

      <div className={styles.spotSectionWrapper}>
        <img 
          src="https://images.unsplash.com/photo-1501555088652-021faa106b9b" 
          alt="Hiking Scene" 
          className={styles.spotMainImg}
        />
        {hotspotList.map((item) => (
          <div 
            key={item.id} 
            className={`${styles.spotYellowDot} ${item.posClass}`}
            onClick={() => toggleSpot(item.id)}
          >
            {openSpot === item.id && (
              <div className={styles.spotProductPopup}>
                <img src={item.img} alt={item.name} className={styles.spotPopupImg} />
                <h5 className={styles.spotItemName}>{item.name}</h5>
                <p className={styles.spotItemPrice}>{item.price}</p>
              </div>
            )}
          </div>
        ))}
  </div>

<section className={styles.needSectionWrapper}>
  <h2 className={styles.needTitle}>Choose What You Need</h2>
  <p className={styles.needDesc}>Product to survive toughest challenges.</p>

  <div className={styles.needGrid}>
    <div className={styles.needCard}>
      <div className={styles.needImgBox}>
        <img src="https://images.unsplash.com/photo-1549466699-9773f2803e6b?q=80&w=400" alt="Bulb" className={styles.needImg} />
      </div>
      <h4 className={styles.needName}>LED Bulb for Hiking</h4>
      <p className={styles.needPrice}>$47.50</p>
      <div className={styles.colorDots}>
        <span className={styles.dot} style={{ backgroundColor: '#ccc' }}></span>
        <span className={styles.dot} style={{ backgroundColor: '#a3c1da' }}></span>
        <span className={styles.dot} style={{ backgroundColor: '#ff4500' }}></span>
      </div>
    </div>

    
    <div className={styles.needCard}>
      <div className={styles.needImgBox}>
        <img src="https://images.unsplash.com/photo-1511994298241-608e28f14f66?q=80&w=400" alt="Binoculars" className={styles.needImg} />
      </div>
      <h4 className={styles.needName}>Adventure Binocular</h4>
      <p className={styles.needPrice}>$65.00</p>
    </div>

    
    <div className={styles.needCard}>
      <div className={styles.needImgBox}>
        <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400" alt="Shoe" className={styles.needImg} />
      </div>
      <h4 className={styles.needName}>Trekking Leather Shoe</h4>
      <p className={styles.needPrice}>$47.50</p>
    </div>

    <div className={styles.needCard}>
      <div className={styles.needImgBox}>
        <img src="https://images.unsplash.com/photo-1594494006614-209199c7fe50?q=80&w=400" alt="Knife" className={styles.needImg} />
      </div>
      <h4 className={styles.needName}>Portable Hiking Knife</h4>
      <p className={styles.needPrice}>$45.00</p>
    </div>

    <div className={styles.needCard}>
      <span className={styles.discountBadge}>-24%</span>
      <div className={styles.needImgBox}>
        <img src="https://images.unsplash.com/photo-1521330784804-9ca074668b5a?q=80&w=400" alt="Compass" className={styles.needImg} />
      </div>
      <h4 className={styles.needName}>Survival Compass</h4>
      <p className={styles.needPrice}>$35.00</p>
    </div>

    <div className={styles.needCard}>
      <span className={styles.discountBadge}>-24%</span>
      <div className={styles.needImgBox}>
        <img src="https://images.unsplash.com/photo-1517611036067-270b201f9b33?q=80&w=400" alt="Bag" className={styles.needImg} />
      </div>
      <h4 className={styles.needName}>Waterproof Hiking Bag</h4>
      <p className={styles.needPrice}>$95.00</p>
    </div>

    <div className={styles.needCard}>
      <span className={styles.discountBadge}>-17%</span>
      <div className={styles.needImgBox}>
        <img src="https://images.unsplash.com/photo-1627993092524-7463f044d47c?q=80&w=400" alt="Tent" className={styles.needImg} />
      </div>
      <h4 className={styles.needName}>Emergency Tent</h4>
      <p className={styles.needPrice}>$110.00</p>
    </div>

    <div className={styles.needCard}>
      <div className={styles.needImgBox}>
        <img src="https://images.unsplash.com/photo-1601633519881-2287f73587b1?q=80&w=400" alt="Pole" className={styles.needImg} />
      </div>
      <h4 className={styles.needName}>Trekking Pole</h4>
      <p className={styles.needPrice}>$42.00</p>
    </div>

  </div>
</section>

<section className={styles.blogSectionWrapper}>
  <h2 className={styles.blogTitle}>Bring Hiking To World</h2>
  <p className={styles.blogSubTitle}>Read our latest news and event here.</p>

  <div className={styles.blogGrid}>
    <div className={styles.blogCard}>
      <div className={styles.blogImgBox}>
        <img 
          src="https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=800" 
          alt="Hiking Food" 
          className={styles.blogImg} 
        />
      </div>
      <p className={styles.blogMeta}>By <span>admin</span> on December 30, 2025</p>
      <h3 className={styles.blogHeading}>Hiking Food And Equipment</h3>
      <p className={styles.blogExcerpt}>
        It is essential enough food is taken to maintain both energy and health. 
        As with gear, weight is critical. Conseque...
      </p>
    </div>

    <div className={styles.blogCard}>
      <div className={styles.blogImgBox}>
        <img 
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800" 
          alt="Hiking Checklist" 
          className={styles.blogImg} 
        />
      </div>
      <p className={styles.blogMeta}>By <span>admin</span> on December 30, 2025</p>
      <h3 className={styles.blogHeading}>Our Hiking Checklist!</h3>
      <p className={styles.blogExcerpt}>
        Primarily we want to show you what equipment and nutrition we are out and about. 
        The market for outdoor products ha...
      </p>
    </div>
  </div>
</section>

<section className={styles.tentHeroWrapper}>
 <img 
  src="https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?q=80&w=1920" 
  alt="View from Tent" 
  className={styles.tentHeroImg} 
/>

  <div className={styles.tentHeroContent}>
    <p className={styles.tentSaleText}>SALE UP TO 50% OFF</p>
    <h1 className={styles.tentMainTitle}>SAVE ON CAMP</h1>
    <button className={styles.tentActionBtn}>START TO SHOP</button>
  </div>
</section>

  <div className={styles.ftBrandSection}>
    <div className={styles.ftBrandName}>LOUIS VUITTON</div>
    <div className={styles.ftBrandName}>SÉZANE</div>
    <div className={styles.ftBrandName}>ZARA</div>
    <div className={styles.ftBrandName}>Bershka</div>
    <div className={styles.ftBrandName}>terranova</div>
  </div>

  <footer className={styles.ftMainContainer}>
    <div className={styles.ftColumn}>
      <div className={styles.ftLogoText}>kalles</div>
      <ul className={styles.ftAddressInfo}>
        <li><FiMapPin /> 184 Main Rd E, St Albans VIC 3021, Australia</li>
        <li><FiMail /> contact@company.com</li>
        <li><FiPhone /> +001 2233 456</li>
      </ul>
      <div className={styles.ftSocialBox}>
        <FiFacebook /> <FiTwitter /> <FiInstagram /> <FiYoutube />
      </div>
    </div>

    <div className={styles.ftColumn}>
      <h4 className={styles.ftHeading}>Categories</h4>
      <ul className={styles.ftLinkList}>
        <li>Men</li>
        <li>Women</li>
        <li>Accessories</li>
        <li>Shoes</li>
        <li>Watch</li>
        <li>Dress</li>
      </ul>
    </div>

    <div className={styles.ftColumn}>
      <h4 className={styles.ftHeading}>Information</h4>
      <ul className={styles.ftLinkList}>
        <li>About us</li>
        <li>Contact us</li>
        <li>Privacy Policy</li>
        <li>Shipping & Delivery</li>
        <li>Terms & Conditions</li>
        <li>Returns & Exchanges</li>
      </ul>
    </div>

    <div className={styles.ftColumn}>
      <h4 className={styles.ftHeading}>Quick links</h4>
      <ul className={styles.ftLinkList}>
        <li>Store Location</li>
        <li>Latest Posts</li>
        <li>My Account</li>
        <li>Size Guide</li>
        <li>FAQs</li>
        <li>FAQs 2</li>
      </ul>
    </div>

    <div className={styles.ftColumn} style={{ flex: 1.5 }}>
      <h4 className={styles.ftHeading}>Newsletter Signup</h4>
      <p className={styles.ftNewsletterDesc}>Subscribe to our newsletter and get 10% off your first purchase</p>
      <div className={styles.ftInputGroup}>
        <input type="email" placeholder="Your email address..." className={styles.ftEmailInput} />
        <button className={styles.ftSubmitBtn}>Subscribe</button>
      </div>
      <div style={{ marginTop: '20px', fontSize: '12px', opacity: 0.6 }}>
        McAfee Secure | Norton | VeriSign | TRUSTe
      </div>
    </div>
  </footer>

  <div className={styles.ftBottomBar}>
    <p>All Rights Reserved © 2026 <span style={{ color: '#ffc107' }}>Kalles</span> - Developed by The4</p>
    <div className={styles.ftNavLinks}>
      <span>Home</span>
      <span>Shop</span>
      <span>About</span>
      <span>Contact</span>
      <span>Blog</span>
    </div>
  </div>
</>
  );
}