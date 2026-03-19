import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  InteractiveChapter,
  useChapterResponses,
  TextPrompt,
  TakeawayCard,
  isTextPromptValid,
} from "../components/interactive";
import type { ChapterStep } from "../components/interactive";
import "./Chapter1ThoughtReframe.css";

const CHAPTER_ID = "chapter-1-thought-reframe";

export function Chapter1ThoughtReframe() {
  const navigate = useNavigate();
  const { getResponse, setResponse } = useChapterResponses(CHAPTER_ID);

  const handleComplete = () => {
    // Navigate to next chapter or home
    navigate("/");
  };

  const steps: ChapterStep[] = useMemo(
    () => [
      // Step 1: Introduction
      {
        id: "intro",
        type: "read",
        content: (
          <div className="step-content">
            <h2>Your thoughts aren't facts</h2>
            <p>
              The voice in your head—the one that says you're not good enough,
              that you'll fail, that everyone is judging you—isn't telling you
              the truth. It's telling you an <strong>interpretation</strong>.
            </p>
            <p>
              Thoughts feel like facts because they happen automatically. But
              they're not. They can be observed, questioned, and changed.
            </p>
            <p>
              In this chapter, you'll learn to catch a negative thought and
              transform it into something more realistic and helpful.
            </p>
          </div>
        ),
      },

      // Step 2: Capture a thought
      {
        id: "capture",
        type: "exercise",
        content: (
          <div className="step-content">
            <h2>Capture a negative thought</h2>
            <p>
              Think of something negative you've said to yourself this week.
              Maybe it was about your abilities, your worth, or how others see
              you.
            </p>
            <p>Write it exactly as it sounds in your head:</p>
            <TextPrompt
              label="My negative thought"
              placeholder="I'm not good enough to..."
              minLength={10}
              value={getResponse("negative_thought")}
              onChange={(val) => setResponse("negative_thought", val)}
              helperText="Be honest. This is just for you."
            />
          </div>
        ),
        isComplete: () => isTextPromptValid(getResponse("negative_thought")),
      },

      // Step 3: Learn the framework
      {
        id: "learn",
        type: "read",
        content: (
          <div className="step-content">
            <h2>The 4-Step Reframe</h2>
            <p>
              Cognitive Behavioral Therapy (CBT) teaches us that we can change
              how we feel by changing how we think. Here's the process:
            </p>
            <div className="framework-steps">
              <div className="framework-step">
                <span className="framework-step-number">1</span>
                <span className="framework-step-title">Catch</span>
                <span className="framework-step-desc">Notice it</span>
              </div>
              <div className="framework-step">
                <span className="framework-step-number">2</span>
                <span className="framework-step-title">Challenge</span>
                <span className="framework-step-desc">Question it</span>
              </div>
              <div className="framework-step">
                <span className="framework-step-number">3</span>
                <span className="framework-step-title">Change</span>
                <span className="framework-step-desc">Reframe it</span>
              </div>
              <div className="framework-step">
                <span className="framework-step-number">4</span>
                <span className="framework-step-title">Commit</span>
                <span className="framework-step-desc">Practice it</span>
              </div>
            </div>
            <p>
              You already did Step 1—you caught a thought. Now let's challenge
              and change it.
            </p>
          </div>
        ),
      },

      // Step 4: Apply the framework
      {
        id: "apply",
        type: "exercise",
        content: (
          <div className="step-content">
            <h2>Challenge and change your thought</h2>

            <div className="user-thought-display">
              <span className="user-thought-label">Your thought</span>
              <p className="user-thought-text">
                "{getResponse("negative_thought") || "..."}"
              </p>
            </div>

            <TextPrompt
              label="Challenge: Is this really true?"
              placeholder="What evidence contradicts this thought? Would I say this to a friend?"
              minLength={15}
              value={getResponse("challenge")}
              onChange={(val) => setResponse("challenge", val)}
              helperText="Look for evidence that this thought isn't 100% true."
            />

            <TextPrompt
              label="Change: What's a more balanced view?"
              placeholder="A more realistic way to see this is..."
              minLength={15}
              value={getResponse("reframe")}
              onChange={(val) => setResponse("reframe", val)}
              helperText="Not toxic positivity—just more realistic and kind."
            />
          </div>
        ),
        isComplete: () =>
          isTextPromptValid(getResponse("challenge"), 15) &&
          isTextPromptValid(getResponse("reframe"), 15),
      },

      // Step 5: Takeaway
      {
        id: "takeaway",
        type: "takeaway",
        content: (
          <div className="step-content">
            <TakeawayCard
              reframedThought={getResponse("reframe") || "Your reframed thought"}
              lessonSummary="Thoughts are interpretations, not facts. You can observe and change them."
              skillPracticed="The 4-step reframing process: Catch, Challenge, Change, Commit"
            />
            <p>
              <strong>Step 4: Commit</strong> — Practice noticing this thought
              pattern over the next few days. Each time you catch it, remind
              yourself of your reframe.
            </p>
          </div>
        ),
      },
    ],
    [getResponse, setResponse]
  );

  return (
    <InteractiveChapter
      chapterId={CHAPTER_ID}
      title="Your First Insight"
      steps={steps}
      onComplete={handleComplete}
    />
  );
}
