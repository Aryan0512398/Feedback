import { Feedback } from "../types";

export const feedbackSamples: Feedback[] = [
  // ===================== fb_001 =====================
  {
    feedback_id: "fb_001",
    clean_text:
      "The delivery was late and the app crashed while tracking my order.",
    clean_text_confidence: 0.98,

    one_liner_summary:
      "Customer unhappy due to late delivery and app crash.",
    one_liner_summary_confidence: 0.92,

    feedback_language: "en",
    feedback_language_confidence: 1.0,

    reasons: [
      {
        extracted_reason_text: "delivery was late",

        reason_label: "delayed_delivery",
        reason_label_confidence: 0.9,
        extraction_method: "model",

        theme_label: "Delivery Experience",
        theme_confidence: 0.94,

        reason_sentiment_score: -0.7,
        reason_sentiment_score_confidence: 0.85,

        reason_emotion_scores: {
          anger: 0.4,
          frustration: 0.3,
          sadness: 0.2,
          joy: 0.0,
          sarcasm: 0.0,
          emotion_confidence: 0.88,
        },

        reason_intent: "Complaints",
        reason_intent_confidence: 0.92,

        reason_evidence_snippets: ["delivery was late"],
        reason_evidence_snippets_confidence: 0.95,

        reason_suggested_action:
          "Improve delivery partner allocation",

        entities: [
          {
            extracted_entity_text: "delivery",
            canonical_entity_label: "delivery_partner",
            entity_label_confidence: 0.86,

            entity_category: "operations",
            entity_category_confidence: 0.92,

            extraction_method: "ner",
          },
        ],
      },
    ],

    provenance: {
      human_review_needed: false,
      trigger_reasons: [],
    },
  },

  // ===================== fb_002 =====================
  {
    feedback_id: "fb_002",
    clean_text:
      "Payment failed twice and your app is much slower than 1MG. I think I will order from them next time.",
    clean_text_confidence: 0.94,

    one_liner_summary:
      "Payment failure and competitor pull towards 1MG.",
    one_liner_summary_confidence: 0.87,

    feedback_language: "en",
    feedback_language_confidence: 1.0,

    reasons: [
      {
        extracted_reason_text: "Payment failed twice",

        reason_label: "payment_failed",
        reason_label_confidence: 0.89,

        theme_label: "Payments, Refunds & Billing",
        theme_confidence: 0.92,

        reason_sentiment_score: -0.8,
        reason_sentiment_score_confidence: 0.9,

        reason_emotion_scores: {
          anger: 0.5,
          frustration: 0.4,
          sadness: 0.1,
          joy: 0.0,
          sarcasm: 0.0,
          emotion_confidence: 0.86,
        },

        reason_intent: "Complaints",
        reason_intent_confidence: 0.94,

        reason_evidence_snippets: ["Payment failed twice"],
        reason_evidence_snippets_confidence: 0.95,

        reason_suggested_action:
          "Stabilize payment gateway APIs",

        entities: [
          {
            extracted_entity_text: "Payment",
            canonical_entity_label: "payment_gateway",
            entity_label_confidence: 0.88,

            entity_category: "feature",
            entity_category_confidence: 0.86,

            extraction_method: "model",
          },
        ],
      },
      {
        extracted_reason_text: "app is much slower than 1MG",

        reason_label: "app_performance",
        reason_label_confidence: 0.86,

        theme_label: "App Usability & Performance",
        theme_confidence: 0.9,

        reason_sentiment_score: -0.6,
        reason_sentiment_score_confidence: 0.82,

        reason_emotion_scores: {
          anger: 0.3,
          frustration: 0.2,
          sadness: 0.1,
          joy: 0.0,
          sarcasm: 0.0,
          emotion_confidence: 0.81,
        },

        reason_intent: "Competitor Pull (Switching Intent)",
        reason_intent_confidence: 0.93,

        reason_evidence_snippets: [
          "slower than 1MG",
          "order from them next time",
        ],
        reason_evidence_snippets_confidence: 0.9,

        reason_suggested_action:
          "Improve app performance metrics",

        entities: [
          {
            extracted_entity_text: "1MG",
            canonical_entity_label: "competitor_brand",
            entity_label_confidence: 0.9,

            entity_category: "competition",
            entity_category_confidence: 0.95,

            extraction_method: "regex",
          },
        ],
      },
    ],

    provenance: {
      human_review_needed: false,
      trigger_reasons: [],
    },
  },

  // ===================== fb_003 =====================
  {
    feedback_id: "fb_003",
    clean_text:
      "I couldn’t login and the OTP never came. Also packaging was so poor it was leaking.",
    clean_text_confidence: 0.9,

    one_liner_summary: null,
    one_liner_summary_confidence: 0.0,

    feedback_language: "en",
    feedback_language_confidence: 1.0,

    reasons: [
      {
        extracted_reason_text: "couldn’t login",

        reason_label: "login_failed",
        reason_label_confidence: 0.83,

        theme_label: "Account Access, Login & Onboarding",
        theme_confidence: 0.9,

        reason_sentiment_score: -0.7,
        reason_sentiment_score_confidence: 0.8,

        reason_emotion_scores: {
          anger: 0.4,
          frustration: 0.5,
          sadness: 0.2,
          joy: 0.0,
          sarcasm: 0.0,
          emotion_confidence: 0.8,
        },

        reason_intent: "Complaints",
        reason_intent_confidence: 0.9,

        reason_evidence_snippets: ["couldn’t login"],
        reason_evidence_snippets_confidence: 0.9,

        reason_suggested_action: null,

        entities: [
          {
            extracted_entity_text: "login",
            canonical_entity_label: "login",
            entity_label_confidence: 0.8,

            entity_category: "feature",
            entity_category_confidence: 0.85,

            extraction_method: "model",
          },
        ],
      },
      {
        extracted_reason_text:
          "packaging was so poor it was leaking",

        reason_label: "poor_packaging_quality",
        reason_label_confidence: 0.87,
        extraction_method: "ner",

        theme_label: "Packaging & Product Handling",
        theme_confidence: 0.91,

        reason_sentiment_score: -0.8,
        reason_sentiment_score_confidence: 0.86,

        reason_emotion_scores: {
          anger: 0.4,
          frustration: 0.4,
          sadness: 0.1,
          joy: 0.0,
          sarcasm: 0.0,
          emotion_confidence: 0.85,
        },

        reason_intent: "Complaints",
        reason_intent_confidence: 0.9,

        reason_evidence_snippets: ["poor it was leaking"],
        reason_evidence_snippets_confidence: 0.85,

        reason_suggested_action:
          "Improve packaging standards",

        entities: [],
      },
    ],

    provenance: {
      human_review_needed: false,
      trigger_reasons: [],
    },
  },

  // ===================== fb_004 =====================
  {
    feedback_id: "fb_004",
    clean_text:
      "People are switching to at-home lab tests these days. Also please add dark mode.",
    clean_text_confidence: 0.91,

    one_liner_summary:
      "Market trend on lab tests + feature suggestion.",
    one_liner_summary_confidence: 0.8,

    feedback_language: "en",
    feedback_language_confidence: 1.0,

    reasons: [
      {
        extracted_reason_text:
          "People are switching to at-home lab tests",

        reason_label: null,
        reason_label_confidence: 0.0,
        extraction_method: "model",

        theme_label: "Market Intelligence",
        theme_confidence: 0.8,

        reason_sentiment_score: 0.0,
        reason_sentiment_score_confidence: 0.0,

        reason_emotion_scores: {
          anger: 0.0,
          frustration: 0.0,
          sadness: 0.0,
          joy: 0.0,
          sarcasm: 0.0,
          emotion_confidence: 0.0,
        },

        reason_intent: "Market Intelligence",
        reason_intent_confidence: 0.9,

        reason_evidence_snippets: [
          "switching to at-home lab tests",
        ],
        reason_evidence_snippets_confidence: 0.9,

        reason_suggested_action: null,

        entities: [],
      },
      {
        extracted_reason_text: "please add dark mode",

        reason_label: "feature_request",
        reason_label_confidence: 0.7,
        extraction_method: "model",

        theme_label: "App Usability & Performance",
        theme_confidence: 0.8,

        reason_sentiment_score: 0.2,
        reason_sentiment_score_confidence: 0.6,

        reason_emotion_scores: {
          anger: 0.0,
          frustration: 0.0,
          sadness: 0.0,
          joy: 0.1,
          sarcasm: 0.0,
          emotion_confidence: 0.5,
        },

        reason_intent: "Suggestions",
        reason_intent_confidence: 0.9,

        reason_evidence_snippets: ["add dark mode"],
        reason_evidence_snippets_confidence: 0.85,

        reason_suggested_action:
          "Add dark mode toggle in settings",

        entities: [],
      },
    ],

    provenance: {
      human_review_needed: true,
      trigger_reasons: [
        "reason_label_missing",
        "sentiment_missing",
      ],
    },
  },

  // ===================== fb_005 =====================
  {
    feedback_id: "fb_005",
    clean_text: "Wow amazing service! Love the speed.",
    clean_text_confidence: 0.95,

    one_liner_summary:
      "Customer praises speed and service.",
    one_liner_summary_confidence: 0.85,

    feedback_language: "en",
    feedback_language_confidence: 1.0,

    reasons: [
      {
        extracted_reason_text: "amazing service",

        reason_label: "service_quality_positive",
        reason_label_confidence: 0.8,
        extraction_method: "model",

        theme_label:
          "Service Quality (Consultations, Labs, Pharmacy)",
        theme_confidence: 0.85,

        reason_sentiment_score: 0.7,
        reason_sentiment_score_confidence: 0.8,

        reason_emotion_scores: {
          anger: 0.0,
          frustration: 0.0,
          sadness: 0.0,
          joy: 0.4,
          sarcasm: 0.0,
          emotion_confidence: 0.7,
        },

        reason_intent: "Appreciation",
        reason_intent_confidence: 0.9,

        reason_evidence_snippets: ["amazing service"],
        reason_evidence_snippets_confidence: 0.9,

        reason_suggested_action: null,

        entities: [],
      },
    ],

    provenance: {
      human_review_needed: false,
      trigger_reasons: [],
    },
  },
];
