"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Code2, Rocket, Users } from "lucide-react";
import { useTranslation } from "@/lib/i18n/translations";

export function Hero() {
  const t = useTranslation();

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-40 -left-20 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-gray-100 dark:bg-slate-800 text-sm font-medium text-primary mb-8"
          >
            <Rocket className="w-4 h-4 mr-2" />
            {t.hero.badge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 dark:text-white mb-8"
          >
            {t.hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button href="/projects" variant="primary" size="lg">
              {t.hero.cta_primary}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              {t.hero.cta_secondary}
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-20 border-t border-gray-200 dark:border-slate-800 pt-10"
          >
            <div>
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                50+
              </div>
              <div className="text-gray-600 dark:text-gray-400">
                {t.hero.stats.projects}
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                30+
              </div>
              <div className="text-gray-600 dark:text-gray-400">
                {t.hero.stats.clients}
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                5+
              </div>
              <div className="text-gray-600 dark:text-gray-400">
                {t.hero.stats.experience}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
