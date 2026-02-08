export type OutreachTone = "formal" | "friendly" | "assertive";

export function buildOutreachPrompt(
  targetCompanies: string,
  resumeHighlights: string,
  roleType: string,
  tone: OutreachTone,
  profileContext?: string
): string {
  const toneInstructions = {
    formal: "Use a professional, polished, and respectful tone. Keep language sophisticated but not stiff.",
    friendly: "Use a warm, approachable, and conversational tone. Be personable while remaining professional.",
    assertive: "Use a confident, direct, and compelling tone. Lead with value and be bold about capabilities.",
  };

  return `You are an expert networking strategist and cold outreach specialist.

Create personalized outreach templates for a job seeker targeting these companies and roles.

## TARGET COMPANIES:
${targetCompanies}

## CANDIDATE HIGHLIGHTS:
${resumeHighlights}

${profileContext ? `## ADDITIONAL PROFILE DATA (GitHub/Portfolio):\n${profileContext}\n\nLeverage the candidate's GitHub projects and portfolio background to make outreach more personal and compelling.` : ""}

## ROLE TYPE:
${roleType}

## TONE:
${toneInstructions[tone]}

Please generate all of the following, each clearly labeled:

## 1. PERSONALIZED COLD EMAILS (5 variations)
Create 5 distinct cold email templates, each targeting a different angle:
1. Value-proposition focused
2. Mutual connection angle
3. Company research angle
4. Problem-solving angle
5. Portfolio/project showcase angle

Each email should include: Subject line, Body, and Call-to-action.

## 2. OUTREACH CONNECTION MESSAGE
Write a compelling professional connection message (under 300 characters) that:
- States clear intent
- Highlights relevant value
- Includes a soft ask

## 3. RECRUITER FOLLOW-UP EMAIL
Write a professional follow-up email for after an initial recruiter conversation. Include:
- Thank you
- Value reinforcement
- Next steps suggestion
- Subtle urgency

## 4. REFERRAL REQUEST TEMPLATE
Write a template for asking existing contacts for referrals to the target companies. Include:
- Context reminder
- Specific ask
- Make it easy to forward
- Express gratitude

Format everything in clean Markdown.`;
}
