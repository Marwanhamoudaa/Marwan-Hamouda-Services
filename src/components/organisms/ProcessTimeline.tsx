"use client";

import { motion } from "framer-motion";
import { ProcessStepCard } from "@/components/molecules/ProcessStepCard";
import type { ProcessStep } from "@/lib/process.config";

interface ProcessTimelineProps {
  steps: ProcessStep[];
}

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <div className="process-timeline">
      <div className="process-rail" aria-hidden="true">
        <motion.div
          className="process-rail-line"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <ol className="contents">
          {steps.map((step, i) => (
            <li key={step.id} className="process-rail-node">
              <motion.span
                className="process-rail-badge"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: 0.12 + i * 0.08 }}
              >
                {step.number}
              </motion.span>
            </li>
          ))}
        </ol>
      </div>

      <ol className="process-cards">
        {steps.map((step, i) => (
          <li key={step.id} className="process-cards-item">
            <ProcessStepCard step={step} index={i} />
          </li>
        ))}
      </ol>
    </div>
  );
}
