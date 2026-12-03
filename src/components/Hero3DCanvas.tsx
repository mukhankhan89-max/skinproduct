import React, { useEffect, useRef } from 'react';
import { Product } from '../types';
import heroImg0 from '../assets/hero/hero-0.jpg';
import heroImg1 from '../assets/hero/hero-1.jpg';
import heroImg2 from '../assets/hero/hero-2.jpg';
import heroImg3 from '../assets/hero/hero-3.jpg';
import heroImg4 from '../assets/hero/hero-4.jpg';
import heroImg5 from '../assets/hero/hero-5.jpg';
import heroImg6 from '../assets/hero/hero-6.jpg';
import heroImg7 from '../assets/hero/hero-7.jpg';

interface HeroProductShowcaseProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

interface HeroItem {
  name: string;
  image: string;
  productId: string;
}

const HERO_ITEMS: HeroItem[] = [
  { name: 'Niacinamide 10% Serum', image: heroImg0, productId: 'niacinamide-10-serum' },
  { name: 'Glow Boost Facial Oil', image: heroImg1, productId: 'glow-boost-facial-oil' },
  { name: 'Matcha Detox Clay Mask', image: heroImg2, productId: 'matcha-detox-clay-mask' },
  { name: 'Refresh Face Wash', image: heroImg3, productId: 'purifying-gel-cleanser' },
  { name: 'Daily Sheer Sunscreen', image: heroImg4, productId: 'daily-sheer-sunscreen-spf-50' },
  { name: 'Calming Toner', image: heroImg5, productId: 'centella-repair-serum' },
  { name: 'Pore Refining Serum', image: heroImg6, productId: 'niacinamide-10-serum' },
  { name: 'Hydra Beauty Moisturizer', image: heroImg7, productId: 'deep-hydration-water-cream' },
];

const SETS: (number | null)[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, null],
];

export const Hero3DCanvas: React.FC<HeroProductShowcaseProps> = ({ products, onSelectProduct }) => {
  const objRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const m1Ref = useRef<HTMLDivElement>(null);
  const m2Ref = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const activeIndicesRef = useRef<(number | null)[]>([0, 1, 2]);

  useEffect(() => {
    HERO_ITEMS.forEach((item) => {
      const img = new Image();
      img.src = item.image;
      if (img.decode) {
        img.decode().catch(() => {});
      }
    });

    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let sy = 0;
    let ty = 0;
    let mx = 0;
    let my = 0;
    let tx = 0;
    let tyy = 0;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      tyy = e.clientY / window.innerHeight - 0.5;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const frame = (t: number) => {
      ty = window.scrollY;
      sy += (ty - sy) * (rm ? 1 : 0.075);
      mx += (tx - mx) * 0.06;
      my += (tyy - my) * 0.06;

      const s = t / 1000;
      const fl = rm ? 0 : Math.sin(s * 1.2) * 14;
      const hs = Math.min(sy, window.innerHeight * 1.2);

      if (objRef.current) {
        objRef.current.style.transform =
          `translate3d(0,${fl - hs * 0.18}px,0) ` +
          `rotateX(${-my * 14 + Math.sin(s * 0.9) * 3}deg) ` +
          `rotateY(${-16 + mx * 26 + hs * 0.045}deg) ` +
          `rotateZ(${-hs * 0.01}deg)`;
      }
      if (m1Ref.current) {
        m1Ref.current.style.transform =
          `translateZ(120px) translateY(${-fl * 1.6 - hs * 0.1}px) rotateY(${mx * 18}deg)`;
      }
      if (m2Ref.current) {
        m2Ref.current.style.transform =
          `translateZ(160px) translateY(${fl * 1.3 - hs * 0.25}px) rotateY(${mx * 18}deg)`;
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    const slots = [mainRef.current, m1Ref.current, m2Ref.current];
    const timeouts: number[] = [];
    let k = 0;

    const put = (si: number, ix: number | null) => {
      const slot = slots[si];
      if (!slot) return;
      activeIndicesRef.current[si] = ix;
      if (ix == null) {
        slot.classList.add('v-sw');
        return;
      }
      const item = HERO_ITEMS[ix];
      slot.style.backgroundImage = `url(${item.image})`;
      slot.setAttribute('aria-label', item.name);
      slot.classList.remove('v-sw');
      if (si === 0 && tagRef.current) {
        tagRef.current.textContent = item.name;
        tagRef.current.classList.remove('v-sw');
      }
    };

    SETS[0].forEach((ix, si) => put(si, ix));

    const next = () => {
      k = (k + 1) % SETS.length;
      const set = SETS[k];
      slots.forEach((slot, si) => {
        const id1 = window.setTimeout(() => {
          slot?.classList.add('v-sw');
          if (si === 0) {
            tagRef.current?.classList.add('v-sw');
          }
        }, si * 140);
        timeouts.push(id1);
      });

      const id2 = window.setTimeout(() => {
        slots.forEach((_, si) => {
          const id3 = window.setTimeout(() => {
            put(si, set[si] == null ? null : set[si]);
          }, si * 140);
          timeouts.push(id3);
        });
      }, 900);
      timeouts.push(id2);
    };

    const intervalId = window.setInterval(next, 5200);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.clearInterval(intervalId);
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleSlotClick = (slotIndex: number) => {
    const itemIndex = activeIndicesRef.current[slotIndex];
    if (itemIndex == null) return;
    const heroItem = HERO_ITEMS[itemIndex];
    const matched = products.find((p) => p.id === heroItem.productId) || products[0];
    if (matched) {
      onSelectProduct(matched);
    }
  };

  return (
    <div className="v-stage" aria-label="Verdélle products floating in 3D">
      <div className="v-obj" ref={objRef}>
        <div className="v-ring" />
        <div className="v-ring b" />
        <div
          className="v-orb"
          style={{ '--t': '14%', '--s': '13s', '--z': '16px', '--k': '0.95' } as React.CSSProperties}
        >
          <i />
        </div>
        <div
          className="v-orb"
          style={{ '--t': '40%', '--s': '-17s', '--z': '22px', '--k': '1.05' } as React.CSSProperties}
        >
          <i />
        </div>
        <div
          className="v-orb"
          style={{ '--t': '66%', '--s': '11s', '--z': '13px', '--k': '0.9' } as React.CSSProperties}
        >
          <i />
        </div>
        <div
          className="v-orb"
          style={{ '--t': '86%', '--s': '-15s', '--z': '18px', '--k': '1.0' } as React.CSSProperties}
        >
          <i />
        </div>

        <div
          ref={mainRef}
          className="v-face v-main"
          role="img"
          aria-label={HERO_ITEMS[0].name}
          onClick={() => handleSlotClick(0)}
        />
        <div
          ref={m1Ref}
          className="v-mini t"
          role="img"
          aria-label={HERO_ITEMS[1].name}
          onClick={() => handleSlotClick(1)}
        />
        <div ref={tagRef} className="v-tag">
          {HERO_ITEMS[0].name}
        </div>
        <div
          ref={m2Ref}
          className="v-mini s"
          role="img"
          aria-label={HERO_ITEMS[2].name}
          onClick={() => handleSlotClick(2)}
        />
      </div>
    </div>
  );
};
