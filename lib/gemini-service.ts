// src/services/geminiService.js
import { GoogleGenerativeAI } from "@google/generative-ai"

const API_KEY = "AIzaSyDYwNVAwhiHiyc4TDXFHSOzYX4olHAq3Dg"
const genAI = new GoogleGenerativeAI(API_KEY)

export async function evaluateAnswer(question, options, correctAnswer, selectedAnswer) {
  try {
    console.log("Evaluating answer with Gemini AI...")
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })

    const isCorrect = selectedAnswer === correctAnswer

    const prompt = `As an educational assessment AI, analyze this MCQ response and provide structured feedback:

Question: ${question}
Options: ${options.map((opt, idx) => `${String.fromCharCode(97 + idx)}) ${opt}`).join(", ")}
Correct Answer: ${correctAnswer}
Student Selected: ${selectedAnswer}
Is Correct: ${isCorrect}

Please provide a JSON response with the following structure:
{
  "verdict": "${isCorrect ? "correct" : "incorrect"}",
  "explanation": "Clear explanation of why the answer is correct/incorrect",
  "additionalFact": "${isCorrect ? "Interesting additional fact related to the topic" : ""}",
  "mistakeAnalysis": "${!isCorrect ? "Analysis of why the student might have chosen this wrong option" : ""}",
  "improvementTips": "${!isCorrect ? "Specific tips for improvement in this topic area" : ""}",
  "shortNotes": ["Key concept 1", "Key concept 2", "Key concept 3"],
  "confidence": 0.95
}

Return only valid JSON without any markdown formatting or additional text.`

    console.log("Sending prompt to Gemini API...")
    const result = await model.generateContent(prompt)

    if (!result.response) {
      throw new Error("No response received from API")
    }

    const responseText = result.response.text()
    console.log("Raw API response:", responseText)

    // Clean the response and parse JSON
    let cleanResponse = responseText
    if (cleanResponse.includes("```json")) {
      cleanResponse = cleanResponse.replace(/```json\n?/g, "").replace(/```/g, "")
    }

    const feedback = JSON.parse(cleanResponse)
    console.log("Parsed feedback:", feedback)

    return feedback
  } catch (error) {
    console.error("Gemini API Error:", error)

    // Fallback response in case of API failure
    return {
      verdict: selectedAnswer === correctAnswer ? "correct" : "incorrect",
      explanation:
        selectedAnswer === correctAnswer
          ? "Correct! Great job on getting this answer right."
          : "Incorrect. Please review the concepts related to this question.",
      additionalFact: selectedAnswer === correctAnswer ? "Keep up the good work!" : "",
      mistakeAnalysis: selectedAnswer !== correctAnswer ? "Consider reviewing the topic more carefully." : "",
      improvementTips: selectedAnswer !== correctAnswer ? "Practice more questions on this topic." : "",
      shortNotes: ["Review the concept", "Practice more", "Study the topic"],
      confidence: 0.8,
    }
  }
}

