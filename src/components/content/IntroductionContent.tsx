import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import { TopicCard } from '../TopicCard';

interface IntroductionContentProps {
  sectionId: string;
}

export function IntroductionContent({ sectionId }: IntroductionContentProps) {
  if (sectionId === 'understanding') {
    return (
      <div>
        <Section title="Welcome to Your Mental Wellness Journey">
          <p>
            Congratulations on taking the first step toward improving your mental wellness
            and productivity. This isn&apos;t just another self-help program—it&apos;s a
            comprehensive, evidence-based journey designed to help you build a healthier
            relationship with yourself, develop genuine resilience, and create lasting
            positive change.
          </p>
          <p>
            Over the next chapters, you&apos;ll learn practical tools grounded in cognitive
            behavioral therapy, mindfulness, and productivity science. But more importantly,
            you&apos;ll gain the self-awareness to understand why certain patterns hold you
            back—and how to break free from them.
          </p>
        </Section>

        <HighlightBox title="🌟 Key Insight">
          Change doesn&apos;t happen overnight. This journey is about progress, not
          perfection. Every small step forward compounds into significant transformation
          over time.
        </HighlightBox>

        <Section title="What Makes This Different?">
          <p>
            Unlike generic productivity advice, this program addresses the mental and
            emotional barriers that actually prevent you from reaching your potential:
          </p>
          <ul>
            <li>
              <strong>🧠 Addresses root causes</strong> rather than just
              surface-level symptoms
            </li>
            <li>
              <strong>💡 Science-backed techniques</strong> from CBT,
              schema therapy, and positive psychology
            </li>
            <li>
              <strong>✨ Interactive exercises</strong> that make concepts
              actionable in your daily life
            </li>
            <li>
              <strong>📊 Self-paced learning</strong> that respects your
              unique timeline and circumstances
            </li>
          </ul>
        </Section>

        <Section title="What You&apos;ll Learn">
          <p>This program is organized into 8 comprehensive chapters:</p>
          
          <TopicCard
            emoji="💭"
            title="Building a Productive Mindset"
            description="Transform negative self-talk into empowering beliefs through positive affirmations and gratitude practices"
          />
          
          <TopicCard
            emoji="🔍"
            title="Understanding Maladaptive Schemas"
            description="Identify and challenge deep-rooted patterns that sabotage your success and happiness"
          />
          
          <TopicCard
            emoji="💪"
            title="Building Resilience"
            description="Set healthy boundaries, overcome self-sabotage, and practice self-forgiveness"
          />
          
          <TopicCard
            emoji="🌊"
            title="Grounding Techniques"
            description="Master practical tools for managing stress, anxiety, and emotional overwhelm"
          />
          
          <TopicCard
            emoji="🧘"
            title="Habit Formation & Mindfulness"
            description="Build sustainable habits through meditation, breathwork, and intentional rituals"
          />
          
          <TopicCard
            emoji="🎯"
            title="Productivity & Focus"
            description="Enhance focus with minimalism, digital detox practices, and proven productivity strategies"
          />
          
          <TopicCard
            emoji="📈"
            title="Goal Setting & Action Planning"
            description="Create meaningful goals and actionable plans that align with your values"
          />
        </Section>

        <HighlightBox title="💡 How to Get the Most from This Program">
          Complete the chapters in order for the best experience—each builds on previous
          concepts. Take notes, do the exercises, and give yourself time to practice new
          skills before moving on. This isn&apos;t a race.
        </HighlightBox>

        <Section title="Your Commitment to Yourself">
          <p>
            Before you begin, take a moment to set an intention. Why are you here? What do
            you hope to gain from this journey?
          </p>
          <p>
            Maybe you&apos;re struggling with negative self-talk that holds you back. Maybe
            you feel stuck in unproductive patterns. Maybe you just know there&apos;s a
            better version of yourself waiting to emerge.
          </p>
          <p>
            Whatever brought you here, know this: you&apos;re already taking action. And
            that&apos;s the hardest part. Every chapter you complete, every exercise you
            try, every insight you gain—it all counts. You&apos;re building something
            meaningful.
          </p>
        </Section>

        <HighlightBox title="✍️ Reflection Exercise" variant="success">
          <p>
            Take a moment to write in your notes: What would success look like for you at
            the end of this program? How would your daily life be different? What would you
            be doing that you&apos;re not doing now?
          </p>
          <p style={{ marginTop: '12px' }}>
            Keep this vision in mind as you progress through the chapters. It&apos;s your
            North Star.
          </p>
        </HighlightBox>
      </div>
    );
  }

  if (sectionId === 'how-it-works') {
    return (
      <div>
        <Section title="How This Program Works">
          <p>
            This program is designed to be self-paced and flexible. You can move through
            the material at your own speed, returning to sections as needed. Each chapter
            builds on the previous one, creating a comprehensive foundation for mental
            wellness and productivity.
          </p>
        </Section>

        <Section title="Program Structure">
          <p>
            The program consists of 8 core chapters, each focusing on a specific aspect
            of mental wellness and productivity:
          </p>
          
          <TopicCard
            emoji="💭"
            title="Building a Productive Mindset"
            description="Transform negative self-talk into empowering beliefs through positive affirmations and gratitude practices"
          />
          
          <TopicCard
            emoji="🔍"
            title="Understanding Maladaptive Schemas"
            description="Identify and challenge deep-rooted patterns that sabotage your success and happiness"
          />
          
          <TopicCard
            emoji="💪"
            title="Building Resilience"
            description="Set healthy boundaries, overcome self-sabotage, and practice self-forgiveness"
          />
          
          <TopicCard
            emoji="🌊"
            title="Grounding Techniques"
            description="Master practical tools for managing stress, anxiety, and emotional overwhelm"
          />
          
          <TopicCard
            emoji="🧘"
            title="Habit Formation & Mindfulness"
            description="Build sustainable habits through meditation, breathwork, and intentional rituals"
          />
          
          <TopicCard
            emoji="🎯"
            title="Productivity & Focus"
            description="Enhance focus with minimalism, digital detox practices, and proven productivity strategies"
          />
          
          <TopicCard
            emoji="📈"
            title="Goal Setting & Action Planning"
            description="Create meaningful goals and actionable plans that align with your values"
          />
        </Section>

        <HighlightBox title="💡 How to Get the Most from This Program">
          Complete the chapters in order for the best experience—each builds on previous
          concepts. Take notes, do the exercises, and give yourself time to practice new
          skills before moving on. This isn&apos;t a race.
        </HighlightBox>

        <Section title="Interactive Features">
          <p>
            Throughout the program, you&apos;ll find several interactive elements designed
            to help you apply what you learn:
          </p>
          <ul>
            <li>
              <strong>📝 Personal Notes</strong> - Capture your thoughts
              and insights as you progress
            </li>
            <li>
              <strong>✍️ Interactive Exercises</strong> - Practice tools
              like thought reframing and affirmations
            </li>
            <li>
              <strong>📊 Progress Tracking</strong> - Monitor your journey
              through each chapter
            </li>
            <li>
              <strong>💬 Reflection Prompts</strong> - Deepen your
              understanding through guided questions
            </li>
          </ul>
        </Section>

        <Section title="Your Commitment to Yourself">
          <p>
            Before you begin, take a moment to set an intention. Why are you here? What do
            you hope to gain from this journey?
          </p>
          <p>
            Maybe you&apos;re struggling with negative self-talk that holds you back. Maybe
            you feel stuck in unproductive patterns. Maybe you just know there&apos;s a
            better version of yourself waiting to emerge.
          </p>
          <p>
            Whatever brought you here, know this: you&apos;re already taking action. And
            that&apos;s the hardest part. Every chapter you complete, every exercise you
            try, every insight you gain—it all counts. You&apos;re building something
            meaningful.
          </p>
        </Section>

        <HighlightBox title="✍️ Reflection Exercise" variant="success">
          <p>
            Take a moment to write in your notes: What would success look like for you at
            the end of this program? How would your daily life be different? What would you
            be doing that you&apos;re not doing now?
          </p>
          <p style={{ marginTop: '12px' }}>
            Keep this vision in mind as you progress through the chapters. It&apos;s your
            North Star.
          </p>
        </HighlightBox>

        <Section title="Ready to Begin?">
          <p>
            The journey of a thousand miles begins with a single step. You&apos;ve taken
            yours by being here. Now, let&apos;s continue forward together.
          </p>
          <p>
            When you&apos;re ready, move on to Chapter 2: Building a Productive Mindset.
            That&apos;s where the real transformation begins.
          </p>
        </Section>
      </div>
    );
  }

  return (
    <Section>
      <p>Content for this section is coming soon.</p>
    </Section>
  );
}

