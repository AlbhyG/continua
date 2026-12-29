import type { Metadata } from 'next'
import Link from 'next/link'
import ContactInquiry from '@/components/ContactInquiry'
import FirstChapterLink from '@/components/help/FirstChapterLink'
import { AXIS_INFO, AXIS_SUMMARY_YOU, type AxisScores } from '@/lib/quiz/scoring'
import OpenLinkedQuestion from '@/components/help/OpenLinkedQuestion'

export const metadata: Metadata = {
  title: 'Help',
  description: 'How to use Continua: taking the assessment, reading your results, comparing with someone, and How Others See You.',
}

const linkClass = 'font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4'

const SECTIONS = [
  ['getting-started', 'Getting started'],
  ['signing-in', 'Signing in'],
  ['taking-the-assessment', 'Taking the assessment'],
  ['understanding-your-results', 'Understanding your results'],
  ['sharing-a-result', 'Sharing a result'],
  ['comparing-with-someone-you-know', 'Comparing with someone you know'],
  ['how-others-see-you', 'How Others See You'],
  ['famous-figures-and-the-book', 'Famous figures and the book'],
  ['privacy-and-your-information', 'Privacy and your information'],
]

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className={linkClass}>{children}</Link>
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="mb-2 scroll-mt-28 text-2xl font-bold">{title}</h2>
      <div className="divide-y divide-black/10 border-y border-black/10">{children}</div>
    </section>
  )
}

function Question({ id, q, children }: { id: string; q: string; children: React.ReactNode }) {
  return (
    <details id={id} className="group scroll-mt-28">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-3 font-semibold focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
        <h3 className="font-sans text-[17px] font-semibold leading-snug">{q}</h3>
        <span aria-hidden="true" className="mt-0.5 shrink-0 text-xl leading-none text-foreground/50 transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="space-y-3 pb-5 text-base leading-relaxed text-foreground/85">{children}</div>
    </details>
  )
}

