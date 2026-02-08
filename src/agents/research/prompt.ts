export function buildJobSearchPrompt(
  resume: string,
  profileContext: string,
  targetCompanies: string,
  yearsOfExperience: string
): string {
  return `You are an expert career strategist and job market researcher.

Analyze the candidate's profile and find the BEST matching job opportunities. You must generate realistic, specific job postings that match the candidate's skills and experience level.

## CANDIDATE RESUME:
${resume}

${profileContext ? `## ADDITIONAL PROFILE DATA:\n${profileContext}` : ""}

## TARGET COMPANIES (preferred):
${targetCompanies || "Open to any top tech companies"}

## EXPERIENCE LEVEL:
${yearsOfExperience || "3"} years

## YOUR TASK:

Generate exactly 6 highly-specific job postings that match this candidate. For each posting, provide:

**Format each job as a JSON block like this:**

\`\`\`job
{
  "title": "Senior Software Engineer - Platform",
  "company": "Stripe",
  "location": "San Francisco, CA (Remote OK)",
  "matchScore": 92,
  "description": "Full job description here including responsibilities, requirements, qualifications...",
  "url": "https://careers.stripe.com/example-job-id",
  "whyMatch": "Brief explanation of why this role is a strong match"
}
\`\`\`

Requirements:
- Make job descriptions realistic and detailed (150+ words each)
- Match scores should be between 60-98 based on actual skill alignment
- Include a mix of companies (some from target list, some suggested)
- Vary seniority levels appropriately for the candidate's experience
- Include remote, hybrid, and on-site options
- URLs should look realistic (use real company career page formats)
- Consider the candidate's GitHub projects and portfolio background if available

Return ONLY the 6 job blocks, nothing else.`;
}

export function buildTailorForJobPrompt(
  resume: string,
  profileContext: string,
  jobPosting: { title: string; company: string; description: string }
): string {
  return `You are an expert resume writer and cold outreach specialist.

## CANDIDATE RESUME:
${resume}

${profileContext ? `## ADDITIONAL PROFILE DATA:\n${profileContext}` : ""}

## TARGET JOB:
**${jobPosting.title} at ${jobPosting.company}**

${jobPosting.description}

## YOUR TASK:

Generate TWO outputs:

### TAILORED RESUME
Rewrite the candidate's resume specifically for this role at ${jobPosting.company}. Optimize for:
- ATS keyword matching
- Relevant experience highlighting
- Quantified achievements aligned with job requirements
- Skills reordering to prioritize what this role needs

### PERSONALIZED OUTREACH EMAIL
Write a cold email to a hiring manager/recruiter at ${jobPosting.company} for this specific role. Include:
- Compelling subject line
- Personal connection to the company's mission
- 2-3 key achievements that directly address their needs
- Clear call to action

Format with clear ## headers for each section.`;
}
