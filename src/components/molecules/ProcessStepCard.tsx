"use client";

import { motion } from "framer-motion";
import { ProcessIcon } from "@/components/atoms/ProcessIcon";
import type { ProcessStep } from "@/lib/process.config";

interface ProcessStepCardProps {
  step: ProcessStep;
  index: number;
}

export function ProcessStepCard({ step, index }: ProcessStepCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="process-card"
    >
      <div className="process-card-top">
        <div className="process-card-icon">
          <ProcessIcon icon={step.icon} />
        </div>
        <span className="process-card-num">{step.number}</span>
      </div>

      <h3 className="process-card-title">{step.title}</h3>
      <p className="process-card-desc">{step.description}</p>

      <div className="process-card-foot" aria-hidden="true" />
    </motion.article>
  );
}
