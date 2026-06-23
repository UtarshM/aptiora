import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialize Gemini client
let aiClient: GoogleGenAI | null = null;
const getGeminiClient = (): GoogleGenAI => {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not set");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
};

// Course catalog for AI injection
const COURSE_CATALOG = [
  { id: "ai-ml", title: "AI & Machine Learning", category: "AI & ML", duration: "12 Weeks", level: "Intermediate to Advanced", desc: "Build neural networks, train deep learning models, and deploy production ML systems.", code: "APT-AIML" },
  { id: "data-science", title: "Data Science & Analytics", category: "Data Science", duration: "10 Weeks", level: "Beginner to Intermediate", desc: "Master statistics, predictive modeling, and business intelligence with Python and SQL.", code: "APT-DS" },
  { id: "web-dev", title: "Web Development (Full Stack)", category: "Web Development", duration: "8 Weeks", level: "Beginner", desc: "Build responsive web apps with React, Node.js, Express, and modern database systems.", code: "APT-FSWD" },
  { id: "cybersecurity", title: "Cybersecurity & Ethic Hacking", category: "Cybersecurity", duration: "10 Weeks", level: "Intermediate", desc: "Understand threat vectors, network security, penetration testing, and ethical hacking.", code: "APT-SEC" },
  { id: "cloud-computing", title: "Cloud Computing (AWS/GCP)", category: "Cloud Computing", duration: "8 Weeks", level: "Intermediate", desc: "Deploy scalable, fault-tolerant systems in AWS and Google Cloud Platform.", code: "APT-CLD" },
  { id: "digital-marketing", title: "Digital Marketing & Strategy", category: "Digital Marketing", duration: "6 Weeks", level: "Beginner", desc: "Master SEO, SEM, content strategy, growth hacking, and campaign analytics.", code: "APT-MKT" },
  { id: "ui-ux", title: "UI/UX Design & Prototyping", category: "UI/UX Design", duration: "8 Weeks", level: "Beginner to Intermediate", desc: "Create gorgeous user journeys, high-fidelity prototypes, and design systems in Figma.", code: "APT-UIUX" }
];

const INTERNSHIP_PROGRAMS = [
  { id: "intl-ai", title: "Remote AI & Deep Learning Intern", company: "Aptiora Labs & Partners", duration: "3 Months", stipend: "Paid / Remote", details: "Work on real-world natural language processing, LLM fine-tuning, or computer vision datasets under senior mentorship." },
  { id: "intl-web", title: "Web Application Developer Intern", company: "Sync Technologies", duration: "3 Months", stipend: "Paid / Remote", details: "Build production React interfaces, optimize state management, and write robust back-end APIs in Agile squads." },
  { id: "intl-sec", title: "Cybersecurity Defenses Apprentice", company: "Nexus Cybersecurity", duration: "3 Months", stipend: "Unpaid / Mentor-Led", details: "Execute vulnerability scanning, compliance monitoring, and assist in red-team/blue-team simulation audits." },
  { id: "intl-data", title: "Market Intelligence & Data Intern", company: "Aptiora consulting", duration: "3 Months", stipend: "Paid / Remote", details: "Build interactive executive dashboards, model key business metrics, and deliver slide decks with predictive trends." }
];

const UPSKILLING_PROGRAMS = [
  { id: "up-exec", title: "Executive Tech Leadership", duration: "6 Weeks", format: "Weekend Live Sync", target: "Managers & Tech Leads", desc: "Bridge business strategy and modern AI, agile tech management, and scalable team architectures." },
  { id: "up-transition", title: "Career Transition Bootcamp", duration: "16 Weeks", format: "Self-Paced + Live Mentorship", target: "Non-Tech Professionals", desc: "Intensive training, guaranteed mock interviews, curriculum overhaul and portfolio restructuring." },
  { id: "up-soft", title: "Professional Soft Skills & Interview Masterclass", duration: "4 Weeks", format: "Live Coaching", target: "Graduates & Job-Seekers", desc: "Polish high-stakes public speaking, project presentations, salary negotiation, and resume layouts." }
];

// Helper to check safety and handle errors
const isGeminiAvailable = () => {
  return !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY" && process.env.GEMINI_API_KEY.trim() !== "";
};

