const ROLE_KEYWORDS = {
  "Product Manager": ["product", "roadmap", "features", "stakeholder", "user research", "backlog", "sprint", "MVP", "product strategy", "roadmapping", "requirements", "PRDs", "specifications", "metrics", "KPI", "user stories", "agile", "scrum", "product lifecycle"],
  "Project Manager": ["project", "timeline", "milestone", "deliverable", "budget", "resource", "scheduling", "risk", "stakeholder", "coordination", "planning", "execution", "monitoring", "reporting", "PMO", "scope", "WBS", "gantt", "critical path", "waterfall", "agile"],
  "Business Analyst": ["requirements", "analysis", "stakeholder", "process", "workflow", "documentation", "BRD", "FRD", "use case", "data analysis", "modeling", "BAU", "improvement", "gap analysis", "solution", "consulting", "functional", "technical", "specifications"],
  "Operations Manager": ["operations", "process", "efficiency", "optimization", "workflow", "supply chain", "inventory", "logistics", "vendor", "KPI", "metrics", "cost reduction", "throughput", "capacity", "planning", "resource allocation", "budget", "team management", "continuous improvement"],
  "HR Manager": ["human resources", "HR", "recruitment", "hiring", "talent", "employee relations", "performance management", "compensation", "benefits", "training", "development", "policy", "compliance", "labor law", "onboarding", "offboarding", "succession", "culture"],
  "Software Engineer": ["software", "engineering", "code", "development", "programming", "algorithm", "debugging", "testing", "refactoring", "architecture", "design patterns", "OOP", "data structures", "API", "database", "SQL", "NoSQL", "Git", "CI/CD", "agile", "scrum"],
  "Full Stack Developer": ["frontend", "backend", "full stack", "React", "Angular", "Vue", "Node.js", "Python", "Java", "REST API", "GraphQL", "database", "MongoDB", "PostgreSQL", "AWS", "Docker", "Kubernetes", "Git", "JavaScript", "TypeScript", "HTML", "CSS", "responsive design"],
  "Data Scientist": ["machine learning", "deep learning", "data science", "Python", "R", "TensorFlow", "PyTorch", "scikit-learn", "statistics", "analytics", "predictive modeling", "NLP", "computer vision", "data visualization", "Pandas", "NumPy", "SQL", "big data", "feature engineering"],
  "Data Analyst": ["data analysis", "analytics", "Excel", "SQL", "Tableau", "Power BI", "Python", "statistics", "reporting", "visualization", "dashboards", "data cleaning", "ETL", "business intelligence", "KPIs", "metrics", "insights", "trend analysis", "forecasting", "presentations"],
  "DevOps Engineer": ["DevOps", "CI/CD", "Jenkins", "Docker", "Kubernetes", "AWS", "Azure", "GCP", "infrastructure", "automation", "scripting", "Terraform", "Ansible", "pipeline", "monitoring", "logging", "cloud", "Linux", "configuration management", "release management"],
  "Cloud Engineer": ["cloud", "AWS", "Azure", "GCP", "infrastructure", "architecture", "serverless", "Lambda", "Kubernetes", "Docker", "networking", "security", "compliance", "cost optimization", "migration", "IaC", "Terraform", "cloudformation", "monitoring", "disaster recovery"]
};

const LEADERSHIP_KEYWORDS = [
  "led", "managed", "directed", "owned", "spearheaded", "championed",
  "mentored", "coached", "developed", "built", "established", "created",
  "implemented", "optimized", "transformed", "restructured", "negotiated",
  "approved", "authorized", "decided", "strategic", "vision", "roadmap"
];

const METRICS_PATTERNS = [
  /(\d+%)\s*(increase|decrease|reduction|growth|improvement)/gi,
  /\$[\d,]+(?:\.\d+)?(?:\s*(million|billion|M|B))?/g,
  /(\d+)\s*(x|times|fold)/gi,
  /(\$|€|£)\s*\d+[\d,]*\.?\d*\s*(k|m|billion)?/gi,
  /(\d+)\s*(employees|team members|reports|direct reports)/gi,
  /(\d+%)\s*(conversion|retention|engagement|adoption)/gi,
  /saved\s*\$?[\d,]+/gi,
  /reduced\s*\d+%/gi,
  /improved\s*\d+%/gi
];

const ACTION_VERBS = [
  "led", "managed", "coordinated", "developed", "implemented",
  "analyzed", "optimized", "streamlined", "reduced", "increased",
  "delivered", "executed", "facilitated", "negotiated", "influenced",
  "achieved", "exceeded", "transformed", "established", "created"
];

