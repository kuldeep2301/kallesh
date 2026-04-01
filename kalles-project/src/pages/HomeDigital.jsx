import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./HomeDigital.module.css";
import { FiSearch, FiUser, FiHeart, FiShoppingCart, FiX, FiArrowRight, FiTruck, FiHeadphones, FiRefreshCcw, FiMail, FiMapPin } from "react-icons/fi";

export default function HomeDigital() {
  const [showDemos, setShowDemos] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const allDemos = [
    { name: "Home Hiking", path: "/home-hiking", img: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=400" },
    { name: "Home Digital", path: "/home-digital", img: "https://images.unsplash.com/photo-1526733158272-a1b4212cd0fc?q=80&w=400" },
    { name: "Home Fashion default", path: "/home3", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=400" },
    { name: "Multi brand", badge: "Hot", bType: styles.badgeHot, path: "/home4", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=400" },
    { name: "Home POD", path: "/home5", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400" },
    { name: "Home Barber", path: "/home6", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=400" },
    { name: "Home Cosmetic", path: "/home7", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=400" },
    { name: "Home Drone", path: "/home8", img: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?q=80&w=400" },
    { name: "Home Electric Vertical", path: "/home9", img: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=400" },
    { name: "Home Flower", path: "/home10", img: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=400" },
    ...Array.from({ length: 37 }).map((_, i) => ({
      name: `Home Demo ${i + 11}`,
      path: `/home${i + 11}`,
      img: `https://picsum.photos/400/500?random=${i + 100}`
    }))
  ];


  const products = [
    {
      img: "https://images.unsplash.com/photo-1581093458791-9d3c7c1b4c6b?q=80&w=400",
      name: "Video & Air Quality Monitor",
      oldPrice: "$312.00",
      price: "$239.00",
      discount: "-23%"
    },
    {
      img: "https://images.unsplash.com/photo-1508615070457-7baeba4003ab?q=80&w=400",
      name: "X-Star Premium Drone with 4K",
      price: "$450.00"
    },
    {
      img: "https://images.unsplash.com/photo-1519183071298-a2962eadc6a3?q=80&w=400",
      name: "Digital 20.1 4K Video",
      oldPrice: "$440.00",
      price: "$400.00",
      discount: "-9%"
    },
    {
      img: "https://images.unsplash.com/photo-1518441902112-f4d0d8a1a0c6?q=80&w=400",
      name: "On-ear Wireless NXTG",
      oldPrice: "$312.00",
      price: "$225.00",
      discount: "-28%"
    },
    {
      img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?q=80&w=400",
      name: "Smart Speaker",
      price: "$120.00"
    },
    {
      img: "https://images.unsplash.com/photo-1516570161787-2fd917215a3d?q=80&w=400",
      name: "Smart Watch",
      price: "$180.00",
      discount: "-9%"
    },
    {
      img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=400",
      name: "Compact Camera",
      price: "$300.00",
      discount: "-18%"
    },
    {
      img: "https://images.unsplash.com/photo-1519183071298-a2962eadc6a3?q=80&w=400",
      name: "Nikon Camera",
      price: "$500.00"
    }
  ];


  const visibleDemos = isExpanded ? allDemos : allDemos.slice(0, 10);
  const [activeTab, setActiveTab] = useState("Accessories");
  const data = {
    Accessories: [
      { img: "https://images.unsplash.com/photo-1581093458791-9d3c7c1b4c6b?q=80&w=400", name: "Air Monitor", price: "$239", old: "$312", discount: "-23%" },
      { img: "https://images.unsplash.com/photo-1508615070457-7baeba4003ab?q=80&w=400", name: "Drone 4K", price: "$450" },
      { img: "https://images.unsplash.com/photo-1518441902112-f4d0d8a1a0c6?q=80&w=400", name: "Camera 4K", price: "$400", old: "$440", discount: "-9%" },
      { img: "https://images.unsplash.com/photo-1518441902112-f4d0d8a1a0c6?q=80&w=400", name: "Headphones", price: "$225", old: "$312", discount: "-28%" },
      { img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?q=80&w=400", name: "Speaker", price: "$120" },
      { img: "https://images.unsplash.com/photo-1516570161787-2fd917215a3d?q=80&w=400", name: "Watch", price: "$180", discount: "-9%" },
      { img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=400", name: "Camera Mini", price: "$300", discount: "-18%" },
      { img: "https://images.unsplash.com/photo-1519183071298-a2962eadc6a3?q=80&w=400", name: "Nikon", price: "$500" }
    ],

    SmartTV: Array(8).fill({
      img: "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=400",
      name: "Smart TV",
      price: "$800"
    }),

    Camera: Array(8).fill({
      img: "https://images.unsplash.com/photo-1519183071298-a2962eadc6a3?q=80&w=400",
      name: "Camera",
      price: "$500"
    }),

    Digital: Array(8).fill({
      img: "https://images.unsplash.com/photo-1518441902112-f4d0d8a1a0c6?q=80&w=400",
      name: "Digital Product",
      price: "$300"
    })
  };

  const blogs = [
    {
      img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800",
      title: "SPRING – SUMMER TRENDING 2026",
      desc: "Typography is a discipline shared by designers, typographers, and artists working in visual communication."
    },
    {
      img: "https://images.unsplash.com/photo-1518441902112-f4d0d8a1a0c6?q=80&w=800",
      title: "Style for couple in Weeding season",
      desc: "Typography is the work of typesetters, compositors, typographers, graphic designers."
    },
    {
      img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=800",
      title: "The Easiest Way to Break Out on Top",
      desc: "Typography is a craft practiced by designers across many fields."
    }
  ];

  return (
    <div className={styles.hd_main_wrapper}>
      {showDemos && (
        <div className={styles.hd_demoOverlay}>
          <div className={styles.hd_closeBtn} onClick={() => {setShowDemos(false); setIsExpanded(false);}}><FiX /></div>
          <h1 style={{textAlign: 'center', fontWeight: '800', marginBottom: '40px', color: '#000'}}>Choose A Demo</h1>
          <div className={styles.hd_demoGrid}>
            {visibleDemos.map((demo, index) => (
              <Link to={demo.path} key={index} className={styles.hd_demoItem} onClick={() => setShowDemos(false)}>
                <div className={styles.hd_demoImgWrapper}>
                  <img src={demo.img} alt={demo.name} className={styles.hd_demoImg} />
                </div>
                <p className={styles.hd_demoName}>{demo.name}</p>
              </Link>
            ))}
          </div>
          {!isExpanded && (
            <div style={{textAlign: 'center', paddingBottom: '50px'}}>
              <button className={styles.hd_explore_btn} onClick={() => setIsExpanded(true)}>VIEW ALL DEMOS (47+)</button>
            </div>
          )}
        </div>
      )}

  
      <div className={styles.hd_top_bar}>
        Today deal sale off 70%. End in. Hurry Up →
      </div>

      <div className={styles.hd_header_info}>
        <div>+0123456789 | kalles@domain.com</div>
        <div>Summer sale discount off <span style={{color: 'red'}}>50%</span>! Shop Now</div>
        <div>USD ▼</div>
      </div>

     
      <nav className={styles.hd_navbar}>
        <div className={styles.hd_logo}>kalles</div>
        <ul className={styles.hd_menu}>
          <li onMouseEnter={() => setShowDemos(true)}>Home</li>
          <li>Shop</li>
          <li>Products</li>
          <li>Sale</li>
          <li>Pages</li>
        </ul>

        <div className={styles.hd_navIcons}>
          <FiSearch /> <FiUser /> <FiHeart /> <FiShoppingCart />
        </div>
      </nav>

      <div className={styles.hd_hero}>
        <div className={styles.hd_hero_content}>
          <p className={styles.hd_hero_sub}>SUMMER 2026</p>
          <h1 className={styles.hd_hero_title}>Meet Galaxy S20, S20+</h1>
          <p style={{fontSize: '18px', marginBottom: '30px'}}>This is the phone that will change photography</p>
          <button className={styles.hd_explore_btn}>Explore Now</button>
        </div>
        <div className={styles.hd_hero_image}>
           <img 
        src="https://images.samsung.com/is/image/samsung/p6pim/in/2401/gallery/in-galaxy-s24-s928-sm-s928bztqins-thumb-539294513" 
        alt="Samsung Galaxy S24 Ultra" 
        style={{ width: '300px', borderRadius: '10px' }} 
      />
        </div>
      </div>

      <div className={styles.hd_floatingBtn} onClick={() => setShowDemos(true)}>
        47+ demos <FiArrowRight />
      </div>

    <div className={styles.hd_featureSection}>
      
      <div className={styles.hd_featureBox}>
        <FiTruck className={styles.hd_icon} />
        <h3>FREE SHIPPING</h3>
        <p>Free shipping on all US orders or orders above $100</p>
      </div>

      <div className={styles.hd_featureBox}>
        <FiHeadphones className={styles.hd_icon} />
        <h3>SUPPORT 24/7</h3>
        <p>Contact us 24 hours a day, 7 days a week</p>
      </div>

      <div className={styles.hd_featureBox}>
        <FiRefreshCcw className={styles.hd_icon} />
        <h3>30 DAYS RETURN</h3>
        <p>Simply return it within 30 days for an exchange</p>
      </div>

    </div>

    <div className={styles.hd_bannerSection}>

      <div className={styles.hd_bannerCard}>
        <div className={styles.hd_text}>
          <h2>Galaxy S10 Lite</h2>
          <p>Save up to 25%</p>
          <button>Buy Now</button>
        </div>
        <img src="https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=500" />
      </div>

      <div className={styles.hd_bannerCard}>
        <div className={styles.hd_text}>
          <h2>New SmartWatch</h2>
          <p>Save up to 35%</p>
          <button>Buy Now</button>
        </div>
        <img src="https://images.unsplash.com/photo-1511735111819-9a3f7709049c?q=80&w=500" />
      </div>

      <div className={styles.hd_bannerCard}>
        <div className={styles.hd_text}>
          <h2>Dell XPS 2026</h2>
          <p>Engineered to run on ultra-fast networks.</p>
          <button>Buy Now</button>
        </div>
        <img src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=500" />
      </div>

      <div className={styles.hd_bannerCard}>
        <div className={styles.hd_text}>
          <h2>Save up to</h2>
          <p>Plus earn 2% back in Kalles rewards.</p>
          <button>Buy Now</button>
        </div>
        <img src="https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=500" />
      </div>

    </div>

<div className={styles.hd_bestSection}>
      <h2 className={styles.hd_bestTitle}>Best Selling</h2>
      <div className={styles.hd_productGrid}>
        {products.map((item, index) => (
          <div key={index} className={styles.hd_productCard}>
            {item.discount && (
              <span className={styles.hd_discount}>{item.discount}</span>)}
            <img src={item.img} alt={item.name} />
            <h4>{item.name}</h4>
            <div className={styles.hd_price}>
              {item.oldPrice && <span className={styles.hd_old}>{item.oldPrice}</span>}
              <span className={styles.hd_new}>{item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className={styles.hd_threeBanner}>
      <div className={styles.hd_bannerBox}>
        <img
          src="https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=600"
          alt="Work at Home Sale"
        />
        <div className={styles.hd_bannerText}>
          <p>WORK AT HOME SALE</p>
          <h2>70%</h2>
          <button>Get it Now</button>
        </div>
      </div>


      <div className={styles.hd_bannerBox}>
        <img
          src="https://images.unsplash.com/photo-1518441902112-f4d0d8a1a0c6?q=80&w=600" alt=""/>
      </div>

      <div className={styles.hd_bannerBox}>
        <img
          src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad?q=80&w=600"
          alt=""
        />
        <div className={styles.hd_bannerText}>
          <p>SUMMER SALE</p>
          <h2>UP TO 30%</h2>
          <button>Shop Now</button>
        </div>
      </div>

    </div>


<div className={styles.hd_featuredSection}>
      <h2 className={styles.hd_title}>Featured Collection</h2>
      <div className={styles.hd_tabs}>
        {["Accessories", "SmartTV", "Camera", "Digital"].map(tab => (
          <span
            key={tab}
            className={activeTab === tab ? styles.hd_activeTab : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </span>
        ))}
      </div>

      <div className={styles.hd_grid}>
        {data[activeTab].map((item, i) => (
          <div key={i} className={styles.hd_card}>
            {item.discount && (
              <span className={styles.hd_discount}>{item.discount}</span>
            )}
            <div className={styles.hd_imgWrap}>
              <img src={item.img} alt="" />
              <div className={styles.hd_hoverBtns}>
                <button className={styles.hd_quick}>Quick view</button>
                <button className={styles.hd_cart}>Add to cart</button>
              </div>
            </div>
            <h4>{item.name}</h4>
            <div>
              {item.old && <span className={styles.hd_old}>{item.old}</span>}
              <span className={styles.hd_price}>{item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className={styles.hd_blogSection}>
      <h2 className={styles.hd_blogTitle}>Blog post</h2>
      <div className={styles.hd_blogGrid}>
        {blogs.map((item, i) => (
          <div key={i} className={styles.hd_blogCard}>
            <div className={styles.hd_blogImgBox}><img src={item.img} alt="" /></div>
            <h3>{item.title}</h3>
            <p className={styles.hd_blogMeta}>By admin on December 31, 2025</p>
            <p className={styles.hd_blogDesc}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>

    <footer className={styles.hd_footer}>
      <div className={styles.hd_footerGrid}>
        <div>
          <h4><FiHeadphones /> GOT QUESTIONS ?</h4>
          <p className={styles.hd_phone}>(001) 2345-6789</p>
          <p className={styles.hd_phone}>(001) 5823-6530</p>
          <p><FiMapPin /> 184 Main Rd E, St Albans VIC 3021, Australia</p>
          <p><FiMail /> contact@company.com</p>
        </div>
        <div>
          <h4>Categories</h4>
          <ul>
            <li>Men</li>
            <li>Women</li>
            <li>Accessories</li>
            <li>Shoes</li>
            <li>Watch</li>
            <li>Dress</li>
          </ul>
        </div>
        <div>
          <h4>Information</h4>
          <ul>
            <li>About us</li>
            <li>Contact us</li>
            <li>Privacy Policy</li>
            <li>Shipping & Delivery</li>
            <li>Terms & Conditions</li>
            <li>Returns & Exchanges</li>
          </ul>
        </div>
        <div>
          <h4>Useful links</h4>
          <ul>
            <li>Store Location</li>
            <li>Latest Posts</li>
            <li>My Account</li>
            <li>Size Guide</li>
            <li>FAQs</li>
            <li>FAQs 2</li>
          </ul>
        </div>
        <div>
          <h4>WE ARE USING SAFE PAYMENTS</h4>
          <p style={{marginTop: "15px"}}>Secured by:</p>
          <div className={styles.hd_payment}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/27/Norton_AntiVirus_logo.svg" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/8/8a/McAfee_logo.svg" />
          </div>
        </div>
      </div>

      <div className={styles.hd_footerBottom}>
        <p>All Rights Reserved © 2026 <span style={{color: "#007bff"}}>Kalles</span> – Developed by The4</p>
        <div className={styles.hd_footerLinks}>
          <span>Home</span>
          <span>Shop</span>
          <span>About</span>
          <span>Contact</span>
          <span>Blog</span>
        </div>
      </div>
    </footer>
    </div>
  );
}