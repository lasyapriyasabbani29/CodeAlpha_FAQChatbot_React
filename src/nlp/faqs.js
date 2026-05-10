export const faqs = [
  {
    id: 1,
    question: "What is your return policy?",
    answer: "You can return items within 30 days of receipt for a full refund.",
    intent: "Returns",
    followUps: ["Do I have to pay for return shipping?", "When will I receive my refund?"]
  },
  {
    id: 2,
    question: "How do I track my order?",
    answer: "Once your order ships, you will receive an email with a tracking link.",
    intent: "Shipping",
    followUps: ["How long does shipping take?", "Where is my order confirmation email?"]
  },
  {
    id: 3,
    question: "How long does shipping take?",
    answer: "Standard shipping takes 3-5 business days. Expedited shipping takes 1-2 business days.",
    intent: "Shipping",
    followUps: ["Do you offer international shipping?", "How do I track my order?"]
  },
  {
    id: 4,
    question: "Do you offer international shipping?",
    answer: "Yes, we ship to most countries worldwide. International shipping rates apply.",
    intent: "Shipping",
    followUps: ["How long does shipping take?", "Can I change my shipping address?"]
  },
  {
    id: 5,
    question: "Can I change my shipping address?",
    answer: "You can update your shipping address within 1 hour of placing the order from your account settings.",
    intent: "Account",
    followUps: ["How do I cancel my order?", "How do I track my order?"]
  },
  {
    id: 6,
    question: "How do I reset my password?",
    answer: "Click 'Forgot Password' on the login page to receive a password reset email.",
    intent: "Account",
    followUps: ["How do I create an account?", "How can I contact customer support?"]
  },
  {
    id: 7,
    question: "What payment methods do you accept?",
    answer: "We accept Visa, MasterCard, American Express, PayPal, and Apple Pay.",
    intent: "Payments",
    followUps: ["Are my payment details secure?", "How do I cancel my order?"]
  },
  {
    id: 8,
    question: "How do I cancel my order?",
    answer: "Orders can be cancelled within 1 hour of placement through your order history.",
    intent: "Orders",
    followUps: ["When will I receive my refund?", "What is your return policy?"]
  },
  {
    id: 9,
    question: "Are my payment details secure?",
    answer: "Yes, all transactions are encrypted using SSL technology and comply with PCI standards.",
    intent: "Payments",
    followUps: ["What payment methods do you accept?", "How can I contact customer support?"]
  },
  {
    id: 10,
    question: "How do I create an account?",
    answer: "Click the 'Sign Up' button at the top right of the page and enter your details.",
    intent: "Account",
    followUps: ["How do I reset my password?", "Are my payment details secure?"]
  },
  {
    id: 11,
    question: "Do I have to pay for return shipping?",
    answer: "We provide free return shipping for defective items. For other returns, a small fee is deducted from the refund.",
    intent: "Returns",
    followUps: ["When will I receive my refund?", "Can I exchange an item for a different size?"]
  },
  {
    id: 12,
    question: "When will I receive my refund?",
    answer: "Refunds are processed within 5-7 business days after we receive your returned item.",
    intent: "Returns",
    followUps: ["What is your return policy?", "How can I contact customer support?"]
  },
  {
    id: 13,
    question: "Can I exchange an item for a different size?",
    answer: "Yes, you can initiate an exchange from the returns portal on our website.",
    intent: "Returns",
    followUps: ["What is your return policy?", "Do I have to pay for return shipping?"]
  },
  {
    id: 14,
    question: "Where is my order confirmation email?",
    answer: "Confirmation emails are sent immediately. Please check your spam folder if you haven't received it.",
    intent: "Orders",
    followUps: ["How do I track my order?", "How can I contact customer support?"]
  },
  {
    id: 15,
    question: "How can I contact customer support?",
    answer: "You can reach us via the live chat or email us at support@ecommerce.com.",
    intent: "Support",
    followUps: ["What is your return policy?", "How do I track my order?"]
  }
];
