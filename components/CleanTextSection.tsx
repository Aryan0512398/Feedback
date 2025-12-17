import { Feedback } from "@/lib/types";

export default function CleanTextSection({
  data,
}: {
  data: Feedback;
}) {
  return (
    <div className="border rounded-lg p-5 bg-white text-gray-900 space-y-3 shadow-sm">
      <p className="text-lg font-semibold text-gray-900">
        {data.clean_text}
      </p>

      {data.one_liner_summary && (
        <p className="text-sm text-gray-600">
          {data.one_liner_summary}
        </p>
      )}

      <div className="flex gap-3 text-xs">
        <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded">
          Language: {data.feedback_language}
        </span>

        <span className="px-2 py-1 bg-green-100 text-green-800 rounded">
          Clean Text Confidence:{" "}
          {data.clean_text_confidence ?? "N/A"}
        </span>
      </div>
    </div>
  );
}
