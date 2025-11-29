"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Mail, MessageSquare } from "lucide-react";

export function ContactCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary to-accent dark:from-blue-900 dark:to-purple-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <MessageSquare className="w-16 h-16 mx-auto mb-6 text-white" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed max-w-2xl mx-auto">
            Let&apos;s discuss how we can help bring your ideas to life.
            Our team is ready to transform your vision into reality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              href="/contact"
              variant="outline"
              className="bg-white text-primary hover:bg-gray-100 border-white"
            >
              <Mail className="mr-2 w-5 h-5" />
              Get In Touch
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
