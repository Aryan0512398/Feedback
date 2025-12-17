import { Provenance } from "@/lib/types";

export default function ProvenanceSection({
  provenance,
}: {
  provenance: Provenance;
}) {
  return (
    <div className="border rounded-lg p-4 bg-yellow-50 text-gray-900 shadow-sm">
      <p className="font-semibold text-gray-900">
        Provenance
      </p>

      <p className="text-sm">
        Human Review Needed:{" "}
        <b>
          {provenance.human_review_needed
            ? "Yes"
            : "No"}
        </b>
      </p>

      {provenance.trigger_reasons.length >
        0 && (
        <ul className="list-disc ml-5 text-sm mt-1">
          {provenance.trigger_reasons.map(
            (r, i) => (
              <li key={i}>{r}</li>
            )
          )}
        </ul>
      )}
    </div>
  );
}
