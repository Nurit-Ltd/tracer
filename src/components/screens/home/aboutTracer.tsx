"use client";

import { motion } from "framer-motion";

const AboutTracer = () => {
  return (
    <section className="bg-foreground py-32 md:py-40">
      <div className="container_fluid flex items-center justify-center">
        <motion.div
          initial={{ y: 80 }}
          whileInView={{ y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.6 }}
        >
          <p className="w-full max-w-[398px] text-center font-britti-sans text-sm font-normal text-background md:text-base">
            Tracer combines cutting-edge technological advances with the deep
            understanding of scientific industries to give insights into
            enterprises&apos; digital and AI acceleration.
            <br />
            <br />
            To generate more cancer treatments faster. To advance space
            exploration through faster rocket design. And to make science
            fiction reality.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutTracer;