class ATSEngine {
  /**
   * Evaluate a resume against a target role and return a detailed scoring breakdown.
   * @param {string} resumeText - The full text of the resume.
   * @param {string} targetRole - The target role to evaluate against.
   * @returns {object} Scoring results with individual category scores and feedback.
   */
  evaluate(resumeText, targetRole) {
    const text = resumeText || '';
    const role = targetRole || '';

    const roleRelevance = this._evaluateRoleRelevance(text, role);
    const leadership = this._evaluateLeadership(text);
    const impactMetrics = this._evaluateImpactMetrics(text);
    const resumeStructure = this._evaluateResumeStructure(text);
    const languageQuality = this._evaluateLanguageQuality(text);

    const atsScore = roleRelevance + leadership + impactMetrics + resumeStructure + languageQuality;

    let shortlistProbability;
    if (atsScore >= 80) {
      shortlistProbability = 'High';
    } else if (atsScore >= 60) {
      shortlistProbability = 'Medium';
    } else {
      shortlistProbability = 'Low';
    }

    const strengths = this._extractStrengths(text, role, {
      roleRelevance,
      leadership,
      impactMetrics,
      resumeStructure,
      languageQuality
    });

    const weaknesses = this._extractWeaknesses(text, role, {
      roleRelevance,
      leadership,
      impactMetrics,
      resumeStructure,
      languageQuality
    });

    const suggestions = this._generateSuggestions(text, role, {
      roleRelevance,
      leadership,
      impactMetrics,
      resumeStructure,
      languageQuality
    });

    return {
      ats_score: atsScore,
      shortlist_probability: shortlistProbability,
      role_relevance_score: roleRelevance,
      leadership_score: leadership,
      impact_metrics_score: impactMetrics,
      resume_structure_score: resumeStructure,
      language_quality_score: languageQuality,
      factual_strengths: strengths,
      factual_weaknesses: weaknesses,
      improvement_suggestions: suggestions
    };
  }

  /**
   * Evaluate role relevance based on keyword matching (max 30 points).
   * @param {string} text
   * @param {string} role
   * @returns {number}
   */
  _evaluateRoleRelevance(text, role) {
    const keywords = ROLE_KEYWORDS[role];
    if (!keywords || keywords.length === 0) {
      return 0;
    }

    const textLower = text.toLowerCase();
    let matchCount = 0;

    for (const keyword of keywords) {
      if (textLower.includes(keyword.toLowerCase())) {
        matchCount++;
      }
    }

    const matchRatio = matchCount / keywords.length;
    const score = Math.round(matchRatio * 30);

    return Math.min(score, 30);
  }

  /**
   * Evaluate leadership language in the resume (max 25 points).
   * @param {string} text
   * @returns {number}
   */
  _evaluateLeadership(text) {
    const textLower = text.toLowerCase();
    let matchCount = 0;

    for (const keyword of LEADERSHIP_KEYWORDS) {
      if (this._hasContext(textLower, keyword.toLowerCase())) {
        matchCount++;
      }
    }

    const matchRatio = matchCount / LEADERSHIP_KEYWORDS.length;
    const score = Math.round(matchRatio * 25);

    return Math.min(score, 25);
  }

  /**
   * Evaluate the presence of quantifiable impact metrics (max 20 points).
   * @param {string} text
   * @returns {number}
   */
  _evaluateImpactMetrics(text) {
    let totalMatches = 0;

    for (const pattern of METRICS_PATTERNS) {
      // Reset lastIndex since patterns use the global flag
      pattern.lastIndex = 0;
      const matches = text.match(pattern);
      if (matches) {
        totalMatches += matches.length;
      }
    }

    // Scale: 0 matches = 0, 5+ matches = full 20 points
    const score = Math.round(Math.min(totalMatches / 5, 1) * 20);

    return Math.min(score, 20);
  }

  /**
   * Evaluate the structural quality of the resume (max 15 points).
   * @param {string} text
   * @returns {number}
   */
  _evaluateResumeStructure(text) {
    let score = 0;
    const textLower = text.toLowerCase();

    // Check for common resume sections
    const sections = ['experience', 'education', 'skills', 'summary', 'objective', 'certifications', 'projects', 'achievements'];
    let sectionCount = 0;
    for (const section of sections) {
      if (textLower.includes(section)) {
        sectionCount++;
      }
    }
    // Up to 6 points for sections (at least 4 sections for full marks)
    score += Math.round(Math.min(sectionCount / 4, 1) * 6);

    // Check for contact information patterns
    const emailPattern = /[\w.+-]+@[\w-]+\.[\w.-]+/;
    const phonePattern = /(\+?\d[\d\-.\s()]{7,}\d)/;
    const linkedinPattern = /linkedin\.com/i;

    if (emailPattern.test(text)) score += 2;
    if (phonePattern.test(text)) score += 2;
    if (linkedinPattern.test(text)) score += 1;

    // Check for reasonable length (at least 200 words for a proper resume)
    const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;
    if (wordCount >= 200) {
      score += 2;
    } else if (wordCount >= 100) {
      score += 1;
    }

    // Check for bullet points or structured listing
    const bulletPatterns = /[•\-\*►▪]/;
    if (bulletPatterns.test(text)) {
      score += 2;
    }

    return Math.min(score, 15);
  }