export async function generateQuizSummary(results, totalQuestions) {
  try {
    console.log("Generating quiz summary with Gemini AI...")
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })

    const correctAnswers = results.filter((result) => result.isCorrect).length
    const incorrectAnswers = results.filter((result) => !result.isCorrect).length
    const scorePercentage = Math.round((correctAnswers / totalQuestions) * 100)

    const incorrectTopics = results
      .filter((result) => !result.isCorrect)
      .map((result) => result.question)
      .join("; ")

    const prompt = `As an educational assessment AI, provide a comprehensive quiz summary:

Quiz Results:
- Total Questions: ${totalQuestions}
- Correct Answers: ${correctAnswers}
- Incorrect Answers: ${incorrectAnswers}
- Score: ${scorePercentage}%

Incorrect Questions: ${incorrectTopics}

Please provide a JSON response with:
{
  "overallFeedback": "Detailed performance feedback based on the score",
  "strengths": ["Strength area 1", "Strength area 2"],
  "weakAreas": ["Weak area 1", "Weak area 2"],
  "studyRecommendations": ["Specific study recommendation 1", "Specific study recommendation 2"],
  "encouragement": "Motivational message for the student"
}

Return only valid JSON without any markdown formatting.`

    const result = await model.generateContent(prompt)
    const responseText = result.response.text()

    let cleanResponse = responseText
    if (cleanResponse.includes("```json")) {
      cleanResponse = cleanResponse.replace(/```json\n?/g, "").replace(/```/g, "")
    }

    return JSON.parse(cleanResponse)
  } catch (error) {
    console.error("Summary generation error:", error)

    const correctAnswers = results.filter((result) => result.isCorrect).length
    const scorePercentage = Math.round((correctAnswers / totalQuestions) * 100)

    return {
      overallFeedback:
        scorePercentage >= 80
          ? "Excellent performance! You have a strong understanding of the concepts."
          : scorePercentage >= 60
            ? "Good job! You have a solid foundation but there's room for improvement."
            : "Keep practicing! Learning takes time and effort.",
      strengths: ["Problem solving", "Basic concepts"],
      weakAreas: ["Advanced topics", "Complex scenarios"],
      studyRecommendations: ["Review incorrect answers", "Practice more questions"],
      encouragement: "Keep learning and improving!",
    }
  }
}

export async function generateShortNotes(weakTopics) {
  try {
    console.log("Generating short notes with Gemini AI...")
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })

    const prompt = `Create concise study notes for these topics: ${weakTopics.join(", ")}

Provide a JSON response with short, focused study notes:
{
  "notes": {
    "${weakTopics[0] || "Topic 1"}": ["Key point 1", "Key point 2", "Key point 3"],
    "${weakTopics[1] || "Topic 2"}": ["Key point 1", "Key point 2", "Key point 3"]
  }
}

Keep each point under 15 words. Return only valid JSON.`

    const result = await model.generateContent(prompt)
    const responseText = result.response.text()

    let cleanResponse = responseText
    if (cleanResponse.includes("```json")) {
      cleanResponse = cleanResponse.replace(/```json\n?/g, "").replace(/```/g, "")
    }

    return JSON.parse(cleanResponse)
  } catch (error) {
    console.error("Notes generation error:", error)
    return {
      notes: {
        "Study Topics": ["Review key concepts", "Practice regularly", "Focus on weak areas"],
      },
    }
  }
}

export async function askQuestion(
  question: string,
  grade: string,
  board: string,
  subject: string,
  language = "english",
) {
  try {
    console.log("Processing question with Gemini AI...")
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })

    const curriculumContext = getCurriculumContext(grade, board, subject)
    const languageInstructions = getLanguageInstructions(language)

    const prompt = `You are a friendly AI tutor for Indian students. Answer this question concisely and conversationally:

Student Details:
- Grade: ${grade}
- Board: ${board.toUpperCase()}
- Subject: ${subject}
- Preferred Language: ${language}

${curriculumContext}

${languageInstructions}

Question: ${question}

IMPORTANT RESPONSE GUIDELINES:
1. Keep responses SHORT (2-3 sentences maximum)
2. Be conversational and friendly, not formal
3. Don't provide complete explanations - give hints and encourage follow-up questions
4. Ask "Would you like me to explain more about [specific aspect]?" to encourage interaction
5. Use simple language appropriate for Grade ${grade}
6. If it's a complex topic, break it into smaller parts and only explain the first part
7. End with a question to keep the conversation going
8. Respond in ${language} language
9. Support Tanglish (Tamil-English mix) naturally
10. Be encouraging and make learning feel like a conversation with a friend

Example good response: "That's a great question! The answer is [brief answer]. This happens because [one key reason]. Would you like me to explain why this is important in real life?"

Please provide a SHORT, conversational response that encourages the student to ask follow-up questions.`

    const result = await model.generateContent(prompt)

    if (!result.response) {
      throw new Error("No response received from API")
    }

    const responseText = result.response.text()
    console.log("AI Tutor response generated successfully")

    return responseText
  } catch (error) {
    console.error("AI Tutor Error:", error)

    const fallbackMessages = {
      tamil: `ஹாய்! என்னால் இப்போது உங்கள் கேள்வியை புரிந்துகொள்ள முடியவில்லை. மீண்டும் கேட்கலாமா? 😊`,
      hindi: `हाय! मुझे अभी आपका सवाल समझने में दिक्कत हो रही है। फिर से पूछिए? 😊`,
      english: `Hey! I'm having trouble understanding your question right now. Could you ask again? 😊`,
    }

    return fallbackMessages[language as keyof typeof fallbackMessages] || fallbackMessages.english
  }
}

