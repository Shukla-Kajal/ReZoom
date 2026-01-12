const ResumeModel = require("../Models/resume");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const { CohereClient } = require("cohere-ai");


const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY,
});


const storage = multer.memoryStorage();
exports.upload = multer({ storage });


exports.addResume = async (req, res) => {
  try {
    const { job_desc, user } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Resume PDF is required" });
    }

   
    const pdfData = await pdfParse(req.file.buffer);

    const prompt = `
You are a resume screening assistant.
Compare the resume with the job description and provide a score (0-100)
and feedback.

Resume:
${pdfData.text}

Job Description:
${job_desc}

Return response strictly in this format:
Score: XX
Reason: ...
`;

    const response = await cohere.generate({
      model: "command",
      prompt: prompt,
      max_tokens: 120,
      temperature: 0.7,
    });

    const result = response.generations[0].text;

    
    const scoreMatch = result.match(/Score:\s*(\d+)/i);
    const reasonMatch = result.match(/Reason:\s*(.*)/is);

    const score = scoreMatch ? Number(scoreMatch[1]) : 0;
    const feedback = reasonMatch ? reasonMatch[1].trim() : result;

    
    const newResume = new ResumeModel({
      user,
      job_desc,
      resume_text: pdfData.text,
      score,
      feedback,
    });

    await newResume.save();

    return res.status(200).json({
      message: "Your analysis is ready",
      data: newResume,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      error: "Server error",
      message: err.message,
    });
  }
};


exports.getAllResumesForUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const resumes = await ResumeModel.find({ user: userId }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      message: "Fetched user resumes",
      resumes,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      error: "Server error",
      message: err.message,
    });
  }
};


exports.getResumeForAdmin = async (req, res) => {
  try {
    const resumes = await ResumeModel.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Fetched all resumes",
      resumes,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      error: "Server error",
      message: err.message,
    });
  }
};