function AxisTable() {
  return (
    <ul className="space-y-3">
      {(Object.keys(AXIS_INFO) as (keyof AxisScores)[]).map((axis) => (
        <li key={axis}>
          <strong>{AXIS_INFO[axis].name}:</strong> {AXIS_SUMMARY_YOU[axis]}.
          <span className="mt-0.5 flex justify-between gap-4 text-sm text-foreground/65">
            <span>1 · {AXIS_INFO[axis].lowLabel}</span>
            <span className="text-right">{AXIS_INFO[axis].highLabel} · 10</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

export default function HelpPage() {
  return (
    <main className="mx-auto max-w-[720px] px-6 pb-12 pt-12">
      <h1 className="text-3xl font-bold leading-tight sm:text-4xl">Help</h1>
      <p className="mt-3 text-lg">Choose a question to see the answer.</p>
      <OpenLinkedQuestion />
      <nav aria-label="Help topics" className="mt-6 flex flex-wrap gap-2">
        {SECTIONS.map(([id, title]) => (
          <a key={id} href={`#${id}`} className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2">{title}</a>
        ))}
      </nav>

      <div className="mt-8 space-y-10 rounded-2xl bg-white/90 p-6 sm:p-8">
        <Section id="getting-started" title="Getting started">
          <Question id="what-is-continua" q="What is Continua?">
            <p>Continua is a way of looking at personality as six sliding scales instead of fixed types. The site goes with the book <em>Continua: How Opposites Align</em>. It lets you see where you fall, compare with people you know, and find out how others see you.</p>
          </Question>
          <Question id="does-it-cost-anything" q="Does it cost anything?">
            <p>No. The assessment, comparisons and first chapter are all free.</p>
          </Question>
          <Question id="where-should-i-begin" q="Where should I begin?">
            <p>Open the <strong>Assessment</strong> menu and choose <A href="/quiz">Take an Assessment</A>. Almost everything else on the site builds on your result.</p>
          </Question>
          <Question id="do-i-need-an-account" q="Do I need an account?">
            <p>Not to take the assessment, see your result or share it. You need one to keep results across devices, see how they change over time, compare with someone, or use <A href="/others">How Others See You</A>.</p>
          </Question>
          <Question id="can-i-use-it-on-my-phone" q="Can I use it on my phone?">
            <p>Yes. On a phone or tablet, tap the three-line button beside the logo to open the menu.</p>
          </Question>
          <Question id="is-there-an-age-limit" q="Is there an age limit?">
            <p>Yes. Continua is for adults 18 and older.</p>
          </Question>
        </Section>
        <Section id="signing-in" title="Signing in">
          <Question id="how-do-i-create-an-account" q="How do I create an account?">
            <ol className="list-decimal space-y-1 pl-6">
              <li>Choose <A href="/login?next=/help">Sign in</A> and enter your email address.</li>
              <li>Open the email we send you.</li>
              <li>Click the link, or type the 8-digit code into the sign-in page.</li>
            </ol>
            <p>Your first sign-in creates the account. There is no password to choose or remember.</p>
          </Question>
          <Question id="the-link-in-my-email-didnt-work-what-now" q="The link in my email didn’t work. What now?">
            <p>Use the 8-digit code from the same email. Some email programs open links before you do, which uses them up. Codes expire after an hour, and asking for a new email cancels the old code, so always use the newest one.</p>
          </Question>
          <Question id="the-email-never-arrived" q="The email never arrived.">
            <p>Wait a minute, then check your spam folder and the spelling of your address. If it still isn’t there, choose <strong>Send a new code</strong>.</p>
          </Question>
          <Question id="what-is-a-passkey-and-should-i-add-one" q="What is a passkey, and should I add one?">
            <p>A passkey lets you sign in with your face, fingerprint or screen lock instead of waiting for an email. It’s optional. You can add one when the site offers it, or later in <A href="/my-continua">My Continua → Settings</A>.</p>
          </Question>
          <Question id="why-doesnt-my-passkey-work-on-my-other-device" q="Why doesn’t my passkey work on my other device?">
            <p>Passkeys don’t always carry over between devices or browsers. Sign in there by email, then add a passkey for that device too.</p>
          </Question>
          <Question id="how-do-i-change-my-name-or-photo" q="How do I change my name or photo?">
            <p>Go to <A href="/my-continua">My Continua</A>, open <strong>Settings</strong> at the bottom, and make the change there. Your name is what other people see in comparisons, ratings and invitations. Only you see your photo.</p>
          </Question>
        </Section>
        <Section id="taking-the-assessment" title="Taking the assessment">
          <Question id="how-long-does-it-take" q="How long does it take?">
            <p>About five to seven minutes. There are 36 statements, and you choose how well each one describes you, from “Very much me” to “Not me at all.”</p>
          </Question>
          <Question id="how-should-i-answer" q="How should I answer?">
            <p>Answer as you actually are, not as you’d like to be. Think about how you have behaved over the last year or two. If you’re unsure, recall a few recent situations and what you really did.</p>
          </Question>
          <Question id="can-i-stop-and-finish-later" q="Can I stop and finish later?">
            <p>No. Unfinished answers aren’t saved, so set aside a few minutes to finish in one go.</p>
          </Question>
          <Question id="can-i-change-an-answer" q="Can I change an answer?">
            <p>Yes, any time before you choose <strong>Submit Answers</strong>. Afterward, you would need to take the assessment again.</p>
          </Question>
          <Question id="why-wont-it-let-me-submit" q="Why won’t it let me submit?">
            <p>All 36 statements need an answer. Scroll back up to look for one you missed.</p>
          </Question>
          <Question id="can-i-take-it-more-than-once" q="Can I take it more than once?">
            <p>Yes. Everyone starts with the same 36 statements, and a retake uses a second set. If you retake within 60 days, your result combines both assessments, which makes the scores steadier. After 60 days, a new assessment stands on its own, so real change shows. If you’re signed in, <A href="/my-continua">My Continua</A> shows each assessment’s own scores over time.</p>
          </Question>
          <Question id="i-took-it-before-signing-in-is-my-result-lost" q="I took it before signing in. Is my result lost?">
            <p>No. Sign in using the same browser on the same device, and your result is added to your account automatically.</p>
          </Question>
        </Section>
        <Section id="understanding-your-results" title="Understanding your results">
          <Question id="what-do-the-six-scores-mean" q="What do the six scores mean?">
            <p>Each score runs from 1 to 10 and shows where your answers fall between two ends.</p>
            <AxisTable />
          </Question>
          <Question id="is-a-high-score-better-than-a-low-one" q="Is a high score better than a low one?">
            <p>No, a score isn’t a grade. Leaning either way has its uses, and the far ends can carry real costs. What matters is knowing where you tend to be and whether it suits the situation.</p>
          </Question>
          <Question id="whats-the-difference-between-social-attunement-and-empathy" q="What’s the difference between Social Attunement and Empathy?">
            <p>Social Attunement is noticing what others feel. Empathy is caring about it. You can be high in one and low in the other.</p>
          </Question>
          <Question id="what-is-the-orb" q="What is the orb?">
            <p>It’s a picture of your six scores as one sphere of blended color. Each color stands for one end of an axis, and the more you lean that way, the more of it shows. To see how it works, open <A href="/famous-figures">Famous Archetypal Figures</A> and choose <strong>How an orb works</strong>.</p>
          </Question>
          <Question id="my-scores-changed-is-something-wrong" q="My scores changed. Is something wrong?">
            <p>No. Answers shift with mood, stress and circumstances, and a retake uses a different set of statements. That’s why a retake within 60 days is combined with the assessment before it. Look at the pattern over several assessments, not one number.</p>
          </Question>
          <Question id="is-this-a-psychological-test-or-a-diagnosis" q="Is this a psychological test or a diagnosis?">
            <p>No. It’s a tool for self-reflection and conversation. It has not been clinically validated and is no substitute for professional advice. Please don’t use it to make decisions about hiring, treatment or whether to stay in a relationship.</p>
          </Question>
          <Question id="where-do-i-find-my-earlier-results" q="Where do I find my earlier results?">
            <p>Sign in and open <A href="/my-continua">My Continua</A>. After two or more assessments, you’ll also see a chart of how each score has moved. Tap a point on it to see that day’s scores.</p>
          </Question>
        </Section>
        <Section id="sharing-a-result" title="Sharing a result">
          <Question id="how-do-i-show-someone-my-result" q="How do I show someone my result?">
            <p>Open the result and choose <strong>Share Result</strong>. The site copies a private link that you can paste into a text or email.</p>
          </Question>
          <Question id="who-can-see-it" q="Who can see it?">
            <p>Anyone who has the link, with no account needed. They see that one result, not your other results or your email address. The page doesn’t show your name.</p>
          </Question>
          <Question id="can-i-take-it-back" q="Can I take it back?">
            <p>Yes. Choose <strong>Stop sharing</strong> on the result, or on its card in <A href="/my-continua">My Continua</A>. Every link to that result stops working at once. It can’t undo a screenshot someone has already taken.</p>
          </Question>
          <Question id="whats-the-difference-between-sharing-and-comparing" q="What’s the difference between sharing and comparing?">
            <p>Sharing shows your result to someone else. Comparing shows both of you each other’s results, and only after you both agree.</p>
          </Question>
        </Section>
        <Section id="comparing-with-someone-you-know" title="Comparing with someone you know">
          <Question id="how-do-i-compare-with-my-partner-friend-or-colleague" q="How do I compare with my partner, friend or colleague?">
            <ol className="list-decimal space-y-1 pl-6">
              <li>Take the assessment and sign in.</li>
              <li>Open <A href="/compare/people">Assessment → Comparisons</A>.</li>
              <li>Enter their email address, add a note if you like, and choose <strong>Send invitation</strong>.</li>
            </ol>
            <p>They sign in, take the assessment if they haven’t already, and decide whether to accept. You each see the comparison once they do.</p>
          </Question>
          <Question id="will-they-see-my-scores-before-they-accept" q="Will they see my scores before they accept?">
            <p>No. Neither of you sees anything until they accept.</p>
          </Question>
          <Question id="i-was-invited-but-cant-find-the-invitation" q="I was invited but can’t find the invitation.">
            <p>Sign in with the exact email address the invitation was sent to, then open <A href="/compare/people">Comparisons</A>. If you use a different address, the invitation won’t appear.</p>
          </Question>
          <Question id="what-do-aligned-and-divergent-mean" q="What do “Aligned” and “Divergent” mean?">
            <p>Divergent means your scores on that axis are two or more points apart. Aligned means they’re closer than that. Neither one is good or bad.</p>
          </Question>
          <Question id="does-it-tell-us-whether-were-compatible" q="Does it tell us whether we’re compatible?">
            <p>No. It shows where you’re alike and where you differ. What you do with that is up to the two of you.</p>
          </Question>
          <Question id="what-happens-if-one-of-us-takes-the-assessment-again" q="What happens if one of us takes the assessment again?">
            <p>The comparison updates. It always uses each person’s most recent result, which combines their last two assessments if they were within 60 days of each other.</p>
          </Question>
          <Question id="how-do-i-end-a-comparison" q="How do I end a comparison?">
            <p>Choose <strong>End</strong> beside it on the <A href="/compare/people">Comparisons</A> page. It disappears for both of you right away.</p>
          </Question>
          <Question id="can-i-compare-three-or-more-people-i-know" q="Can I compare three or more people I know?">
            <p>Not yet. Comparisons are between two people, though you can have several going at once.</p>
          </Question>
          <Question id="is-there-a-limit-on-invitations" q="Is there a limit on invitations?">
            <p>You can send 10 a day. If someone doesn’t answer within 30 days, the invitation is deleted, and you can send another.</p>
          </Question>
        </Section>
        <Section id="how-others-see-you" title="How Others See You">
          <Question id="what-is-it" q="What is it?">
            <p>People who know you answer the same questions you did, but about you. You then see their view next to your own.</p>
          </Question>
          <Question id="how-do-i-ask-someone" q="How do I ask someone?">
            <ol className="list-decimal space-y-1 pl-6">
              <li>Take the assessment yourself first.</li>
              <li>Open <A href="/others">Assessment → How Others See You</A>.</li>
              <li>Choose the pronoun the questions should use for you.</li>
              <li>Enter the person’s email address and choose <strong>Send invitation</strong>.</li>
            </ol>
          </Question>
          <Question id="who-should-i-ask" q="Who should I ask?">
            <p>People who know you well enough to answer from experience. Asking a mix, such as family, friends and colleagues, can show you different sides of yourself.</p>
          </Question>
          <Question id="someone-asked-me-to-rate-them-do-i-need-to-take-the-assessment" q="Someone asked me to rate them. Do I need to take the assessment?">
            <p>No. Just sign in with the email address the invitation was sent to and answer the questions about them. It takes about five to seven minutes.</p>
          </Question>
          <Question id="what-if-i-dont-know-the-answer-to-a-question" q="What if I don’t know the answer to a question?">
            <p>Choose <strong>Can’t tell</strong>. That’s better than guessing.</p>
          </Question>
          <Question id="will-they-know-what-i-said" q="Will they know what I said?">
            <p>They never see your individual answers, only scores. You choose whether those appear under your name or only as part of an anonymous average. The average appears once at least two people have answered anonymously.</p>
          </Question>
          <Question id="is-anonymous-really-anonymous" q="Is anonymous really anonymous?">
            <p>The site never tells the person who answered anonymously. In a small group, though, they may be able to guess.</p>
          </Question>
          <Question id="why-cant-i-see-an-anonymous-rating-i-was-expecting" q="Why can’t I see an anonymous rating I was expecting?">
            <p>There may be only one so far. It will show once a second anonymous rating arrives.</p>
          </Question>
          <Question id="can-i-change-or-remove-a-rating-i-gave" q="Can I change or remove a rating I gave?">
            <p>You can withdraw it at any time from <A href="/others">How Others See You</A>. To answer again, ask the person to send a new invitation.</p>
          </Question>
          <Question id="others-see-me-very-differently-what-should-i-make-of-that" q="Others see me very differently. What should I make of that?">
            <p>Treat it as a question to explore, not a verdict. They may see a different side of you, may not see something you feel, or may have noticed something you haven’t. The best next step is usually a conversation.</p>
          </Question>
          <Question id="can-i-remove-a-rating-of-me" q="Can I remove a rating of me?">
            <p>Yes, if the person gave their name. Anonymous ratings can’t be removed one at a time, because the site doesn’t tell you which is whose.</p>
          </Question>
        </Section>
        <Section id="famous-figures-and-the-book" title="Famous figures and the book">
          <Question id="did-the-famous-people-take-the-assessment" q="Did the famous people take the assessment?">
            <p>No. Their scores are AI estimates based on opinions found on the internet. They’re there to illustrate the axes, not to diagnose anyone.</p>
          </Question>
          <Question id="can-i-compare-myself-with-a-famous-figure" q="Can I compare myself with a famous figure?">
            <p>Yes. Sign in, open <A href="/famous-figures">Famous Archetypal Figures</A> from the About page, and choose <strong>Compare two or three side by side</strong>. Once you have a result, you can add yourself as “Me.” Only you see your result there.</p>
          </Question>
          <Question id="how-do-i-get-the-first-chapter" q="How do I get the first chapter?">
            <p>Choose <FirstChapterLink /> at the top of any page. If you’re signed in, you can download it right away. Otherwise, enter your name and an email address or phone number, and we’ll send it. It includes the Preface and Chapter 1.</p>
          </Question>
          <Question id="may-i-pass-the-chapter-along" q="May I pass the chapter along?">
            <p>Please do. It has no password.</p>
          </Question>
          <Question id="how-do-i-stop-text-messages" q="How do I stop text messages?">
            <p>Reply <strong>STOP</strong> to any text from Continua.</p>
          </Question>
          <Question id="how-do-i-ask-a-question-that-isnt-answered-here" q="How do I ask a question that isn’t answered here?">
            <p>Choose <ContactInquiry asLink /> at the top of the page. Your message goes to Albhy, and the reply comes by email.</p>
          </Question>
        </Section>
        <Section id="privacy-and-your-information" title="Privacy and your information">
          <Question id="who-can-see-my-results" q="Who can see my results?">
            <p>You can, along with anyone you give a share link and anyone whose comparison you’ve agreed to. The people who run the site can also see scores when they need to operate or support it.</p>
          </Question>
          <Question id="do-you-keep-my-answers" q="Do you keep my answers?">
            <p>Not when you take the assessment yourself. Only your six scores, the version you took and the date are kept. If you rate someone else, your answers about them are stored, but that person sees only scores.</p>
          </Question>
          <Question id="do-you-sell-my-information-or-show-ads" q="Do you sell my information or show ads?">
            <p>No. Continua doesn’t sell personal information or use advertising trackers.</p>
          </Question>
          <Question id="how-do-i-delete-a-result" q="How do I delete a result?">
            <p>Open it and choose <strong>Delete this result</strong>, or delete it from <A href="/my-continua">My Continua</A>. This is permanent, and any links you shared stop working.</p>
          </Question>
          <Question id="how-do-i-delete-my-account" q="How do I delete my account?">
            <p>Email <a href="mailto:privacy@continua.info" className={linkClass}>privacy@continua.info</a> from the address you sign in with. Deleting the account also deletes the results saved to it.</p>
          </Question>
          <Question id="where-can-i-read-more" q="Where can I read more?">
            <p>See the <A href="/privacy">Privacy Policy</A> and <A href="/methodology">Methodology &amp; Limitations</A>.</p>
          </Question>
        </Section>
      </div>
    </main>
  )
}