  /**
   * Evaluate the language quality using action verbs (max 10 points).
   * @param {string} text
   * @returns {number}
   */
  _evaluateLanguageQuality(text) {
    const textLower = text.toLowerCase();
    let actionVerbCount = 0;

    for (const verb of ACTION_VERBS) {
      if (textLower.includes(verb.toLowerCase())) {
        actionVerbCount++;
      }
    }

    // Scale: use of 10+ action verbs = full marks
    const verbScore = Math.round(Math.min(actionVerbCount / 10, 1) * 5);

    // Check for first-person pronoun avoidance (professional style)
    const firstPersonPattern = /\b(I|me|my|mine|myself)\b/g;
    const firstPersonMatches = text.match(firstPersonPattern);
    const firstPersonCount = firstPersonMatches ? firstPersonMatches.length : 0;

    let pronounScore;
    if (firstPersonCount === 0) {
      pronounScore = 3;
    } else if (firstPersonCount <= 3) {
      pronounScore = 2;
    } else {
      pronounScore = 1;
    }

    // Check for spelling/grammar red flags (very long words often indicate issues)
    const words = text.split(/\s+/).filter(w => w.length > 0);
    const longWords = words.filter(w => w.length > 20);
    const cleanScore = longWords.length === 0 ? 2 : 1;

    const score = verbScore + pronounScore + cleanScore;

    return Math.min(score, 10);
  }

  /**
   * Extract factual strengths from the resume.
   * @param {string} text
   * @param {string} role
   * @param {object} scores
   * @returns {string[]}
   */
  _extractStrengths(text, role, scores) {
    const strengths = [];
    const textLower = text.toLowerCase();

    // Role relevance strengths
    if (scores.roleRelevance >= 20) {
      const keywords = ROLE_KEYWORDS[role] || [];
      const matched = keywords.filter(kw => textLower.includes(kw.toLowerCase()));
      strengths.push(`Strong role alignment: resume contains ${matched.length} relevant keywords for ${role}`);
    }

    // Leadership strengths
    if (scores.leadership >= 15) {
      const matched = LEADERSHIP_KEYWORDS.filter(kw => this._hasContext(textLower, kw.toLowerCase()));
      strengths.push(`Demonstrates leadership with ${matched.length} leadership indicators (e.g., ${matched.slice(0, 3).join(', ')})`);
    }

    // Impact metrics strengths
    if (scores.impactMetrics >= 12) {
      strengths.push('Resume includes quantifiable achievements and impact metrics');
    }

    // Structure strengths
    if (scores.resumeStructure >= 10) {
      strengths.push('Well-structured resume with clear sections and contact information');
    }

    // Language quality strengths
    if (scores.languageQuality >= 7) {
      strengths.push('Professional language with strong action verbs');
    }

    // Check for specific strong patterns
    const certPatterns = /certif(ied|ication)/gi;
    if (certPatterns.test(text)) {
      strengths.push('Includes professional certifications');
    }

    const degreePatterns = /(bachelor|master|phd|mba|doctorate|degree)/gi;
    if (degreePatterns.test(text)) {
      strengths.push('Educational qualifications clearly stated');
    }

    if (strengths.length === 0) {
      strengths.push('Resume submitted for evaluation');
    }

    return strengths;
  }

