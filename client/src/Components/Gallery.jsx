import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import LightRays from "./LightRays";

const Gallery = () => {
  const gallery1Ref = useRef(null);
  const gallery2Ref = useRef(null);
  const gallery3Ref = useRef(null);

  // Sample fitness images data
  const images = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      alt: "Fitness workout 1",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=300&fit=crop",
      alt: "Gym equipment 1",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop",
      alt: "Fitness training 1",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1549476464-37392f717541?w=400&h=300&fit=crop",
      alt: "Bodybuilding 1",
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=300&fit=crop",
      alt: "Yoga practice 1",
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
      alt: "CrossFit training 1",
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&h=300&fit=crop",
      alt: "Weightlifting 1",
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=300&fit=crop",
      alt: "Cardio workout 1",
    },
  ];

  const images2 = [
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop",
      alt: "Fitness workout 2",
    },
    {
      id: 10,
      src: "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=400&h=300&fit=crop",
      alt: "Gym equipment 2",
    },
    {
      id: 11,
      src: "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?w=400&h=300&fit=crop",
      alt: "Fitness training 2",
    },
    {
      id: 12,
      src: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=400&h=300&fit=crop",
      alt: "Bodybuilding 2",
    },
    {
      id: 14,
      src: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop",
      alt: "CrossFit training 2",
    },
    {
      id: 15,
      src: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=400&h=300&fit=crop",
      alt: "Weightlifting 2",
    },
  ];

  const images3 = [
    {
      id: 17,
      src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=300&fit=crop",
      alt: "Fitness workout 3",
    },
    {
      id: 19,
      src: "https://images.unsplash.com/photo-1556817411-31ae72fa3ea0?w=400&h=300&fit=crop",
      alt: "Fitness training 3",
    },
    {
      id: 20,
      src: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=300&fit=crop",
      alt: "Bodybuilding 3",
    },
    {
      id: 21,
      src: "https://images.unsplash.com/photo-1511300636408-a63a89df3482?w=400&h=300&fit=crop",
      alt: "Yoga practice 3",
    },
    {
      id: 22,
      src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      alt: "CrossFit training 3",
    },
    {
      id: 24,
      src: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=400&h=300&fit=crop",
      alt: "Cardio workout 3",
    },
  ];

  useEffect(() => {
    const setupInfiniteScroll = (ref, direction, speed) => {
      if (ref.current) {
        const container = ref.current;
        const children = container.children;
        const totalWidth = children[0].offsetWidth * children.length;

        gsap.set(container, { x: direction === "left" ? 0 : -totalWidth });

        gsap.to(container, {
          x: direction === "left" ? -totalWidth : 0,
          duration: speed,
          ease: "none",
          repeat: -1,
        });
      }
    };

    // Setup infinite scroll for each gallery row
    setupInfiniteScroll(gallery1Ref, "left", 30);
    setupInfiniteScroll(gallery2Ref, "right", 25);
    setupInfiniteScroll(gallery3Ref, "left", 35);

    // Cleanup function
    return () => {
      gsap.killTweensOf([
        gallery1Ref.current,
        gallery2Ref.current,
        gallery3Ref.current,
      ]);
    };
  }, []);

  const renderGalleryRow = (images, ref) => (
    <div className="overflow-hidden whitespace-nowrap mb-8">
      <div ref={ref} className="flex gap-6 w-max">
        {/* First set of images */}
        {images.map((image) => (
          <div
            key={image.id}
            className="shrink-0 w-80 h-60 rounded-xl overflow-hidden group cursor-pointer"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
          </div>
        ))}
        {/* Duplicate set for seamless loop */}
        {images.map((image) => (
          <div
            key={`${image.id}-duplicate`}
            className="shrink-0 w-80 h-60 rounded-xl overflow-hidden group cursor-pointer"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Aurora Background */}
      <div className="absolute inset-0 z-0">
       <LightRays
    raysOrigin="top-center"
    raysColor="#ff05c9"
    raysSpeed={1.5}
    lightSpread={0.8}
    rayLength={1.2}
    followMouse={true}
    mouseInfluence={0.1}
    noiseAmount={0.1}
    distortion={0.05}
    className="custom-rays"
  />
      </div>

      {/* Gallery Content */}
      <div className="relative z-10 py-20">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-black text-white mb-4 font-extrabold">
            <span className="bg-linear-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent font-bold">body<span className='text-white'>X</span></span> GALLERY
          </h2>
          <p className="text-xl text-white/70 font-light max-w-2xl mx-auto">
            Witness the transformation. Experience the intensity. Join the
            elite.
          </p>
        </div>

        {/* Infinite Scrolling Gallery Rows */}
        <div className="space-y-8">
          {renderGalleryRow(images, gallery1Ref)}
          {renderGalleryRow(images2, gallery2Ref)}
          {renderGalleryRow(images3, gallery3Ref)}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