function getLanguageInstructions(language: string): string {
  switch (language) {
    case "tamil":
      return `Language Instructions:
- Respond in Tamil (தமிழ்) - keep it SHORT and friendly
- Use simple Tamil words, add English terms in brackets if needed
- Support Tanglish naturally - it's totally fine!
- Be like a helpful friend, not a textbook
- Always end with a question to keep chatting`

    case "hindi":
      return `Language Instructions:
- Respond in Hindi (हिंदी) - keep it SHORT and friendly  
- Use simple Hindi words, add English terms in brackets if needed
- Support Hindi-English mix naturally
- Be like a helpful friend, not a textbook
- Always end with a question to keep chatting`

    case "english":
    default:
      return `Language Instructions:
- Respond in simple English - keep it SHORT and friendly
- Support multilingual input (Tamil/Hindi mix is fine!)
- Be like a helpful friend, not a textbook
- Always end with a question to keep chatting`
  }
}

function getCurriculumContext(grade: string, board: string, subject: string): string {
  const boardUpper = board.toUpperCase()

  let context = `Curriculum Context for ${boardUpper} Grade ${grade} ${subject}:\n`

  if (boardUpper === "CBSE") {
    context += `- Follow NCERT textbooks and CBSE syllabus guidelines
- Reference specific NCERT chapters and examples
- Align with CBSE examination patterns and marking schemes
- Use terminology consistent with NCERT publications`

    if (subject.toLowerCase().includes("math")) {
      context += `\n- Reference NCERT Mathematics textbook for Grade ${grade}
- Follow CBSE problem-solving methodologies
- Include step-by-step solutions as per CBSE format`
    }

    if (subject.toLowerCase().includes("science")) {
      context += `\n- Reference NCERT Science textbook for Grade ${grade}
- Include practical applications and experiments from NCERT
- Follow CBSE science terminology and concepts`
    }

    if (subject.toLowerCase().includes("english")) {
      context += `\n- Reference NCERT English textbooks (Beehive, Moments, etc.)
- Follow CBSE English grammar and literature guidelines
- Include examples from prescribed CBSE texts`
    }
  } else if (boardUpper === "ICSE") {
    context += `- Follow ICSE Council syllabus and guidelines
- Reference ICSE prescribed textbooks and publications
- Align with ICSE examination patterns and detailed syllabi
- Use comprehensive approach typical of ICSE curriculum`
  } else if (boardUpper === "STATE BOARD") {
    context += `- Follow State Board curriculum guidelines
- Reference state-prescribed textbooks and materials
- Align with state board examination patterns
- Include regional examples and context relevant to the state`
  }

  return context
}

