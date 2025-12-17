import { Reason } from "@/lib/types";
import EntitiesTable from "./EntitiesTable";

export default function ReasonsAccordion({
  reasons,
}: {
  reasons: Reason[];
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">
        Reasons
      </h2>

      {reasons.map((reason, index) => {
        const sentiment = reason.reason_sentiment_score ?? 0;

        const sentimentColor =
          sentiment > 0
            ? "bg-green-100 text-green-800"
            : sentiment < 0
            ? "bg-red-100 text-red-800"
            : "bg-gray-200 text-gray-800";

        return (
          <details
            key={index}
            className="border rounded-lg p-4 bg-white shadow-sm"
          >
            <summary className="cursor-pointer flex justify-between items-center font-medium text-gray-900">
              <span>
                {reason.reason_label ?? "Unknown Reason"}
              </span>

              <span
                className={`text-xs px-2 py-1 rounded ${sentimentColor}`}
              >
                Sentiment:{" "}
                {reason.reason_sentiment_score ?? "N/A"}
              </span>
            </summary>

            <div className="mt-4 space-y-2 text-sm text-gray-800">
              <p>
                <b>Extracted Text:</b>{" "}
                {reason.extracted_reason_text}
              </p>

              <p>
                <b>Intent:</b> {reason.reason_intent}
              </p>

              <p>
                <b>Theme:</b> {reason.theme_label}
              </p>

              {reason.reason_evidence_snippets && (
                <div>
                  <b>Evidence:</b>
                  <ul className="list-disc ml-5">
                    {reason.reason_evidence_snippets.map(
                      (e, i) => (
                        <li key={i}>{e}</li>
                      )
                    )}
                  </ul>
                </div>
              )}

              {reason.reason_suggested_action && (
                <p>
                  <b>Suggested Action:</b>{" "}
                  {reason.reason_suggested_action}
                </p>
              )}

              <EntitiesTable
                entities={reason.entities}
              />
            </div>
          </details>
        );
      })}
    </div>
  );
}
