import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { supabase } from "../supabase";

interface FormData {
  fullName: string;
  regNumber: string;
  schoolMail: string;
}

interface FormErrors {
  fullName?: string;
  regNumber?: string;
  schoolMail?: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const inputVariants = {
  focus: { scale: 1.02, transition: { duration: 0.2 } },
  blur: { scale: 1, transition: { duration: 0.2 } },
};

export function RegistrationForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    regNumber: "",
    schoolMail: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.regNumber.trim())
      newErrors.regNumber = "Reg number is required";
    if (!formData.schoolMail.trim()) {
      newErrors.schoolMail = "School mail is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.schoolMail)) {
      newErrors.schoolMail = "Please enter a valid email address";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Insert into Supabase — duplicate reg_number caught by UNIQUE constraint
  const submitToSupabase = async () => {
    const { error } = await supabase.from("registrations").insert({
      full_name: formData.fullName.trim(),
      reg_number: formData.regNumber.trim(),
      school_mail: formData.schoolMail.trim().toLowerCase(),
    });

    if (error) {
      // PostgreSQL unique violation error code
      if (error.code === "23505") {
        throw new Error("DUPLICATE");
      }
      throw new Error(error.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitToSupabase();
      setIsSuccess(true);
    } catch (error: any) {
      console.error("Registration failed:", error);
      if (error.message === "DUPLICATE") {
        setSubmitError(
          "This reg number has already been registered. Each student can only register once."
        );
      } else {
        setSubmitError(
          "Something went wrong. Please check your connection and try again."
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleReset = () => {
    setFormData({ fullName: "", regNumber: "", schoolMail: "" });
    setErrors({});
    setSubmitError(null);
    setIsSuccess(false);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-[#021811]/80 backdrop-blur-md p-8 rounded-2xl border border-emerald-900/50 shadow-2xl shadow-[#00FF41]/5"
          >
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              <h2 className="text-3xl font-bold text-white mb-2 font-['Oswald'] tracking-wide uppercase">
                Secure Your Spot
              </h2>
              <p className="text-emerald-100/70">
                Fill in your details below to register for the event.
              </p>
            </motion.div>

            {submitError && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 flex items-center gap-2 bg-red-900/30 border border-red-500/30 rounded-xl px-4 py-3 text-sm text-red-400"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                {submitError}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
              >
                {/* Full Name */}
                <motion.div variants={itemVariants}>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-emerald-50 mb-1.5"
                  >
                    Full Name
                  </label>
                  <motion.div
                    className="relative"
                    animate={focusedField === "fullName" ? "focus" : "blur"}
                    variants={inputVariants}
                  >
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("fullName")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="MAMZA UGWU"
                      className={`w-full px-4 py-3 rounded-xl border bg-emerald-950/40 text-white placeholder-emerald-700/50 focus:ring-2 focus:outline-none transition-all ${
                        errors.fullName
                          ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20"
                          : "border-emerald-800/50 focus:border-[#00FF41] focus:ring-[#00FF41]/20"
                      }`}
                    />
                    {errors.fullName && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="absolute right-3 top-3.5 text-red-400"
                      >
                        <AlertCircle className="w-5 h-5" />
                      </motion.div>
                    )}
                  </motion.div>
                  {errors.fullName && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1.5 text-sm text-red-400"
                    >
                      {errors.fullName}
                    </motion.p>
                  )}
                </motion.div>

                {/* Reg Number */}
                <motion.div variants={itemVariants}>
                  <label
                    htmlFor="regNumber"
                    className="block text-sm font-medium text-emerald-50 mb-1.5"
                  >
                    Reg Number
                  </label>
                  <motion.div
                    className="relative"
                    animate={focusedField === "regNumber" ? "focus" : "blur"}
                    variants={inputVariants}
                  >
                    <input
                      type="text"
                      id="regNumber"
                      name="regNumber"
                      value={formData.regNumber}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("regNumber")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="e.g. 2201234"
                      className={`w-full px-4 py-3 rounded-xl border bg-emerald-950/40 text-white placeholder-emerald-700/50 focus:ring-2 focus:outline-none transition-all ${
                        errors.regNumber
                          ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20"
                          : "border-emerald-800/50 focus:border-[#00FF41] focus:ring-[#00FF41]/20"
                      }`}
                    />
                    {errors.regNumber && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="absolute right-3 top-3.5 text-red-400"
                      >
                        <AlertCircle className="w-5 h-5" />
                      </motion.div>
                    )}
                  </motion.div>
                  {errors.regNumber && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1.5 text-sm text-red-400"
                    >
                      {errors.regNumber}
                    </motion.p>
                  )}
                </motion.div>

                {/* School Mail */}
                <motion.div variants={itemVariants}>
                  <label
                    htmlFor="schoolMail"
                    className="block text-sm font-medium text-emerald-50 mb-1.5"
                  >
                    School Mail
                  </label>
                  <motion.div
                    className="relative"
                    animate={focusedField === "schoolMail" ? "focus" : "blur"}
                    variants={inputVariants}
                  >
                    <input
                      type="email"
                      id="schoolMail"
                      name="schoolMail"
                      value={formData.schoolMail}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("schoolMail")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="mamza.ugwu@lmu.edu.ng"
                      className={`w-full px-4 py-3 rounded-xl border bg-emerald-950/40 text-white placeholder-emerald-700/50 focus:ring-2 focus:outline-none transition-all ${
                        errors.schoolMail
                          ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20"
                          : "border-emerald-800/50 focus:border-[#00FF41] focus:ring-[#00FF41]/20"
                      }`}
                    />
                    {errors.schoolMail && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="absolute right-3 top-3.5 text-red-400"
                      >
                        <AlertCircle className="w-5 h-5" />
                      </motion.div>
                    )}
                  </motion.div>
                  {errors.schoolMail && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1.5 text-sm text-red-400"
                    >
                      {errors.schoolMail}
                    </motion.p>
                  )}
                </motion.div>

                {/* Submit */}
                <motion.button
                  variants={itemVariants}
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-8 bg-[#00FF41] text-black font-bold py-3.5 px-4 rounded-xl hover:bg-[#00FF41]/90 focus:ring-4 focus:ring-[#00FF41]/30 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center group uppercase tracking-wide"
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      >
                        <Loader2 className="w-5 h-5 mr-2" />
                      </motion.div>
                      Saving...
                    </>
                  ) : (
                    <>
                      Register Now
                      <motion.div
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </motion.div>
                    </>
                  )}
                </motion.button>
              </motion.div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, type: "spring" }}
            className="relative text-center py-12 px-6 bg-[#021811]/80 backdrop-blur-md rounded-2xl border border-emerald-900/50 shadow-2xl shadow-[#00FF41]/5 overflow-hidden"
          >
            <motion.div
              className="absolute -top-4 -left-4 w-20 h-20 bg-[#00FF41]/10 rounded-full blur-2xl pointer-events-none"
              animate={{ y: [-10, 10], x: [-5, 5] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
            <motion.div
              className="absolute -bottom-2 -right-2 w-24 h-24 bg-[#00FF41]/5 rounded-full blur-3xl pointer-events-none"
              animate={{ y: [10, -10], x: [5, -5] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="relative z-10 w-20 h-20 bg-[#00FF41]/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#00FF41]/20"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-[#00FF41]/20"
              />
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <CheckCircle2 className="w-10 h-10 text-[#00FF41]" />
              </motion.div>
            </motion.div>

            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-3xl font-bold text-white mb-3 font-['Oswald'] tracking-wide uppercase"
            >
              Registration Successful!
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-emerald-100/80 mb-8 leading-relaxed"
            >
              You're all set for{" "}
              <motion.span
                className="text-[#00FF41] font-bold"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                ASWN: Life After School
              </motion.span>
              . See you on{" "}
              <span className="text-white font-medium">10th April 2026</span>!
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <motion.button
                onClick={handleReset}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-[#00FF41] font-medium hover:text-[#00FF41]/80 transition-colors uppercase tracking-wide text-sm flex items-center justify-center mx-auto gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Register another student
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}