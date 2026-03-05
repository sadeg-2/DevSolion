"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "@/lib/i18n/translations";

export function ContactCTA() {
  const t = useTranslation();

  return (
    <section className="py-20 bg-gradient-to-br from-primary to-accent dark:from-blue-900 dark:to-purple-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          {t.contact.cta_title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-blue-100 mb-10 leading-relaxed"
        >
          {t.contact.cta_subtitle}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Button
            href="/contact"
            className="bg-white text-primary hover:bg-gray-100 border-none"
            size="lg"
          >
            {t.contact.cta_button}
            <ArrowRight className="ml-2 w-5 h-5 rtl:rotate-180" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
