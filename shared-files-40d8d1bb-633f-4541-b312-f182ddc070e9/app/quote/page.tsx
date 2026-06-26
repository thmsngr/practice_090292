"use client";

import { useEffect, useReducer, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// Types for state management
type FormData = Record<string, string>;

interface QuoteState {
  currentStep: number;
  formData: FormData;
  isComplete: boolean;
  selectedOptions: Record<string, string>;
}

type QuoteAction =
  | { type: "SELECT_OPTION"; stepId: string; option: string }
  | { type: "GO_BACK" }
  | { type: "GO_TO_STEP"; step: number }
  | { type: "UPDATE_FIELD"; field: string; value: string }
  | { type: "SUBMIT" }
  | { type: "RESET" };

function quoteReducer(state: QuoteState, action: QuoteAction): QuoteState {
  switch (action.type) {
    case "SELECT_OPTION":
      return {
        ...state,
        formData: { ...state.formData, [action.stepId]: action.option },
        selectedOptions: {
          ...state.selectedOptions,
          [action.stepId]: action.option,
        },
        currentStep: Math.min(state.currentStep + 1, steps.length),
        isComplete: state.currentStep >= steps.length - 1,
      };
    case "GO_BACK":
      return {
        ...state,
        currentStep: Math.max(0, state.currentStep - 1),
      };
    case "GO_TO_STEP":
      return {
        ...state,
        currentStep: action.step,
      };
    case "UPDATE_FIELD":
      return {
        ...state,
        formData: { ...state.formData, [action.field]: action.value },
      };
    case "SUBMIT":
      return {
        ...state,
        isComplete: true,
        currentStep: steps.length,
      };
    case "RESET":
      return {
        currentStep: 0,
        formData: {},
        isComplete: false,
        selectedOptions: {},
      };
    default:
      return state;
  }
}

const steps = [
  {
    id: "projectType",
    question: "What are you looking for?",
    subtitle: "Select the service that best matches your project.",
    options: [
      { value: "Custom Apparel", icon: "👕" },
      { value: "Brand Identity", icon: "✦" },
      { value: "Creative Direction", icon: "◎" },
      { value: "Web Design", icon: "◈" },
      { value: "Packaging", icon: "▣" },
      { value: "Full Studio Package", icon: "◆" },
    ],
  },
  {
    id: "quantity",
    question: "Estimated quantity?",
    subtitle: "This helps us plan production capacity.",
    options: [
      { value: "Under 50 units", icon: "·" },
      { value: "50-200 units", icon: "··" },
      { value: "200-1000 units", icon: "···" },
      { value: "1000+ units", icon: "····" },
      { value: "Not Sure Yet", icon: "?" },
    ],
  },
  {
    id: "decoration",
    question: "Preferred decoration method?",
    subtitle: "We specialize in premium finishes.",
    options: [
      { value: "Screen Printing", icon: "⊞" },
      { value: "Embroidery", icon: "⊟" },
      { value: "DTG Printing", icon: "⊡" },
      { value: "Woven Labels", icon: "⊠" },
      { value: "Not Sure", icon: "?" },
    ],
  },
  {
    id: "deadline",
    question: "When do you need it?",
    subtitle: "We'll prioritize based on your timeline.",
    options: [
      { value: "ASAP (Rush)", icon: "⚡" },
      { value: "2-3 Weeks", icon: "◷" },
      { value: "1 Month", icon: "◶" },
      { value: "Flexible", icon: "◐" },
    ],
  },
];

const stepLabels = ["Project", "Quantity", "Method", "Deadline"];

export default function QuotePage() {
  const [state, dispatch] = useReducer(quoteReducer, {
    currentStep: 0,
    formData: {},
    isComplete: false,
    selectedOptions: {},
  });

  const progressRef = useRef<HTMLDivElement>(null);
  const reviewFormData = state.formData;

  const progressPercentage =
    ((state.currentStep + 1) / steps.length) * 100;

  // Animate progress bar with GSAP
  useEffect(() => {
    if (!progressRef.current) return;

    gsap.to(progressRef.current, {
      width: `${progressPercentage}%`,
      duration: 0.6,
      ease: "power3.out",
    });
  }, [progressPercentage]);

  return (
    <main className="min-h-screen bg-brand-white text-brand-primary">
      <Navbar />
      <div className="container mx-auto px-6 pt-40 pb-20">
        <div className="max-w-4xl mx-auto">
          {state.currentStep < steps.length ? (
            <>
              {/* Progress header */}
              <div className="mb-16">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-orange">
                    Step 0{state.currentStep + 1} / 0{steps.length}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-primary/40">
                    {stepLabels[state.currentStep]}
                  </span>
                </div>

                {/* Step indicators */}
                <div className="flex gap-2 mb-6">
                  {steps.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        // Only allow going back to visited steps
                        if (idx <= state.currentStep) {
                          dispatch({ type: "GO_TO_STEP", step: idx });
                        }
                      }}
                      className={`h-2 flex-1 rounded-full transition-all duration-500 ${
                        idx <= state.currentStep
                          ? "bg-brand-primary cursor-pointer"
                          : "bg-brand-gray cursor-default"
                      }`}
                    />
                  ))}
                </div>

                {/* Progress bar */}
                <div className="h-[2px] bg-brand-gray/30 relative overflow-hidden">
                  <div
                    ref={progressRef}
                    className="absolute top-0 left-0 h-full bg-brand-orange"
                    style={{ width: "0%" }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={state.currentStep}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <div className="mb-6">
                    <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
                      {steps[state.currentStep].question}
                    </h2>
                    <p className="text-lg font-medium opacity-50">
                      {steps[state.currentStep].subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
                    {steps[state.currentStep].options.map((option, idx) => (
                      <motion.button
                        key={option.value}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: idx * 0.05,
                          duration: 0.4,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        onClick={() =>
                          dispatch({
                            type: "SELECT_OPTION",
                            stepId: steps[state.currentStep].id,
                            option: option.value,
                          })
                        }
                        className={`group relative text-left p-8 border transition-all duration-500 overflow-hidden ${
                          state.selectedOptions[
                            steps[state.currentStep].id
                          ] === option.value
                            ? "border-brand-primary bg-brand-primary text-brand-white"
                            : "border-brand-gray hover:border-brand-primary hover:bg-brand-primary hover:text-brand-white"
                        }`}
                      >
                        {/* Background fill effect */}
                        <div className="absolute inset-0 bg-brand-primary transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />

                        <div className="relative z-10 flex items-center gap-4">
                          <span className="text-2xl font-black opacity-30 group-hover:opacity-50 transition-opacity">
                            {idx + 1}
                          </span>
                          <span className="text-lg font-bold uppercase tracking-tight">
                            {option.value}
                          </span>
                        </div>

                        {/* Selected indicator */}
                        {state.selectedOptions[
                          steps[state.currentStep].id
                        ] === option.value && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-3 right-3 w-6 h-6 bg-brand-orange rounded-full flex items-center justify-center"
                          >
                            <span className="text-white text-xs font-black">
                              ✓
                            </span>
                          </motion.div>
                        )}
                      </motion.button>
                    ))}
                  </div>

                  {/* Back button */}
                  {state.currentStep > 0 && (
                    <button
                      onClick={() => dispatch({ type: "GO_BACK" })}
                      className="mt-8 text-[11px] uppercase tracking-widest font-bold text-brand-primary/50 hover:text-brand-primary transition-colors flex items-center gap-2 group"
                    >
                      <span className="inline-block transition-transform group-hover:-translate-x-1">
                        ←
                      </span>
                      Previous Step
                    </button>
                  )}
                </motion.div>
              </AnimatePresence>
            </>
          ) : (
            // Completion / Review state
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-10"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-center mb-16"
              >
                <div className="w-20 h-20 rounded-full bg-brand-orange flex items-center justify-center mx-auto mb-8">
                  <span className="text-3xl text-white font-black">✓</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
                  Request Sent<span className="text-brand-orange">.</span>
                </h2>
                <p className="text-xl font-medium opacity-60 mb-8 max-w-lg mx-auto leading-relaxed">
                  We've received your request. Our creative team will reach out
                  within 24 hours to discuss the next steps for your project.
                </p>
              </motion.div>

              {/* Summary */}
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="max-w-lg mx-auto mb-12"
              >
                <h3 className="text-[10px] uppercase tracking-widest font-bold text-brand-orange mb-6">
                  Your Selections
                </h3>
                <div className="space-y-4">
                  {Object.entries(reviewFormData).map(([key, value]) => {
                    const step = steps.find((s) => s.id === key);
                    return (
                      <div
                        key={key}
                        className="flex justify-between items-center py-3 border-b border-brand-gray/30"
                      >
                        <span className="text-xs uppercase tracking-widest font-bold opacity-50">
                          {step?.question || key}
                        </span>
                        <span className="text-sm font-bold uppercase tracking-tight">
                          {value}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <Button
                  onClick={() => dispatch({ type: "RESET" })}
                  variant="outline"
                  className="rounded-none border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-brand-white px-10 h-14 text-[11px] uppercase tracking-widest font-bold"
                >
                  Start Over
                </Button>
                <Link href="/">
                  <Button className="rounded-none bg-brand-primary text-brand-white px-10 h-14 text-[11px] uppercase tracking-widest font-bold hover:bg-brand-orange transition-colors">
                    Back to Studio
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
}