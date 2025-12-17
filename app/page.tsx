"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Feedback } from "@/lib/types";
import FeedbackViewer from "@/components/FeedbackViewer";

export default function Home() {
  const [data, setData] = useState<Feedback | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  const fetchFeedback = async () => {
    try {
      setLoading(true);
      setError(false);

      const response = await axios.get<Feedback>(
        "/api/mock-feedback"
      );

      setData(response.data);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  // ---------- UI STATES ----------

  if (loading) {
    return (
      <main className="p-8">
        <h1 className="text-2xl font-semibold mb-4">
          Feedback Detail Viewer
        </h1>
        <p className="text-gray-500">Loading feedback…</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="p-8 space-y-4">
        <h1 className="text-2xl font-semibold">
          Feedback Detail Viewer
        </h1>

        <p className="text-red-600">
          Failed to load feedback
        </p>

        <button
          onClick={fetchFeedback}
          className="px-4 py-2 rounded bg-black text-white"
        >
          Retry
        </button>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="p-8">
        <h1 className="text-2xl font-semibold">
          Feedback Detail Viewer
        </h1>
        <p>No feedback available</p>
      </main>
    );
  }

  // ---------- MAIN VIEW ----------
  return (
    <main className="p-8 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">
          Feedback Detail Viewer
        </h1>

        <button
          onClick={fetchFeedback}
          className="px-4 py-2 rounded bg-blue-600 text-white"
        >
          Load Another Feedback
        </button>
      </div>

      <FeedbackViewer data={data} />
    </main>
  );
}
