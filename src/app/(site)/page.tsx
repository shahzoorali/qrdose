/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import "@/components/site/site.css";
import { CardPreview } from "@/components/site/CardPreview";
import { HeroFilm } from "@/components/site/HeroFilm";
import { HomeMotion } from "@/components/site/HomeMotion";
import { MarketingFooter } from "@/components/site/MarketingFooter";
import { pageMetadata } from "@/components/site/metadata";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "QRDose | Medication check-ins for families",
  description:
    "Tap or scan your QRDose card to let family know you took your medication. They can receive your check-in by text or email.",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "QRDose",
  url: "https://www.qrdose.com/",
  description: metadata.description,
};

export default function HomePage() {
  return (
    <HomeMotion>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroFilm />
      <section id="card-demo" className="responder-section" aria-labelledby="card-demo-heading">
        <div className="responder-inner">
          <CardPreview />
          <div className="responder-copy">
            <h2 id="card-demo-heading">What will my family see?</h2>
            <p>They’ll receive the message you wrote, along with the time you tapped or scanned your card.</p>
            <a href="#recipient-title">See a sample check-in</a>
          </div>
        </div>
      </section>
      <section className="product-intro" id="about-the-card" aria-labelledby="intro-title">
        <img className="product-still" src="/site/card-by-medication.jpg" alt="White QRDose card on a stone tray beside a medication bottle." />
        <div className="product-intro-copy">
          <h2 id="intro-title">A card you keep by your medication.</h2>
          <p>After you take your dose, check in with a tap or scan the printed QR code with your phone’s camera.</p>
        </div>
      </section>
      <section className="benefits" id="benefits" aria-labelledby="benefits-title">
        <div className="benefits-lead">
          <img src="/site/afternoon-at-home.jpg" alt="" loading="lazy" />
          <h2 id="benefits-title">Why families choose QRDose</h2>
        </div>
        <dl className="feature-cards">
          <div><dt>Peace of mind</dt><dd>Stay connected without constantly calling to check in.</dd></div>
          <div><dt>Maintain independence</dt><dd>Let loved ones check in on their own terms.</dd></div>
          <div><dt>No family app required</dt><dd>Receive updates through regular text messages or email.</dd></div>
          <div><dt>Keep everyone informed</dt><dd>Send check-ins to up to 10 contacts.</dd></div>
        </dl>
      </section>
      <section className="story" id="how" aria-labelledby="story-title">
        <header><h2 id="story-title">Linda’s morning check-in</h2></header>
        <div className="track">
          <div className="stage">
            <figure className="kitchen">
              <img src="/site/morning-coffee.jpg" alt="Coffee pours into a ceramic mug." />
              <video className="story-film" muted playsInline preload="metadata" aria-hidden="true" poster="/site/morning-coffee.jpg" data-src="/site/morning-coffee.mp4" />
            </figure>
            <figure className="mom">
              <img src="/site/card-check-in.jpg" alt="A phone taps the QRDose card beside two medication bottles." />
              <video className="story-film" muted playsInline preload="auto" aria-hidden="true" poster="/site/card-check-in.jpg" data-src="/site/mom-taps.mp4" />
              <figcaption>
                <h3><time dateTime="08:04">8:04 AM</time></h3>
                <p>After breakfast, Linda taps her card.</p>
              </figcaption>
            </figure>
            <figure className="arrival">
              <img src="/site/family-check-in.jpg" alt="Her daughter checks her phone while packing lunch." />
              <video className="story-film" muted playsInline preload="auto" aria-hidden="true" poster="/site/family-check-in.jpg" data-src="/site/daughter-reads.mp4" />
              <figcaption>
                <h3>A little later</h3>
                <p>Her daughter Emily reads Linda’s text while she’s packing lunch.</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="recipients" aria-labelledby="recipient-title">
        <div className="recipient-copy">
          <h2 id="recipient-title">Who gets your <span>check-in?</span></h2>
          <p>You choose the contacts, write your message, and pick text or email for each person.</p>
          <fieldset className="recipient-picker">
            <legend>See what they receive</legend>
            <label><input type="radio" name="recipient-example" value="daughter" defaultChecked /><span>Emily</span><small>Text message</small></label>
            <label><input type="radio" name="recipient-example" value="partner" /><span>David</span><small>Email</small></label>
          </fieldset>
        </div>
        <div className="recipient-preview">
          <div className="recipient-sms">
            <img src="/site/family-check-in.jpg" width={1000} height={955} alt="Emily reads a text in her kitchen." loading="lazy" />
            <div className="ios-window">
              <div className="conversation-head"><span className="ios-back" aria-hidden="true">‹</span><span className="contact-avatar" aria-hidden="true">Q</span><b>QRDose ›</b></div>
              <div className="conversation-body"><time dateTime="08:04">Today 8:04 AM</time><p>Just took my morning meds. Love, Linda</p></div>
              <div className="composer-sample" aria-hidden="true"><b>+</b><span>Text Message · SMS</span></div>
            </div>
          </div>
          <div className="recipient-email">
            <div className="ios-window">
              <div className="inbox-bar"><span aria-hidden="true">‹</span> Inbox</div>
              <div className="mail-sender"><span className="contact-avatar" aria-hidden="true">Q</span><div><b>QRDose</b><small>To: David ›</small></div><time dateTime="08:04">8:04 AM</time></div>
              <div className="mail-body"><strong>Medication check-in</strong><p>Just took my morning meds. Love, Linda</p></div>
              <div className="mail-actions" aria-hidden="true"><svg viewBox="0 0 160 20"><path d="M2 4h14v3H2z M4 7v10h10V7 M7 10h4 M49 6V4h5l2 2h8v11H49z M105 5l-6 5 6 5v-3q6 0 9 4-1-8-9-8z M145 5h-4v12h13v-5 M147 12l1-4 8-7 2 2-8 8z" /></svg></div>
            </div>
          </div>
        </div>
      </section>
      <section className="care-sharing" aria-labelledby="care-title">
        <div>
          <h2 id="care-title">Missed-dose alerts and dose history</h2>
          <h3>Choose who gets an alert</h3>
          <p>If you miss a scheduled check-in, QRDose can alert the people you choose. You can include a family member, doctor, nurse or caretaker.</p>
          <h3>Share your dose history</h3>
          <p>Give your doctor, nurse or caretaker access to your check-in history so you can review the dates and times together. You decide separately whether they also receive missed-dose alerts.</p>
        </div>
        <aside className="care-example" aria-label="Example of a shared check-in record">
          <small>Example dose history</small>
          <h3>Linda’s morning check-ins</h3>
          <dl>
            <div><dt>Nov 17</dt><dd className="missed">No check-in</dd></div>
            <div><dt>Nov 16</dt><dd>8:04 am</dd></div>
            <div><dt>Nov 15</dt><dd>8:12 am</dd></div>
          </dl>
          <p className="alert-example">Linda shares this history with her nurse. She’s chosen her daughter to get an alert if a check-in is missed.</p>
        </aside>
      </section>
      <section className="family-routine" id="family-story" aria-labelledby="routine-title">
        <header><h2 id="routine-title">A sample family testimonial</h2></header>
        <div className="family-scroll">
          <div className="family-stage">
            <div className="family-frame">
              <img src="/site/family-reading.jpg" alt="A mother and daughter lean together on a sofa, reading a magazine." loading="lazy" />
              <div className="family-interview">
                <div className="family-quote">
                  <p>“My mother’s in New York and I’m in California. I like waking up to her text saying she’s taken her meds.”</p>
                  <small>Placeholder quote · Daughter’s perspective</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="plan" id="card" aria-labelledby="card-title">
        <span id="pricing" />
        <h2 id="card-title">The QRDose card</h2>
        <div className="plan-spread">
          <img className="plan-photo" src="/site/card-at-home.jpg" width={1254} height={1254} loading="lazy" alt="A white QRDose card beside a coffee cup on the kitchen table." />
          <div className="plan-copy">
            <p className="price">$5.99 <span>per month</span></p>
            <p>Your monthly plan includes the card, unlimited notifications, and online check-in history.</p>
            <div className="plan-actions">
              <Link className="signup" href="/signup">Get my card</Link>
              <Link href="/pricing">View plan details</Link>
            </div>
            <details className="family-setup">
              <summary>Getting a card for someone else?<span className="setup-arrow" aria-hidden="true">↑</span></summary>
              <p>You can help them set up their account. They choose who gets their check-ins and what the message says. When their card arrives, you can try the first tap together.</p>
            </details>
          </div>
        </div>
      </section>
      <section className="questions" id="questions" aria-labelledby="questions-title">
        <div><h2 id="questions-title">Check-in questions</h2></div>
        <div>
          <details><summary>Does my family need an app?</summary><p>No. Your family receives your check-in by text or email. They don’t need to download an app or create a QRDose account.</p></details>
          <details><summary>What will my family see?</summary><p>They’ll receive the message you wrote, along with the time you tapped or scanned your card.</p></details>
          <details><summary>What if my phone won’t tap?</summary><p>Open your phone’s camera, point it at the QR code on your card, and follow the link to check in.</p></details>
          <details><summary>What if my family doesn’t get a check-in?</summary><p>If you miss a scheduled check-in, the contacts you chose for missed-dose alerts can get in touch to see how you’re doing.</p></details>
          <details><summary>Can I see my past check-ins?</summary><p>Yes. Sign in to your QRDose account to see your notification history.</p></details>
        </div>
      </section>
      <section className="closing" aria-labelledby="closing-title">
        <img loading="lazy" src="/site/afternoon-at-home.jpg" alt="Linda and her daughter laughing over coffee at the kitchen table." />
        <div className="closing-copy">
          <h2 id="closing-title">Who would you like to check in with?</h2>
          <Link className="signup" href="/signup">Get a QRDose card</Link>
        </div>
      </section>
      <MarketingFooter />
    </HomeMotion>
  );
}