  /**
   * Extract factual weaknesses from the resume.
   * @param {string} text
   * @param {string} role
   * @param {object} scores
   * @returns {string[]}
   */
  _extractWeaknesses(text, role, scores) {
    const weaknesses = [];
    const textLower = text.toLowerCase();

    // Role relevance weaknesses
    if (scores.roleRelevance < 15) {
      const keywords = ROLE_KEYWORDS[role] || [];
      const missing = keywords.filter(kw => !textLower.includes(kw.toLowerCase()));
      weaknesses.push(`Low role keyword match: missing ${missing.length} of ${keywords.length} expected keywords for ${role}`);
    }

    // Leadership weaknesses
    if (scores.leadership < 10) {
      weaknesses.push('Limited leadership language — few indicators of ownership or initiative');
    }

    // Impact metrics weaknesses
    if (scores.impactMetrics < 8) {
      weaknesses.push('Few or no quantifiable achievements — metrics like percentages, dollar amounts, or team sizes are missing');
    }

    // Structure weaknesses
    if (scores.resumeStructure < 8) {
      const sections = ['experience', 'education', 'skills', 'summary'];
      const missing = sections.filter(s => !textLower.includes(s));
      if (missing.length > 0) {
        weaknesses.push(`Missing common resume sections: ${missing.join(', ')}`);
      }
    }

    // Contact info weaknesses
    const emailPattern = /[\w.+-]+@[\w-]+\.[\w.-]+/;
    if (!emailPattern.test(text)) {
      weaknesses.push('No email address detected in resume');
    }

    const phonePattern = /(\+?\d[\d\-.\s()]{7,}\d)/;
    if (!phonePattern.test(text)) {
      weaknesses.push('No phone number detected in resume');
    }

    // Language weaknesses
    if (scores.languageQuality < 5) {
      weaknesses.push('Weak action verbs — resume may sound passive or lack impact');
    }

    // Length check
    const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;
    if (wordCount < 100) {
      weaknesses.push(`Resume appears too short (${wordCount} words) — consider adding more detail`);
    }

    return weaknesses;
  }

  /**
   * Generate actionable improvement suggestions.
   * @param {string} text
   * @param {string} role
   * @param {object} scores
   * @returns {string[]}
   */
  _generateSuggestions(text, role, scores) {
    const suggestions = [];
    const textLower = text.toLowerCase();

    // Role-specific keyword suggestions
    if (scores.roleRelevance < 20) {
      const keywords = ROLE_KEYWORDS[role] || [];
      const missing = keywords.filter(kw => !textLower.includes(kw.toLowerCase()));
      if (missing.length > 0) {
        const topMissing = missing.slice(0, 5).join(', ');
        suggestions.push(`Add role-specific keywords: ${topMissing}`);
      }
    }

    // Leadership suggestions
    if (scores.leadership < 15) {
      suggestions.push('Use stronger leadership verbs like "led", "spearheaded", "championed", "directed", or "established"');
    }

    // Impact metrics suggestions
    if (scores.impactMetrics < 12) {
      suggestions.push('Add quantifiable results — e.g., "Increased revenue by 25%", "Managed team of 12", "Reduced costs by $50K"');
    }

    // Structure suggestions
    if (scores.resumeStructure < 10) {
      suggestions.push('Ensure resume has clear sections: Summary, Experience, Education, Skills, and Certifications');

      const emailPattern = /[\w.+-]+@[\w-]+\.[\w.-]+/;
      if (!emailPattern.test(text)) {
        suggestions.push('Add a professional email address to the contact section');
      }

      const linkedinPattern = /linkedin\.com/i;
      if (!linkedinPattern.test(text)) {
        suggestions.push('Include your LinkedIn profile URL');
      }
    }

    // Language suggestions
    if (scores.languageQuality < 7) {
      suggestions.push('Start bullet points with action verbs: "Delivered", "Optimized", "Implemented", "Achieved"');
      suggestions.push('Avoid first-person pronouns (I, me, my) — use implied first person instead');
    }

    // General best practices
    const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;
    if (wordCount < 200) {
      suggestions.push('Expand resume content — aim for at least 400-600 words with detailed experience descriptions');
    }

    if (wordCount > 1500) {
      suggestions.push('Consider condensing the resume — aim for 1-2 pages maximum for most roles');
    }

    const bulletPatterns = /[•\-\*►▪]/;
    if (!bulletPatterns.test(text)) {
      suggestions.push('Use bullet points to list achievements and responsibilities for better readability');
    }

    if (suggestions.length === 0) {
      suggestions.push('Resume is well-optimized. Consider tailoring it further for specific job descriptions.');
    }

    return suggestions;
  }

  /**
   * Check if a keyword appears in a meaningful context (not just as a substring of another word).
   * Uses word boundary matching for single words, and simple includes for multi-word phrases.
   * @param {string} text - Lowercased resume text.
   * @param {string} keyword - Lowercased keyword to search for.
   * @returns {boolean}
   */
  _hasContext(text, keyword) {
    if (keyword.includes(' ')) {
      // Multi-word phrase — simple inclusion check
      return text.includes(keyword);
    }
    // Single word — use word boundary regex
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(`\\b${escaped}\\b`, 'i');
    return pattern.test(text);
  }
}

module.exports = ATSEngine;
