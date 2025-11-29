"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { teamMembers } from "@/lib/data/team";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRight } from "lucide-react";

export function TeamPreview() {
  const previewTeam = teamMembers.slice(0, 6);

  return (
    <section className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Meet Our Team"
          subtitle="Talented professionals dedicated to your success"
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {previewTeam.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group text-center p-6 rounded-xl bg-gray-50 dark:bg-slate-800 hover:shadow-xl dark:hover:shadow-slate-900/60 transition-all duration-300 border border-gray-100 dark:border-slate-700"
            >
              <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-gray-200 dark:ring-gray-700 group-hover:ring-primary transition-all">
                <Image
                  src={member.avatar}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-1 text-gray-900 dark:text-white">
                {member.name}
              </h3>
              <p className="text-primary font-medium mb-3">{member.role}</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {member.skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-white dark:bg-gray-700 text-xs rounded-full text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600"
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
            View Full Team
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
