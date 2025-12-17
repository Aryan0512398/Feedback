import { NextResponse } from "next/server";
import { feedbackSamples } from "@/lib/mock/feedbackSamples";
import { Feedback } from "@/lib/types";

export async function GET() {
  try {
    // pick random feedback
    const randomIndex = Math.floor(
      Math.random() * feedbackSamples.length
    );

    const randomFeedback: Feedback =
      feedbackSamples[randomIndex];

    // simulate network delay (optional but realistic)
    await new Promise((res) => setTimeout(res, 400));

    return NextResponse.json(randomFeedback);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch feedback" },
      { status: 500 }
    );
  }
}
