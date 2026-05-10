export class TfIdf {
  constructor() {
    this.documents = [];
    this.vocabulary = new Set();
    this.docCount = 0;
    this.idfCache = {};
    this.tfIdfVectors = [];
  }

  addDocument(tokens) {
    this.documents.push(tokens);
    tokens.forEach(token => this.vocabulary.add(token));
    this.docCount++;
  }

  buildVocabulary() {
    this.vocabulary = Array.from(this.vocabulary).sort();

    // Calculate IDF for each term in vocabulary
    this.vocabulary.forEach(term => {
      let docsWithTerm = 0;
      this.documents.forEach(doc => {
        if (doc.includes(term)) docsWithTerm++;
      });
      // Add 1 to avoid division by zero
      this.idfCache[term] = Math.log(this.docCount / (1 + docsWithTerm));
    });

    // Calculate TF-IDF vectors for all documents
    this.tfIdfVectors = this.documents.map(doc => this.calculateTfIdf(doc));
  }

  calculateTfIdf(tokens) {
    const termCounts = {};
    tokens.forEach(token => {
      termCounts[token] = (termCounts[token] || 0) + 1;
    });

    const vector = new Array(this.vocabulary.length).fill(0);

    this.vocabulary.forEach((term, index) => {
      const tf = termCounts[term] ? termCounts[term] / tokens.length : 0;
      const idf = this.idfCache[term] || 0;
      vector[index] = tf * idf;
    });

    return vector;
  }

  getVectors() {
    return this.tfIdfVectors;
  }
}
