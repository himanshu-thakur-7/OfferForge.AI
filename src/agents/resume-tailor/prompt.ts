export function buildResumeTailorPrompt(resume: string, jobDescription: string, profileContext?: string): string {
  return `You are an expert resume writer and ATS optimization specialist.

I need you to analyze the following resume against the job description and provide comprehensive optimization.

## RESUME:
${resume}

## JOB DESCRIPTION:
${jobDescription}

${profileContext ? `## ADDITIONAL PROFILE DATA (GitHub/Portfolio):\n${profileContext}\n\nUse this data to enrich the resume with relevant projects, contributions, and professional details.` : ""}

Please provide the following sections, each clearly labeled:

## 1. TAILORED RESUME REWRITE
Rewrite the resume to be perfectly tailored for this specific job. Maintain the candidate's real experience but reframe accomplishments to align with the role. Use strong action verbs and quantifiable results.

## 2. ATS KEYWORD OPTIMIZATION
List the critical ATS keywords from the job description. For each keyword:
- Indicate if it's present in the resume (✅) or missing (❌)
- Suggest where to naturally incorporate missing keywords
- Priority rank: HIGH / MEDIUM / LOW

## 3. SKILLS GAP ANALYSIS
Compare the candidate's skills against job requirements:
- **Strong Matches**: Skills the candidate clearly demonstrates
- **Partial Matches**: Skills that could be better highlighted
- **Gaps**: Required skills not evident in the resume
- **Recommendations**: How to address each gap

## 4. BULLET IMPROVEMENT SUGGESTIONS
For each major bullet point in the resume:
- Original bullet
- Improved version (using STAR method, quantified results)
- Why the improvement works better

Format everything in clean Markdown.`;
}
