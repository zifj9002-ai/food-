var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var ai = new import_genai.GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build"
    }
  }
});
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = 3e3;
  app.use(import_express.default.json({ limit: "10mb" }));
  app.post("/api/analyze-food", async (req, res) => {
    try {
      const { image, language, profile } = req.body;
      if (!image) {
        return res.status(400).json({ error: "No image provided" });
      }
      const prompt = language === "ar" ? `\u062D\u0644\u0644 \u0647\u0630\u0647 \u0627\u0644\u0635\u0648\u0631\u0629 \u0644\u0644\u0637\u0639\u0627\u0645. \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0647\u0648 ${profile.gender === "male" ? "\u0630\u0643\u0631" : "\u0623\u0646\u062B\u0649"}\u060C \u0639\u0645\u0631\u0647 ${profile.age} \u0633\u0646\u0629\u060C \u0648\u0648\u0632\u0646\u0647 ${profile.weight} \u0643\u062C\u0645. 
           \u0642\u0645 \u0628\u062A\u0642\u062F\u064A\u0645 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u062A\u0627\u0644\u064A\u0629 \u0628\u0635\u064A\u063A\u0629 JSON:
           - name: \u0627\u0633\u0645 \u0627\u0644\u0637\u0639\u0627\u0645
           - weightEstimation: \u062A\u0642\u062F\u064A\u0631 \u0627\u0644\u0648\u0632\u0646 \u0628\u0627\u0644\u062C\u0631\u0627\u0645
           - calories: \u0627\u0644\u0633\u0639\u0631\u0627\u062A \u0627\u0644\u062D\u0631\u0627\u0631\u064A\u0629 \u0627\u0644\u0645\u0642\u062F\u0631\u0629
           - healthRating: \u062A\u0642\u064A\u064A\u0645 \u0635\u062D\u064A \u0645\u0646 1 \u0625\u0644\u0649 10
           - healthSummary: \u0646\u0628\u0630\u0629 \u0639\u0646 \u0627\u0644\u0637\u0639\u0627\u0645 \u0648\u0647\u0644 \u0647\u0648 \u0645\u0641\u064A\u062F \u0623\u0645 \u0644\u0627 (\u0628\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629)
           - healthyAlternatives: \u0642\u0627\u0626\u0645\u0629 \u0628\u0628\u062F\u0627\u0626\u0644 \u0635\u062D\u064A\u0629 (\u0628\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629)
           - breakdown: \u062A\u062D\u0644\u064A\u0644 \u0644\u0644\u0645\u0643\u0648\u0646\u0627\u062A (\u0627\u0644\u0628\u0631\u0648\u062A\u064A\u0646\u060C \u0627\u0644\u0643\u0631\u0628\u0648\u0647\u064A\u062F\u0631\u0627\u062A\u060C \u0627\u0644\u062F\u0647\u0648\u0646)` : `Analyze this food image. The user is a ${profile.gender}, ${profile.age} years old, weighing ${profile.weight} kg.
           Provide the following information in JSON format:
           - name: Food name
           - weightEstimation: Estimated weight in grams
           - calories: Estimated calories
           - healthRating: Health rating from 1 to 10
           - healthSummary: Summary of the food and if it's healthy or not
           - healthyAlternatives: List of healthy alternatives
           - breakdown: Analysis of components (protein, carbs, fats)`;
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType: "image/jpeg",
                  data: image.split(",")[1]
                  // Remove data:image/jpeg;base64,
                }
              }
            ]
          }
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: import_genai.Type.OBJECT,
            properties: {
              name: { type: import_genai.Type.STRING },
              weightEstimation: { type: import_genai.Type.STRING },
              calories: { type: import_genai.Type.NUMBER },
              healthRating: { type: import_genai.Type.NUMBER },
              healthSummary: { type: import_genai.Type.STRING },
              healthyAlternatives: {
                type: import_genai.Type.ARRAY,
                items: { type: import_genai.Type.STRING }
              },
              breakdown: {
                type: import_genai.Type.OBJECT,
                properties: {
                  protein: { type: import_genai.Type.STRING },
                  carbs: { type: import_genai.Type.STRING },
                  fat: { type: import_genai.Type.STRING }
                }
              }
            },
            required: ["name", "weightEstimation", "calories", "healthRating", "healthSummary", "healthyAlternatives", "breakdown"]
          }
        }
      });
      res.json(JSON.parse(response.text));
    } catch (error) {
      console.error("Analysis Error:", error);
      res.status(500).json({ error: error.message || "Failed to analyze food" });
    }
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