export async function generateAdaptiveQuestion(grade: string, board: string, subject: string, difficultyLevel: number) {
  try {
    console.log(`Generating adaptive question at difficulty level ${difficultyLevel}...`)
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })

    const curriculumContext = getCurriculumContext(grade, board, subject)

    const difficultyDescriptions = {
      1: "Very Easy - Basic recall and simple concepts",
      2: "Easy - Simple application of concepts",
      3: "Medium - Standard application and understanding",
      4: "Hard - Complex application and analysis",
      5: "Very Hard - Advanced analysis and synthesis",
    }

    const prompt = `Generate a multiple choice question for adaptive learning:

${curriculumContext}

Requirements:
- Grade: ${grade}
- Board: ${board.toUpperCase()}
- Subject: ${subject}
- Difficulty Level: ${difficultyLevel}/5 (${difficultyDescriptions[difficultyLevel as keyof typeof difficultyDescriptions]})

Generate a question that matches this exact difficulty level. Return ONLY valid JSON:

{
  "question": "Clear, well-formed question text",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctAnswer": "Exact text of correct option",
  "topic": "Specific topic/concept being tested",
  "difficulty": ${difficultyLevel}
}

Guidelines:
- Question should be appropriate for Grade ${grade} ${board.toUpperCase()} ${subject}
- Difficulty ${difficultyLevel}: ${difficultyDescriptions[difficultyLevel as keyof typeof difficultyDescriptions]}
- All options should be plausible
- Only one correct answer
- Topic should be specific (e.g., "Quadratic Equations", "Photosynthesis", "Verb Tenses")

Return only the JSON object, no markdown formatting.`

    const result = await model.generateContent(prompt)
    const responseText = result.response.text()

    let cleanResponse = responseText
    if (cleanResponse.includes("```json")) {
      cleanResponse = cleanResponse.replace(/```json\n?/g, "").replace(/```/g, "")
    }

    const question = JSON.parse(cleanResponse)
    question.id = Date.now()

    console.log("Generated adaptive question:", question)
    return question
  } catch (error) {
    console.error("Error generating adaptive question:", error)

    // Fallback question based on difficulty
    const fallbackQuestions = {
      1: {
        question: "What is 2 + 3?",
        options: ["4", "5", "6", "7"],
        correctAnswer: "5",
        topic: "Basic Addition",
      },
      2: {
        question: "What is the capital of India?",
        options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
        correctAnswer: "New Delhi",
        topic: "Indian Geography",
      },
      3: {
        question: "What is the square root of 64?",
        options: ["6", "7", "8", "9"],
        correctAnswer: "8",
        topic: "Square Roots",
      },
      4: {
        question: "Which gas is produced during photosynthesis?",
        options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
        correctAnswer: "Oxygen",
        topic: "Photosynthesis",
      },
      5: {
        question: "What is the derivative of x²?",
        options: ["x", "2x", "x²", "2x²"],
        correctAnswer: "2x",
        topic: "Calculus",
      },
    }

    const fallback = fallbackQuestions[difficultyLevel as keyof typeof fallbackQuestions] || fallbackQuestions[3]
    return {
      id: Date.now(),
      ...fallback,
      difficulty: difficultyLevel,
    }
  }
}

export async function evaluateQuizAnswer(
  question: string,
  options: string[],
  correctAnswer: string,
  selectedAnswer: string,
  topic: string,
) {
  try {
    console.log("Evaluating quiz answer with enhanced feedback...")
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })

    const isCorrect = selectedAnswer === correctAnswer

    const prompt = `As an educational AI, provide comprehensive feedback for this quiz answer:

Question: ${question}
Topic: ${topic}
Options: ${options.map((opt, idx) => `${String.fromCharCode(65 + idx)}) ${opt}`).join(", ")}
Correct Answer: ${correctAnswer}
Student Selected: ${selectedAnswer}
Is Correct: ${isCorrect}

Provide a JSON response with:
{
  "verdict": "${isCorrect ? "correct" : "incorrect"}",
  "explanation": "Clear explanation of why the answer is correct/incorrect",
  "interestingFact": "${isCorrect ? "Fascinating fact related to this topic" : "Helpful fact to remember for next time"}",
  "mistakeAnalysis": "${!isCorrect ? "Why the student might have chosen this option" : ""}",
  "shortNotes": ["Key concept 1", "Key concept 2", "Key concept 3"],
  "confidence": 0.95
}

Make the explanation educational and encouraging. Include an interesting fact that helps with learning.
Return only valid JSON without markdown formatting.`

    const result = await model.generateContent(prompt)
    const responseText = result.response.text()

    let cleanResponse = responseText
    if (cleanResponse.includes("```json")) {
      cleanResponse = cleanResponse.replace(/```json\n?/g, "").replace(/```/g, "")
    }

    return JSON.parse(cleanResponse)
  } catch (error) {
    console.error("Error evaluating quiz answer:", error)

    return {
      verdict: selectedAnswer === correctAnswer ? "correct" : "incorrect",
      explanation:
        selectedAnswer === correctAnswer
          ? "Correct! Well done on getting this right."
          : "Incorrect. The correct answer helps you understand this concept better.",
      interestingFact: "Every question is a learning opportunity!",
      mistakeAnalysis: selectedAnswer !== correctAnswer ? "This is a common misconception in this topic." : "",
      shortNotes: ["Review the concept", "Practice similar problems", "Understand the fundamentals"],
      confidence: 0.8,
    }
  }
}

