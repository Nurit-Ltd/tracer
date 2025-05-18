'use client';

import Image from 'next/image';
import { motion, useAnimation, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';

const ModernMonitoringPlatform = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '0px 0px -20% 0px' });

  const leftBracketControls = useAnimation();
  const rightBracketControls = useAnimation();
  const blobControls = useAnimation();
  const textControls = useAnimation();

  useEffect(() => {
  const sequence = async () => {
    if (isInView) {
      await Promise.all([
        leftBracketControls.start({
          opacity: [0, 1, 0, 1],
          transition: { duration: 1.5 },
        }),
        rightBracketControls.start({
          opacity: [0, 1, 0, 1],
          transition: { duration: 1.5 },
        }),
      ]);

      await Promise.all([
        leftBracketControls.start({ x: 330, transition: { duration: 0.2 } }),
        rightBracketControls.start({ x: -330, transition: { duration: 0.2 } }),
      ]);

      await Promise.all([
        leftBracketControls.start({ x: 215, transition: { duration: 0.6 } }),
        rightBracketControls.start({ x: -215, transition: { duration: 0.6 } }),
      ]);

      await blobControls.start({
        opacity: 1,
        scale: [0.8, 1],
        transition: { duration: 1 },
      });

      await blobControls.start({
        opacity: 0,
        transition: { duration: 1 },
      });

      await Promise.all([
        leftBracketControls.start({ x: 330, transition: { duration: 1.5 } }),
        rightBracketControls.start({ x: -330, transition: { duration: 1.5 } }),
      ]);

      await Promise.all([
        leftBracketControls.start({ x: 10, transition: { duration: 1 } }),
        rightBracketControls.start({ x: -10, transition: { duration: 1 } }),
      ]);

      await textControls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 1.5 },
      });

      
      await new Promise((resolve) => setTimeout(resolve, 200));
      await Promise.all([
        textControls.start({ opacity: 0, transition: { duration: 0.5 } }),
        leftBracketControls.start({ opacity: 0, transition: { duration: 0.5 } }),
        rightBracketControls.start({ opacity: 0, transition: { duration: 0.5 } }),
      ]);
    } else {
      leftBracketControls.set({ opacity: 0, x: 330 });
      rightBracketControls.set({ opacity: 0, x: -330 });
      blobControls.set({ opacity: 0, scale: 0.8 });
      textControls.set({ opacity: 0, y: 10 });
    }
  };

  sequence();
}, [isInView]);


  return (
    <section
      ref={ref}
      className="flex h-[358px] items-center justify-center bg-foreground md:h-[447px]"
    >
      <div className="container_fluid text-background">
        <div className="flex items-center justify-center gap-3">
          {/* Left Bracket */}
          <motion.span initial={{ opacity: 0, x: 330 }} animate={leftBracketControls}>
            <Image
              src="/images/square-bracket-left.svg"
              alt="Bracket Left"
              width={10}
              height={60}
              className="h-auto w-6 object-fill sm:w-1.5"
            />
          </motion.span>

          {/* Center Content */}
          <div className="relative flex h-16 min-w-[300px] items-center justify-center">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={blobControls}
              className="absolute flex justify-between gap-2"
            >
              <Image
                src="/images/home/cell.svg"
                alt="Cell"
                width={174}
                height={116}
                className="w-14 h-14 object-contain"
              />
              <Image
                src="/images/home/car.svg"
                alt="Car"
                width={174}
                height={116}
                className="w-14 h-14 object-contain"
              />
              <Image
                src="/images/home/rob.svg"
                alt="Robot"
                width={174}
                height={116}
                className="w-14 h-14 object-contain"
              />
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={textControls}
              className="text-center whitespace-nowrap"
            >
              <span className="text-base uppercase leading-none tracking-[-0.01em] md:text-xl">
                meet the{' '}
                <span className="bg-modernMonitoringBg bg-clip-text text-transparent">
                  modern monitoring platform
                </span>{' '}
                for scientific enterprises
              </span>
            </motion.div>
          </div>

          {/* Right Bracket */}
          <motion.span initial={{ opacity: 0, x: -330 }} animate={rightBracketControls}>
            <Image
              src="/images/square-bracket-right.svg"
              alt="Bracket Right"
              width={10}
              height={60}
              className="h-auto w-6 object-fill sm:w-1.5"
            />
          </motion.span>
        </div>
      </div>
    </section>
  );
};

export default ModernMonitoringPlatform;
