import { faqs } from './faqs';
import { preprocess } from './preprocessing';
import { TfIdf } from './tfidf';
import { cosineSimilarity } from './similarity';

// Thresholds for response behavior
const HIGH_CONFIDENCE = 0.35;
const LOW_CONFIDENCE = 0.15;
const AMBIGUITY_DIFF = 0.05; // If top 2 scores are within this range, it's ambiguous

class ChatbotEngine {
  constructor() {
    this.tfidf = new TfIdf();
    this.initialize();
  }

  initialize() {
    // Preprocess all FAQ questions and add to TF-IDF model
    faqs.forEach(faq => {
      const tokens = preprocess(faq.question);
      this.tfidf.addDocument(tokens);
    });

    this.tfidf.buildVocabulary();
    this.faqVectors = this.tfidf.getVectors();
  }

  query(userText, topicFilter = 'All') {
    const userTokens = preprocess(userText);

    // If the query is completely empty after preprocessing (e.g. only stop words)
    if (userTokens.length === 0) {
      return {
        type: 'clarification',
        message: "❓ I couldn't understand that. Could you please rephrase your question?",
        suggestions: this._getTopicSuggestions(topicFilter)
      };
    }

    const userVector = this.tfidf.calculateTfIdf(userTokens);

    const results = faqs.map((faq, index) => {
      const similarity = cosineSimilarity(userVector, this.faqVectors[index]);
      return {
        ...faq,
        score: similarity
      };
    });

    // Filter by topic if specified
    let filteredResults = results;
    if (topicFilter !== 'All') {
      filteredResults = results.filter(r => r.intent === topicFilter);
      // If filtering results in nothing, fall back to all
      if (filteredResults.length === 0) {
        filteredResults = results;
      }
    }

    filteredResults.sort((a, b) => b.score - a.score);

    // Get top matches with score > 0
    const topMatches = filteredResults.filter(r => r.score > 0).slice(0, 3);

    // === NO MATCHES ===
    if (topMatches.length === 0) {
      return {
        type: 'no_match',
        message: "I don't have an exact answer for that.",
        suggestions: this._getDidYouMean(filteredResults),
        clarification: "❓ Could you try rephrasing your question, or pick one of the suggested topics?"
      };
    }

    const bestMatch = topMatches[0];

    // === LOW CONFIDENCE → "Did you mean…?" ===
    if (bestMatch.score < LOW_CONFIDENCE) {
      return {
        type: 'did_you_mean',
        message: "💡 I'm not fully sure what you're looking for. Did you mean one of these?",
        suggestions: topMatches.map(m => ({
          question: m.question,
          intent: m.intent,
          score: m.score,
          answer: m.answer,
          followUps: m.followUps || []
        })),
        clarification: "❓ Try being more specific or select a topic from the dropdown."
      };
    }

    // === AMBIGUOUS → "I found N possible answers" ===
    const closeMatches = topMatches.filter(m =>
      Math.abs(m.score - bestMatch.score) <= AMBIGUITY_DIFF && m.score >= LOW_CONFIDENCE
    );

    if (closeMatches.length >= 2) {
      return {
        type: 'multiple_answers',
        message: `🧠 I found ${closeMatches.length} possible answers:`,
        multipleMatches: closeMatches.map(m => ({
          question: m.question,
          answer: m.answer,
          intent: m.intent,
          score: m.score,
          followUps: m.followUps || []
        })),
        clarification: "❓ Which of these best matches what you were asking?"
      };
    }

    // === HIGH CONFIDENCE → Direct answer ===
    const alternativeMatches = topMatches.slice(1).map(m => ({
      question: m.question,
      intent: m.intent,
      score: m.score,
      answer: m.answer
    }));

    return {
      type: 'direct_answer',
      success: true,
      bestMatch: {
        answer: bestMatch.answer,
        intent: bestMatch.intent,
        score: bestMatch.score,
        question: bestMatch.question,
        followUps: bestMatch.followUps || []
      },
      alternatives: alternativeMatches
    };
  }

  // Generate "Did you mean" suggestions from the top FAQs in the topic
  _getDidYouMean(results) {
    return results
      .slice(0, 3)
      .map(r => ({ question: r.question, intent: r.intent }));
  }

  // Get popular questions for a topic to suggest
  _getTopicSuggestions(topicFilter) {
    let pool = faqs;
    if (topicFilter !== 'All') {
      pool = faqs.filter(f => f.intent === topicFilter);
    }
    return pool.slice(0, 3).map(f => ({ question: f.question, intent: f.intent }));
  }
}

export const chatbot = new ChatbotEngine();
