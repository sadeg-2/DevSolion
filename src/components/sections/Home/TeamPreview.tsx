"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRight, Github, Linkedin, Twitter } from "lucide-react";
import { useTranslation } from "@/lib/i18n/translations";

export function TeamPreview() {
  const t = useTranslation();
  const previewTeam = t.team_data.slice(0, 3);

  return (
    <section className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={t.team.title}
          subtitle={t.team.subtitle}
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {previewTeam.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-6 rounded-xl bg-gray-50 dark:bg-slate-800 text-center hover:shadow-xl dark:hover:shadow-slate-900/60 transition-all duration-300 border border-gray-100 dark:border-slate-700"
            >
              <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-white dark:border-slate-700 group-hover:border-primary transition-colors">
                <Image
                  src={member.avatar}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                {member.name}
              </h3>
              <p className="text-primary font-medium mb-3">{member.role}</p>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                {member.bio}
              </p>
              <div className="flex justify-center space-x-3 rtl:space-x-reverse mb-4">
                <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {member.skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-white dark:bg-slate-900 text-xs rounded-full text-gray-600 dark:text-gray-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/team"
            className="inline-flex items-center text-primary hover:text-accent font-medium transition-colors group"
          >
            {t.team.title || "View Full Team"}
            <ArrowRight className="ml-2 rtl:ml-0 rtl:mr-2 w-5 h-5 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}
