'use client';

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const CTA = () => {
  return (
    <section className="dark relative overflow-hidden bg-night py-28 text-foreground md:py-40">
      {/* Dusk navy with a low warm glow, like the last light over the street. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_110%,rgba(124,92,255,0.22),transparent_70%),radial-gradient(ellipse_45%_35%_at_50%_100%,rgba(224,172,58,0.16),transparent_70%)]" aria-hidden="true" />
      <div className="container px-4 md:px-6 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h2 className="mb-6 font-display text-3xl font-extrabold text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Have a Deal. Need Capital.{' '}
            <span className="gradient-text block">Let's Talk.</span>
          </h2>

          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Tell us the deal. We'll tell you the rate, the leverage, and the fastest path to closing.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4"
          >
            <Button asChild size="lg" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-10 py-6 sm:py-7 glow-primary">
              <Link href="/apply">
                Review My Deal
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-10 py-6 sm:py-7">
              <Link href="/contact">
                Talk to the Team
              </Link>
            </Button>
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-sm">
            <Link href="/compare" className="font-medium text-primary hover:text-primary/80 transition-colors">
              Compare lenders
            </Link>
            <Link href="/markets" className="font-medium text-primary hover:text-primary/80 transition-colors">
              Browse markets
            </Link>
            <Link href="/tools/dscr-calculator" className="font-medium text-primary hover:text-primary/80 transition-colors">
              Run DSCR numbers
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
