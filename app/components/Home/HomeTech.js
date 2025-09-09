"use client";
import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./home2.css";
import { useRouter } from "next/navigation";
import Image from "next/image";
const partners = [
  {
    img: "https://res.cloudinary.com/dqjbzgksw/image/upload/v1747983170/file_1747981544-1747981545_crwtsv.webp",
    alt: "BigCommerce certified partner icon Kushel Digi Solutions",
    link: "/bigcommerce-development",
  },
  {
    img: "https://res.cloudinary.com/dqjbzgksw/image/upload/v1747983170/file_1747981534-1747981535_ecpeyu.webp",
    alt: "BigCommerce certified agency partner icon Kushel Digi Solutions",
    link: "/headless-bigcommerce",
  },
  {
    img: "https://res.cloudinary.com/dqjbzgksw/image/upload/v1747983170/file_1747981552-1747981553_m0q5uq.webp",
    alt: "Magento ecommerce web design services icon Kushel Digi Solutions",
    link: "/magento-development",
  },
  {
    img: "https://res.cloudinary.com/dqjbzgksw/image/upload/v1747983170/file_1747981617-1747981618_thowcm.webp",
    alt: "Woocommerce ecommerce web design services icon Kushel Digi Solutions",
    link: "/woocommerce-development",
  },
  {
    img: "https://res.cloudinary.com/dqjbzgksw/image/upload/v1747983170/file_1747981628-1747981654_u94rjy.webp",
    alt: "aws ecommerce web design services icon Kushel Digi Solutions",
    link: "#",
  },
  {
    img: "https://res.cloudinary.com/dqjbzgksw/image/upload/v1747983170/file_1747982845-1747982846_amhpie.webp",
    alt: "Shopify ecommerce website development service icon Kushel Digi Solutions",
    link: "/shopify-development",
  },
  {
    img: "https://res.cloudinary.com/dqjbzgksw/image/upload/v1747978933/file_1747978763-1747978782_gy3ins.webp",
    alt: "Shopify plus ecommerce web development icon Kushel Digi Solutions",
    link: "/headless-shopify",
  },
  {
    img: "https://res.cloudinary.com/dqjbzgksw/image/upload/v1747983170/file_1747982834-1747982838_wjc8tf.webp",
    alt: "klaviyo ecommerce  website marketing platform icon Kushel Digi Solutions",
    link: "#",
  },
];



const Our = () => {
 
  const router = useRouter();
  return (
    <section className="tech-section">
      <div className="tech-heading">
        <h2 className="primary-heading">Our Technology Partnership</h2>
        <p className="secondary-heading">
          Kushel Digi leverages latest technology to deliver future ready stores
        </p>
      </div>
     
      <div className="containers">
        {partners.map((partner, index) => (
          <div className="card-1" key={index}>
            <Image
              loading="lazy"
              width="329"
              height="192"
              src={partner.img}
              alt={partner.alt}
            />
            <span
              onClick={() => router.push(`${partner.link}`)}
              className="read-more-1"
            >
              Read more
              <img
                loading="lazy"
                src="https://res.cloudinary.com/dqjbzgksw/image/upload/v1741866486/circle-arrow-icon_dcxfmm.svg"
                alt="Arrow icon for website interaction Kushel Digi Solutions"
              />
            </span>
          </div>
        ))}
      </div>
  
      
    </section>
  );
};

export default Our;
