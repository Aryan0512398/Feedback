import { Reason } from "@/lib/types";

const intentBadgeMap: Record<string, string> = {
  Complaints: "⚠️",
  Suggestions: "💡",
  Appreciation: "⭐",
  "Market Intelligence": "📊",
  "Competitor Pull (Switching Intent)": "🔁",
};

export default function ReasonHeatmap({
  reasons,
}: {
  reasons: Reason[];
}) {
  const grouped = reasons.reduce<Record<string, Reason[]>>(
    (acc, reason) => {
      const theme = reason.theme_label ?? "Unknown Theme";
      if (!acc[theme]) acc[theme] = [];
      acc[theme].push(reason);
      return acc;
    },
    {}
  );

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">
        Reason Heatmap
      </h2>

      {Object.entries(grouped).map(
        ([theme, themeReasons]) => (
          <div key={theme} className="space-y-3">
            <p className="font-medium text-gray-800">
              {theme}
            </p>

            <div className="flex flex-col gap-2">
              {themeReasons.map((reason, index) => {
                const sentiment =
                  reason.reason_sentiment_score ?? 0;

                const color =
                  sentiment > 0
                    ? "bg-green-100 border-green-400"
                    : sentiment < 0
                    ? "bg-red-100 border-red-400"
                    : "bg-gray-200 border-gray-400";

                const evidenceCount =
                  reason.reason_evidence_snippets
                    ?.length ?? 1;

                // evidence → vertical weight (safe visual encoding)
                const densityClass =
                  evidenceCount >= 3
                    ? "py-4"
                    : evidenceCount === 2
                    ? "py-3"
                    : "py-2";

                const intentIcon =
                  intentBadgeMap[
                    reason.reason_intent
                  ] ?? "❓";

                return (
                  <div
                    key={index}
                    className={`inline-flex items-center justify-between gap-4 border rounded-md px-4 ${densityClass} ${color}`}
                  >
                    {/* Left text */}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {reason.reason_label ??
                          "Unknown Reason"}
                      </p>
                      <p className="text-xs text-gray-700">
                        Sentiment:{" "}
                        {sentiment.toFixed(2)}
                      </p>
                    </div>

                    {/* Icon (always inside) */}
                    <div className="text-lg shrink-0">
                      {intentIcon}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )
      )}
    </div>
  );
}
