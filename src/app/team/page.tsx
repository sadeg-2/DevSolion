"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Github, Linkedin, Twitter } from "lucide-react";
import { useTranslation } from "@/lib/i18n/translations";

export default function TeamPage() {
  const t = useTranslation();

  return (
    <div className="pt-32 pb-20 bg-white dark:bg-slate-950 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={t.team.title}
          subtitle={t.team.subtitle}
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {t.team_data.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white dark:bg-slate-800 rounded-2xl p-8 text-center border border-gray-100 dark:border-slate-700 shadow-lg hover:shadow-2xl dark:hover:shadow-slate-900/60 transition-all duration-300"
            >
              <div className="relative w-48 h-48 mx-auto mb-8 rounded-full overflow-hidden border-4 border-gray-50 dark:border-slate-700 group-hover:border-primary transition-colors duration-300 shadow-inner">
                <Image
                  src={member.avatar}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                {member.name}
              </h3>
              <p className="text-primary font-semibold mb-4">{member.role}</p>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed text-sm">
                {member.bio}
              </p>
              
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {member.skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-gray-50 dark:bg-slate-900 text-xs rounded-full text-gray-600 dark:text-gray-400 border border-gray-100 dark:border-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex justify-center space-x-4 rtl:space-x-reverse">
                <a href="#" className="p-2 rounded-full bg-gray-50 dark:bg-slate-900 text-gray-400 hover:text-primary hover:bg-primary/10 transition-all">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 rounded-full bg-gray-50 dark:bg-slate-900 text-gray-400 hover:text-primary hover:bg-primary/10 transition-all">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 rounded-full bg-gray-50 dark:bg-slate-900 text-gray-400 hover:text-primary hover:bg-primary/10 transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
