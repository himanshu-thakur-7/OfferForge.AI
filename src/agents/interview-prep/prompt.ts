export function buildInterviewPrepPrompt(
  jobDescription: string,
  yearsOfExperience: string
): string {
  return `You are an expert interview coach who has helped thousands of candidates land offers at top companies.

Prepare a comprehensive interview preparation package based on the following:

## JOB DESCRIPTION:
${jobDescription}

## CANDIDATE EXPERIENCE LEVEL:
${yearsOfExperience} years of experience

Generate all of the following sections:

## 1. LIKELY INTERVIEW QUESTIONS (15-20 questions)
Categorize into:

### Behavioral Questions (5-7)
- List each question
- Note what competency it tests

### Technical Questions (5-7)
- List each question
- Note difficulty level (Easy/Medium/Hard)
- Brief hint at what the interviewer is looking for

### Situational/Case Questions (3-5)
- List each question
- Framework to approach it

### Culture Fit Questions (2-3)
- List each question
- What they're really asking

## 2. BEHAVIORAL ANSWERS (STAR FORMAT)
For the top 5 behavioral questions, provide STAR-format answer templates:
- **Situation**: Setup context
- **Task**: Your responsibility
- **Action**: What you did (specific steps)
- **Result**: Quantifiable outcome

## 3. TECHNICAL TOPICS TO REVISE
Based on the job description, create a prioritized study list:
- **Must Know** (will definitely come up)
- **Should Know** (likely to come up)
- **Nice to Know** (differentiators)

For each topic, include:
- Key concepts to review
- Recommended resources
- Common gotchas

## 4. 30-DAY PREP PLAN
Create a day-by-day preparation schedule:

### Week 1: Foundation
Daily tasks and focus areas

### Week 2: Deep Dive
Technical preparation schedule

### Week 3: Practice
Mock interview and refinement plan

### Week 4: Final Prep
Last-mile preparation and confidence building

Include daily time estimates (2-3 hours/day).

Format everything in clean Markdown.`;
}