export async function generateQuizSummaryWithNotes(
  results: any[],
  totalQuestions: number,
  grade: string,
  board: string,
  subject: string,
) {
  try {
    console.log("Generating comprehensive quiz summary with AI notes...")
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })

    const correctAnswers = results.filter((result) => result.isCorrect).length
    const scorePercentage = Math.round((correctAnswers / totalQuestions) * 100)

    const incorrectTopics = results
      .filter((result) => !result.isCorrect)
      .map((result) => result.topic)
      .filter((topic, index, self) => self.indexOf(topic) === index) // Remove duplicates

    const correctTopics = results
      .filter((result) => result.isCorrect)
      .map((result) => result.topic)
      .filter((topic, index, self) => self.indexOf(topic) === index)

    const prompt = `Generate a comprehensive quiz summary with AI-generated study notes:

Quiz Performance:
- Grade: ${grade}, Board: ${board.toUpperCase()}, Subject: ${subject}
- Total Questions: ${totalQuestions}
- Correct: ${correctAnswers}
- Score: ${scorePercentage}%
- Strong Topics: ${correctTopics.join(", ") || "None identified"}
- Weak Topics: ${incorrectTopics.join(", ") || "None identified"}

Generate a JSON response with:
{
  "overallFeedback": "Personalized performance analysis based on the score and topics",
  "strengths": ["Strength area 1", "Strength area 2"],
  "weakAreas": ["Weak area 1", "Weak area 2"],
  "studyRecommendations": ["Specific study tip 1", "Specific study tip 2", "Specific study tip 3"],
  "aiGeneratedNotes": {
    "Topic 1": ["Key point 1", "Key point 2", "Key point 3"],
    "Topic 2": ["Key point 1", "Key point 2", "Key point 3"]
  },
  "encouragement": "Motivational message for continued learning"
}

For aiGeneratedNotes:
- Focus on the weak topics identified
- Provide 3-4 key study points per topic
- Make notes concise but comprehensive
- Include memory aids or tips where helpful

Return only valid JSON without markdown formatting.`

    const result = await model.generateContent(prompt)
    const responseText = result.response.text()

    let cleanResponse = responseText
    if (cleanResponse.includes("```json")) {
      cleanResponse = cleanResponse.replace(/```json\n?/g, "").replace(/```/g, "")
    }

    return JSON.parse(cleanResponse)
  } catch (error) {
    console.error("Error generating quiz summary:", error)

    const correctAnswers = results.filter((result) => result.isCorrect).length
    const scorePercentage = Math.round((correctAnswers / totalQuestions) * 100)
    const correctTopics = results.filter((result) => result.isCorrect).map((result) => result.topic)
    const incorrectTopics = results.filter((result) => !result.isCorrect).map((result) => result.topic)

    return {
      overallFeedback:
        scorePercentage >= 80
          ? "Excellent performance! You have a strong grasp of the concepts."
          : scorePercentage >= 60
            ? "Good work! You're on the right track with room for improvement."
            : "Keep practicing! Every attempt helps you learn and grow.",
      strengths: correctTopics.length > 0 ? correctTopics : ["Problem-solving approach", "Basic understanding"],
      weakAreas: incorrectTopics.length > 0 ? incorrectTopics : ["Concept application", "Attention to detail"],
      studyRecommendations: [
        "Review the topics you found challenging",
        "Practice more questions in weak areas",
        "Focus on understanding concepts rather than memorizing",
      ],
      aiGeneratedNotes: incorrectTopics.reduce((notes: any, topic: string) => {
        notes[topic] = ["Review fundamental concepts", "Practice with examples", "Understand real-world applications"]
        return notes
      }, {}),
      encouragement: "Learning is a journey - keep up the great work!",
    }
  }
}
