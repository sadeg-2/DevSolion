"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { teamMembers } from "@/lib/data/team";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Linkedin, Github, Mail } from "lucide-react";

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Team"
          subtitle="Meet the talented individuals who make DevSolion a leader in software development"
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-8 rounded-xl bg-gray-50 dark:bg-slate-800 hover:shadow-xl dark:hover:shadow-slate-900/60 transition-all duration-300 border border-gray-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary"
            >
              <div className="flex flex-col items-center text-center">
                <div className="relative w-40 h-40 mb-6 rounded-full overflow-hidden ring-4 ring-gray-200 dark:ring-slate-700 group-hover:ring-primary transition-all duration-300">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                  {member.name}
                </h3>
                <p className="text-primary font-semibold mb-3 text-lg">
                  {member.role}
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed text-sm">
                  {member.bio}
                </p>
                <div className="flex flex-wrap gap-2 justify-center mb-4">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-white dark:bg-slate-700 text-xs rounded-full text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-3 mt-2">
                  <a
                    href="#"
                    className="p-2 rounded-lg bg-gray-200 dark:bg-slate-700 hover:bg-primary hover:text-white transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="p-2 rounded-lg bg-gray-200 dark:bg-slate-700 hover:bg-primary hover:text-white transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="p-2 rounded-lg bg-gray-200 dark:bg-slate-700 hover:bg-primary hover:text-white transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
