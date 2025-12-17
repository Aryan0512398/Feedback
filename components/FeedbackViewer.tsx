import { Feedback } from "@/lib/types";

import CleanTextSection from "./CleanTextSection";
import ReasonsAccordion from "./ReasonsAccordion";
import ReasonHeatmap from "./ReasonHeatmap";
import ProvenanceSection from "./ProvenanceSection";

export default function FeedbackViewer({
  data,
}: {
  data: Feedback;
}) {
  return (
    <div className="space-y-8">
      {/* Clean text + summary */}
      <CleanTextSection data={data} />

      {/* Reasons accordion */}
      <ReasonsAccordion reasons={data.reasons} />

      {/* Reason heatmap */}
      <ReasonHeatmap reasons={data.reasons} />

      {/* Provenance */}
      <ProvenanceSection provenance={data.provenance} />
    </div>
  );
}
