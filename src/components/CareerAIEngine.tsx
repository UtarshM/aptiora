import React, { useState } from "react";
import { Sparkles, BrainCircuit, ArrowRight, CheckCircle2, RotateCcw, BookOpen, Briefcase, Award, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Course, Internship, Upskill, CareerRecommendationResponse } from "../types";

interface CareerAIEngineProps {
  onActionEnroll: (courseId: string) => void;
  onActionApply: (internshipId: string) => void;
  isLoggedIn: boolean;
  onOpenLogin: () => void;
}

export default function CareerAIEngine({ onActionEnroll, onActionApply, isLoggedIn, onOpenLogin }: CareerAIEngineProps) {
  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");
  const [goal, setGoal] = useState("");
  const [experience, setExperience] = useState("Beginner");
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<CareerRecommendationResponse | null>(null);
  const [error, setError] = useState("");

  const presets = [
    {
      label: "AI Breakthrough",
      skills: "Python, algebra, basic SQL",
      interests: "Machine learning, neural nets, predictive modeling",
      goal: "Become an AI researcher and deploy deep learning projects",
      experience: "Intermediate"
    },
    {
      label: "Creative Web Design",
      skills: "Drawing, visual style, basic HTML",
      interests: "UX research, interface prototyping, user mental models",
      goal: "Transition from retail to full-time UI/UX product designer",
      experience: "Beginner"
    },
    {
      label: "Secure Cloud DevOps",
      skills: "Networking, Unix commands, scriptwriting",
      interests: "Cyber safety, structural firewalls, cloud reliability",
      goal: "Move into Web Pentesting or AWS Infrastructure engineer",
      experience: "Intermediate"
    }
  ];

  const handleApplyPreset = (p: typeof presets[0]) => {
    setSkills(p.skills);
    setInterests(p.interests);
    setGoal(p.goal);
    setExperience(p.experience);
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skills.trim() || !interests.trim() || !goal.trim()) {
      setError("Please fill out your skills, interests, and target career goal.");
      return;
    }

    setError("");
    setLoading(true);
    setRecommendation(null);

    try {
      const response = await fetch("/api/career-recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skills, interests, goal, experience })
      });

      if (!response.ok) {
        throw new Error("Server responded with error status");
      }

      const data: CareerRecommendationResponse = await response.json();
      setRecommendation(data);
    } catch (err) {
      console.error("AI recommended parser error:", err);
      setError("Could not compute AI pathway right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSkills("");
    setInterests("");
    setGoal("");
    setExperience("Beginner");
    setRecommendation(null);
  };

  return (
    <section className="py-20 border-t border-white/5 relative grid-bg" id="ai-advisor-section">
      {/* Decorative ambient gradient backdrop */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-brand-deep/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-electric/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-deep/15 text-brand-electric text-xs font-semibold mb-4 border border-brand-deep/30">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>AI PARTNERSHIP ROADMAPS</span>
          </div>
          <h2 className="text-3.5xl md:text-4xl font-display font-bold tracking-tight text-white mb-4">
            Interactive AI Career Counselor
          </h2>
          <p className="text-sm text-gray-400">
            Aptiora's neural mapping engine aligns your skillset, targets, and learning capacity with the optimal combination of certified courses, apprenticeships, and upskilling pathways.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Panel */}
          <div className="lg:col-span-5 glass-panel p-6 md:p-8 rounded-2xl border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-electric/5 rounded-full blur-2xl" />
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2 font-display">
              <BrainCircuit className="w-5 h-5 text-brand-electric" />
              Build Your Profile
            </h3>

            {/* Presets Row */}
            <div className="mb-6">
              <p className="text-xs text-gray-500 mb-2 font-medium">Quick Simulators (Auto-fill):</p>
              <div className="flex flex-wrap gap-2">
                {presets.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handleApplyPreset(p)}
                    className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-brand-deep/25 border border-white/5 hover:border-brand-electric/30 text-[11px] text-gray-300 hover:text-brand-electric transition-all text-left"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleAnalyze} className="space-y-4 text-xs">
              <div>
                <label htmlFor="ai-skills" className="block text-gray-400 font-medium mb-1.5">What are your current skills?</label>
                <input
                  type="text"
                  id="ai-skills"
                  name="skills"
                  required
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="e.g. Python, customer relations, copywriting, basic HTML"
                  className="w-full bg-white/5 rounded-xl border border-white/10 p-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-electric/40 focus:ring-1 focus:ring-brand-electric/50 text-xs"
                />
              </div>

              <div>
                <label htmlFor="ai-interests" className="block text-gray-400 font-medium mb-1.5">What subjects or trends interest you?</label>
                <input
                  type="text"
                  id="ai-interests"
                  name="interests"
                  required
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                  placeholder="e.g. Artificial intelligence, design layout, security auditing"
                  className="w-full bg-white/5 rounded-xl border border-white/10 p-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-electric/40 focus:ring-1 focus:ring-brand-electric/50 text-xs"
                />
              </div>

              <div>
                <label htmlFor="ai-goal" className="block text-gray-400 font-medium mb-1.5">Your immediate career goal or transition target?</label>
                <textarea
                  id="ai-goal"
                  name="goal"
                  required
                  rows={2}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="e.g. I want to transition from traditional marketing to an agile full-stack web developer."
                  className="w-full bg-white/5 rounded-xl border border-white/10 p-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-electric/40 focus:ring-1 focus:ring-brand-electric/50 text-xs resize-none"
                />
              </div>

              <div>
                <label className="block text-gray-400 font-medium mb-1.5">Your experience level in this target field?</label>
                <div className="grid grid-cols-3 gap-2">
                  {["Beginner", "Intermediate", "Advanced"].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setExperience(level)}
                      className={`py-2 rounded-lg border text-center font-medium transition-all ${
                        experience === level
                          ? "bg-brand-deep text-white border-brand-electric/40 shadow-md shadow-brand-deep/20"
                          : "bg-white/5 text-gray-400 border-white/5 hover:bg-white/10"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {error && <p className="text-[11px] text-red-400 leading-tight bg-red-400/5 px-3 py-2 rounded-lg border border-red-400/10">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-brand-deep to-brand-electric hover:from-brand-electric hover:to-brand-deep text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md shadow-brand-deep/25 flex items-center justify-center gap-2 mt-4 hover:-translate-y-0.5"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Analyzing Career Vectors...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Get AI Profile Mapping</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Recommendation Display */}
          <div className="lg:col-span-7 flex flex-col h-full justify-center">
            <AnimatePresence mode="wait">
              {!loading && !recommendation && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full border border-white/5 bg-brand-card/30 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-14 h-14 rounded-full bg-brand-blue/5 border border-brand-electric/25 flex items-center justify-center text-brand-electric">
                    <BrainCircuit className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-display mb-1.5">Neural Mapping Roadmap Ready</h3>
                    <p className="text-xs text-gray-400 max-w-md mx-auto">
                      Fill out your current skills and target transitioning vectors on the left or click a quick simulator to visualize your customized career trajectory immediately!
                    </p>
                  </div>
                </motion.div>
              )}

              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full border border-brand-electric/20 bg-brand-card/40 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]"
                >
                  <div className="relative flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full border-2 border-brand-deep border-t-brand-electric animate-spin" />
                    <Sparkles className="w-6 h-6 text-brand-silver absolute animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white mb-1.5">Accessing Counselor AI Agent</h4>
                    <p className="text-xs text-brand-silver max-w-sm mx-auto">
                      We are processing your skills vectors against our Course certifications matrix and Live internship pools via Gemini 3.5...
                    </p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2 max-w-md mx-auto">
                      <span className="text-[10px] bg-white/5 border border-white/5 text-gray-400 px-2 py-1 rounded">Mapping syllabus</span>
                      <span className="text-[10px] bg-white/5 border border-white/5 text-gray-400 px-2 py-1 rounded">Scanning partner internships</span>
                      <span className="text-[10px] bg-white/5 border border-white/5 text-gray-400 px-2 py-1 rounded">Synthesizing steptimeline</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {recommendation && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {/* Explanation Block */}
                  <div className="glass-panel p-6 rounded-2xl border-brand-electric/20 flex flex-col md:flex-row gap-5 items-start">
                    <div className="p-3 rounded-xl bg-brand-deep/15 text-brand-electric shrink-0">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] bg-brand-electric/10 text-brand-electric px-2 py-0.5 rounded-full font-bold">
                          {recommendation.isAI ? "GEMINI SECURE PATH" : "SYSTEM ESTIMATED PATH"}
                        </span>
                        <span className="text-xs text-gray-400">Target Career Transition Roadmap</span>
                      </div>
                      <h4 className="text-md font-bold text-white font-display mb-2">My Tailored Transition Roadmap</h4>
                      <p className="text-xs text-gray-300 leading-relaxed italic">
                        "{recommendation.explanation}"
                      </p>
                    </div>
                  </div>

                  {/* Program Roadmap Tracks */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Course Card */}
                    <div className="bg-brand-card/90 border border-white/5 p-4 rounded-xl relative overflow-hidden group hover:border-brand-deep/40 transition-all flex flex-col justify-between">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-brand-deep/5 rounded-full blur-xl" />
                      <div>
                        <div className="flex items-center justify-between mb-3 text-[10px]">
                          <span className="text-gray-400 flex items-center gap-1">
                            <BookOpen className="w-3 h-3 text-brand-electric" /> Track 1: Learn
                          </span>
                          <span className="bg-white/5 px-2 py-0.5 rounded text-[9px] text-brand-silver">Course</span>
                        </div>
                        <h5 className="text-sm font-bold text-white mb-1.5 tracking-tight line-clamp-1">{recommendation.recommendedCourse?.title}</h5>
                        <p className="text-[10px] text-gray-400 line-clamp-3 mb-4 leading-relaxed">{recommendation.recommendedCourse?.desc}</p>
                      </div>
                      <div className="border-t border-white/5 pt-3 mt-auto flex items-center justify-between">
                        <span className="text-[9px] text-brand-silver font-semibold">{recommendation.recommendedCourse?.duration}</span>
                        <button
                          onClick={() => onActionEnroll(recommendation.recommendedCourse!.id)}
                          className="px-2.5 py-1.5 rounded-md bg-brand-deep hover:bg-brand-electric text-white text-[10px] font-bold transition-all"
                        >
                          Enroll Now
                        </button>
                      </div>
                    </div>

                    {/* Internship Card */}
                    <div className="bg-brand-card/90 border border-white/5 p-4 rounded-xl relative overflow-hidden group hover:border-brand-electric/40 transition-all flex flex-col justify-between">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-brand-electric/5 rounded-full blur-xl" />
                      <div>
                        <div className="flex items-center justify-between mb-3 text-[10px]">
                          <span className="text-gray-400 flex items-center gap-1">
                            <Briefcase className="w-3 h-3 text-emerald-400" /> Track 2: Practice
                          </span>
                          <span className="bg-emerald-400/10 px-2 py-0.5 rounded text-[9px] text-emerald-400">Internship</span>
                        </div>
                        <h5 className="text-sm font-bold text-white mb-1.5 tracking-tight line-clamp-1">{recommendation.recommendedInternship?.title}</h5>
                        <p className="text-[10px] text-gray-400 line-clamp-3 mb-4 leading-relaxed">{recommendation.recommendedInternship?.details}</p>
                      </div>
                      <div className="border-t border-white/5 pt-3 mt-auto flex items-center justify-between">
                        <span className="text-[9px] text-emerald-400 font-semibold">{recommendation.recommendedInternship?.duration} ({recommendation.recommendedInternship?.stipend})</span>
                        <button
                          onClick={() => onActionApply(recommendation.recommendedInternship!.id)}
                          className="px-2.5 py-1.5 rounded-md bg-white/10 hover:bg-emerald-500 hover:text-white text-gray-300 text-[10px] font-bold transition-all border border-white/5 hover:border-transparent"
                        >
                          Apply Intern
                        </button>
                      </div>
                    </div>

                    {/* Upskilling Card */}
                    <div className="bg-brand-card/90 border border-white/5 p-4 rounded-xl relative overflow-hidden group hover:border-brand-silver/30 transition-all flex flex-col justify-between">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-brand-silver/5 rounded-full blur-xl" />
                      <div>
                        <div className="flex items-center justify-between mb-3 text-[10px]">
                          <span className="text-gray-400 flex items-center gap-1">
                            <Award className="w-3 h-3 text-purple-400" /> Track 3: Stay Ahead
                          </span>
                          <span className="bg-purple-500/10 px-2 py-0.5 rounded text-[9px] text-purple-400">Upskill</span>
                        </div>
                        <h5 className="text-sm font-bold text-white mb-1.5 tracking-tight line-clamp-1">{recommendation.recommendedUpskill?.title}</h5>
                        <p className="text-[10px] text-gray-400 line-clamp-3 mb-4 leading-relaxed">{recommendation.recommendedUpskill?.desc}</p>
                      </div>
                      <div className="border-t border-white/5 pt-3 mt-auto flex items-center justify-between">
                        <span className="text-[9px] text-purple-400 font-semibold">{recommendation.recommendedUpskill?.duration}</span>
                        <span className="text-[10px] text-gray-400">{recommendation.recommendedUpskill?.format}</span>
                      </div>
                    </div>
                  </div>

                  {/* Next Action Steps */}
                  <div className="p-5 bg-white/5 border border-white/10 rounded-xl">
                    <h5 className="text-xs font-bold text-white mb-3.5 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-electric animate-spin-slow" />
                      Tactical Recommendations Outline (To Complete sequentially)
                    </h5>
                    <div className="space-y-2.5">
                      {recommendation.suggestedNextSteps?.map((step, index) => (
                        <div key={index} className="flex gap-3 items-start text-xs text-gray-300">
                          <span className="w-5 h-5 rounded-full bg-brand-deep/30 text-brand-electric flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 border border-brand-electric/25">
                            {index + 1}
                          </span>
                          <p className="leading-relaxed">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-4 bg-brand-card/75 p-3.5 px-5 rounded-xl border border-white/5">
                    <div>
                      {!isLoggedIn ? (
                        <p className="text-[11px] text-brand-silver">
                          💡 <span className="hover:underline cursor-pointer font-bold text-brand-electric" onClick={onOpenLogin}>Login as student</span> to add these customized tracks to your personal progress pipeline.
                        </p>
                      ) : (
                        <p className="text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Enrolled tracks automatically queued on your student dashboard above!
                        </p>
                      )}
                    </div>
                    <button
                      onClick={handleReset}
                      className="text-xs font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-1.5 bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-lg border border-white/5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reset Mapping Tool
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
