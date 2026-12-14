
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const detectCropDisease = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a crop image.",
      });
    }

    const { cropName, language } = req.body;

    const selectedCrop = cropName?.trim() || "Unknown (identify automatically)";
    const responseLanguage =
      language === "Nepali" ? "Nepali" : "English";

    const base64Image = req.file.buffer.toString("base64");

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",

      contents: [
        {
          role: "user",
          parts: [
            {
              text: `
You are Smart Krishi AI, an AI plant health assistant
for farmers across Nepal.

Analyze the uploaded plant image carefully.

Farmer's selected crop: ${selectedCrop}

If the selected crop is unknown, try to identify it from the image.
If the selected crop conflicts with the image, mention the uncertainty.

Respond entirely in ${responseLanguage}.
Use simple language that farmers can understand.

Organize your response using these sections:

1. Crop identified
2. Visible symptoms
3. Possible disease or plant health issue
4. Possible causes
5. Recommended next steps
6. Prevention advice

Important rules:
- Do not invent diseases or symptoms.
- If the image is unclear, explain that.
- Never claim that a disease is confirmed from an image alone.
- Do not invent pesticide or fertilizer dosages.
- Do not recommend a specific chemical treatment without sufficient information.
- Recommend consulting a local agricultural technician before chemical treatment.
- Mention if additional photographs or information are needed.
- Keep recommendations practical for farmers in Nepal.
              `,
            },
            {
              inlineData: {
                mimeType: req.file.mimetype,
                data: base64Image,
              },
            },
          ],
        },
      ],
    });

    return res.status(200).json({
      success: true,
      cropName: selectedCrop,
      language: responseLanguage,
      analysis: response.text,
    });
  } catch (error) {
    console.error("Crop Disease Detection Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to analyze the crop image. Please try again.",
    });
  }
};

module.exports = { detectCropDisease };