// Career Recommendation Generator (AI-powered)
app.post("/api/career-recommendations", async (req, res) => {
  const { skills, interests, goal, experience } = req.body;

  if (!skills || !interests || !goal) {
    return res.status(400).json({ error: "Missing required fields: skills, interests, or goal" });
  }

  // Fallback if API key is not available
  if (!isGeminiAvailable()) {
    console.warn("Using localized fallback recommendations because GEMINI_API_KEY is not configured.");
    // Simple logic matching interests/skills to our assets
    const lowerInterests = interests.toLowerCase();
    const lowerSkills = skills.toLowerCase();
    const lowerGoal = goal.toLowerCase();

    let recCourseId = "web-dev";
    let recInternshipId = "intl-web";
    let recUpskillId = "up-transition";
    let explanation = "Based on your interests in web and product development, we recommend taking our Full-Stack Web Development Course followed by an internship to gain real-world agile experience and transition into tech smoothly.";

    if (lowerInterests.includes("ai") || lowerInterests.includes("machine") || lowerInterests.includes("intelligence") || lowerSkills.includes("python")) {
      recCourseId = "ai-ml";
      recInternshipId = "intl-ai";
      explanation = "As you are keen to advance into AI and Deep learning, our high-impact AI/ML certification alongside our Labs partnership internship is perfect for scaling your corporate readiness.";
    } else if (lowerInterests.includes("data") || lowerInterests.includes("statist") || lowerInterests.includes("analyt")) {
      recCourseId = "data-science";
      recInternshipId = "intl-data";
      explanation = "With your focus on data and modeling, the data science certification pathway coupled with dashboard engineering internships will strengthen your quantitative resume.";
    } else if (lowerInterests.includes("cyber") || lowerInterests.includes("hack") || lowerInterests.includes("security") || lowerInterests.includes("network")) {
      recCourseId = "cybersecurity";
      recInternshipId = "intl-sec";
      explanation = "Because you are committed to safeguarding corporate systems, the Cybersecurity and Ethical Hacking track combined with vulnerability audit projects fits your profile.";
    } else if (lowerInterests.includes("design") || lowerInterests.includes("ux") || lowerInterests.includes("ui") || lowerInterests.includes("figma")) {
      recCourseId = "ui-ux";
      recInternshipId = "intl-web"; // UI designer collaborating in a tech agency
      explanation = "Your artistic flair and focus on user flows makes the UI/UX design track and Figma design system workspace a perfect spring-board.";
    }

    const recommendedCourse = COURSE_CATALOG.find(c => c.id === recCourseId) || COURSE_CATALOG[0];
    const recommendedInternship = INTERNSHIP_PROGRAMS.find(i => i.id === recInternshipId) || INTERNSHIP_PROGRAMS[0];
    const recommendedUpskill = UPSKILLING_PROGRAMS.find(u => u.id === recUpskillId) || UPSKILLING_PROGRAMS[0];

    return res.json({
      success: true,
      isAI: false,
      recommendedCourse,
      recommendedInternship,
      recommendedUpskill,
      explanation,
      suggestedNextSteps: [
        "Enroll in " + recommendedCourse.title + " to master core principles.",
        "Apply for the " + recommendedInternship.title + " starting next month.",
        "Schedule a mentor call to lock in your upskilling agenda."
      ]
    });
  }

  try {
    const ai = getGeminiClient();
    const systemPrompt = `
You are Aptiora's AI Career Counselor, a professional career placement assistant. 
Your job is to analyze the student's background and map it strictly to the available courses, internships, and upskilling programs on Aptiora.

Available Aptiora Courses (JSON format context):
${JSON.stringify(COURSE_CATALOG, null, 2)}

Available Aptiora Internships:
${JSON.stringify(INTERNSHIP_PROGRAMS, null, 2)}

Available Aptiora Upskilling Programs:
${JSON.stringify(UPSKILLING_PROGRAMS, null, 2)}

Analyze the student profile:
- Current Skills: ${skills}
- Areas of Interest: ${interests}
- Immediate Career Goal: ${goal}
- Prior Experience/Background: ${experience || "None specified"}

Generate a highly strategic, professional, and personalized recommendation.
You must choose EXACTLY one course ID, one internship ID, and one upskilling program ID from the catalog that fits most. 
Provide a clear, rich paragraph of explanation showing how this continuous roadmap directly solves their goals.
Also suggest 3 tactical, ordered bullet-point steps they should take right now.

Respond ONLY with a JSON object matching this schema:
{
  "recommendedCourseId": "string (the exact ID, e.g. 'ai-ml', 'web-dev', etc.)",
  "recommendedInternshipId": "string (the exact ID, e.g. 'intl-ai', 'intl-web', etc.)",
  "recommendedUpskillId": "string (the exact ID, e.g. 'up-exec', etc.)",
  "explanation": "string (rich personalized analysis of why this combo is optimal)",
  "suggestedNextSteps": ["string", "string", "string"]
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: "Analyze this user career query and provide recommendations according to your instructions.",
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedCourseId: { type: Type.STRING },
            recommendedInternshipId: { type: Type.STRING },
            recommendedUpskillId: { type: Type.STRING },
            explanation: { type: Type.STRING },
            suggestedNextSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["recommendedCourseId", "recommendedInternshipId", "recommendedUpskillId", "explanation", "suggestedNextSteps"]
        }
      }
    });

    const parsed = JSON.parse(response.text?.trim() || "{}");
    const recommendedCourse = COURSE_CATALOG.find(c => c.id === parsed.recommendedCourseId) || COURSE_CATALOG[2];
    const recommendedInternship = INTERNSHIP_PROGRAMS.find(i => i.id === parsed.recommendedInternshipId) || INTERNSHIP_PROGRAMS[1];
    const recommendedUpskill = UPSKILLING_PROGRAMS.find(u => u.id === parsed.recommendedUpskillId) || UPSKILLING_PROGRAMS[1];

    return res.json({
      success: true,
      isAI: true,
      recommendedCourse,
      recommendedInternship,
      recommendedUpskill,
      explanation: parsed.explanation || "This customized program aligns with your goals by focusing on core technical foundations backed by hands-on exercises.",
      suggestedNextSteps: parsed.suggestedNextSteps || [
        "Enroll in our top-rated program.",
        "Apply for remote interning roles.",
        "Take on guided soft skill modules."
      ]
    });

  } catch (error: any) {
    console.error("Gemini recommendation failed:", error);
    return res.status(500).json({ error: "Failed to generate AI recommendations", details: error.message });
  }
});

// Chat support agent endpoint
app.post("/api/chat", async (req, res) => {
  const { message, chatHistory } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Missing 'message' parameter" });
  }

  // Local static conversational system if Gemini is unavailable
  if (!isGeminiAvailable()) {
    const query = message.toLowerCase();
    let reply = "Thank you for reaching out to Aptiora Chat Support! Let me guide you. We offer premium courses in Web Development, AI/ML, Data Science, and Cybersecurity. We also match candidates to remote paid/unpaid internships with our global hiring partners. How can I help you enroll or find an internship?";
    
    if (query.includes("course") || query.includes("learn") || query.includes("fees") || query.includes("cost") || query.includes("enroll")) {
      reply = "Our course fees range from $199 to $499 depending on the tier. Each course offers industry certification badges, expert-led live support, and remote workspace environment access! You can look through our 'Courses' tab directly above to find more details.";
    } else if (query.includes("intern") || query.includes("stipend") || query.includes("job") || query.includes("placement")) {
      reply = "Aptiora matches qualified trainees directly into our remote internship pool (like Aptiora Labs, Nexus Cyber, and Sync Technologies) for 3-month projects. 95% of our candidates receive certificates and placement assistance. You can apply right in the Internship section!";
    } else if (query.includes("contact") || query.includes("phone") || query.includes("email") || query.includes("location") || query.includes("office")) {
      reply = "You can contact our admissions desk via admissions@aptiora.edu or reach us on social platforms linked below. Our virtual headquarters is located in Silicon Valley, but we accept global participants coordinates!";
    } else if (query.includes("upskill") || query.includes("executive") || query.includes("transition")) {
      reply = "Upskilling is essential! We offer Executive Tech leadership coaching and Career Transition boots curated specifically to turn non-tech practitioners into skilled software engineers. Check out our Upskill sections on the main page.";
    }

    return res.json({
      success: true,
      isAI: false,
      reply
    });
  }

  try {
    const ai = getGeminiClient();
    
    // Structure chat contents
    const promptHistory = Array.isArray(chatHistory) 
      ? chatHistory.map((ch: any) => ({
          role: ch.role === "user" ? "user" : "model",
          parts: [{ text: ch.text }]
        }))
      : [];

    // Add current message
    promptHistory.push({
      role: "user",
      parts: [{ text: message }]
    });

    const systemPromptByLine = [
      "You are 'Aptiora AI Chat Bot', an expert admissions and career guidance counselor for Aptiora EdTech Platform.",
      "Aptiora provides professional industry-focused Courses, remote Internships, and Upskilling Programs.",
      "Keep your tone highly professional, modern, supportive, encouraging, and clear.",
      "Help prospective students find resources or assist with questions about our curriculum.",
      "Here is our Course Catalog:",
      JSON.stringify(COURSE_CATALOG),
      "Here are our Internship Programs:",
      JSON.stringify(INTERNSHIP_PROGRAMS),
      "Here are our Upskill Programs:",
      JSON.stringify(UPSKILLING_PROGRAMS),
      "Speak clearly, using concise, highly readable answers. Avoid long-winded paragraphs. Keep it friendly and concise (max 3 sentences per reply if possible, except when presenting details)."
    ].join("\n");

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptHistory,
      config: {
        systemInstruction: systemPromptByLine,
      }
    });

    return res.json({
      success: true,
      isAI: true,
      reply: response.text?.trim() || "Thank you for contacting Aptiora support. I am ready to guide you on courses and internships!"
    });

  } catch (error: any) {
    console.error("Gemini chat failed:", error);
    return res.status(500).json({ error: "Failed to process chat with AI", details: error.message });
  }
});

// Configure Vite middleware in development or static serving in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite Development Server Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving static production assets from dist/...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Aptiora Server] Running successfully on http://localhost:${PORT}`);
  });
}

startServer();
