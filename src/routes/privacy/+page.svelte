<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Simple Date Calculator</title>
  <meta name="description" content="Read how the Simple Date Calculator ensures complete privacy with zero data collection and fully client-side processing." />
  <meta property="og:title" content="Privacy Policy | Simple Date Calculator" />
  <meta property="og:description" content="Read how the Simple Date Calculator ensures complete privacy with zero data collection and fully client-side processing." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: February 25, 2026</p>

    <h2>1. Introduction</h2>
    <p>Welcome to the <strong>Simple Date Calculator</strong>, a lightweight, browser-based utility for calculating days between dates and adding or subtracting days from any date. We are deeply committed to your privacy. This tool operates <strong>entirely client-side</strong> using only JavaScript and the browser's native Date API. Because of this design, <strong>we collect, store, transmit, or process absolutely no personal data or user input</strong>. This Privacy Policy explains our zero-collection approach in clear terms.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>We do not collect any information from you, including:</p>
    <ul>
      <li><strong>Personal Identifiable Information</strong> — names, emails, phone numbers, addresses, or any other identifying details.</li>
      <li><strong>Usage or Technical Data</strong> — IP addresses, browser fingerprints, device types, screen resolution, or location.</li>
      <li><strong>Input Data</strong> — any dates you enter, day counts, or calculation results remain exclusively in your browser memory and are never sent anywhere.</li>
      <li><strong>Analytics or Tracking Data</strong> — we do not use Google Analytics, Matomo, cookies, pixels, beacons, or any third-party tracking service.</li>
    </ul>
    <p>All processing happens locally in your browser. Once you close or refresh the page, no trace of your activity remains with us.</p>

    <h2>3. How the Tool Operates</h2>
    <p>When you use the Simple Date Calculator:</p>
    <ul>
      <li>You enter dates and numbers directly into form fields.</li>
      <li>All calculations are performed using JavaScript's built-in <strong>Date</strong> object.</li>
      <li>Results are displayed instantly on the same page.</li>
      <li>No network requests are made except for loading static assets (HTML, CSS, JS) from the hosting server or CDN.</li>
      <li>Any temporary values (e.g., form inputs) exist only in browser memory or session storage (if you refresh) and are never persisted or transmitted.</li>
    </ul>

    <h2>4. Third-Party Services & Hosting</h2>
    <p>The site is statically hosted (e.g., on GitHub Pages or similar). We do not integrate advertising, analytics, or any data-collecting third-party scripts. All libraries (if any) are either bundled or loaded from trusted CDNs without tracking capabilities.</p>

    <h2>5. Cookies and Similar Technologies</h2>
    <p>We use <strong>no cookies</strong>, localStorage (beyond possible temporary form persistence by the browser), sessionStorage for tracking, or any other persistent identifier. Your visit is completely <strong>stateless</strong> from our perspective.</p>

    <h2>6. Children's Privacy</h2>
    <p>This tool is not directed at children under 13. We do not knowingly collect data from children. If you believe a child has used the service, please contact us.</p>

    <h2>7. Changes to This Policy</h2>
    <p>We may revise this Privacy Policy occasionally. Updates will appear here with a new effective date. Continued use after changes constitutes acceptance.</p>

    <h2>8. Contact</h2>
    <p>For questions about this policy, reach out via the project's GitHub repository issues (if applicable) or the contact method listed on the site.</p>

    <p class="italic-note">By using the Simple Date Calculator you acknowledge and accept this <strong>zero-data-collection</strong> privacy model. Your dates and calculations stay yours alone.</p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 820px;
    margin: 0 auto;
    padding-top: 2.5rem;
    padding-bottom: 6rem;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 1.8rem;
    font-size: 0.95rem;
    color: var(--text-main);
    opacity: 0.8;
  }

  .breadcrumbs a {
    color: var(--ruby-accent);
    text-decoration: none;
    transition: color 0.25s ease;
  }

  .breadcrumbs a:hover {
    color: var(--ruby-red);
    text-decoration: underline;
  }

  .breadcrumbs span,
  .breadcrumbs p {
    margin: 0;
    color: inherit;
  }

  .prose {
    line-height: 1.82;
    font-size: 1.04rem;
  }

  .prose .post-meta {
    color: var(--text-main);
    opacity: 0.7;
    font-size: 0.94rem;
    margin-bottom: 2.4rem;
    padding-bottom: 1.1rem;
    border-bottom: 1px solid rgba(114, 20, 34, 0.14);
  }

  .prose h1 {
    font-size: 2.65rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, var(--ruby-red), var(--ruby-accent));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .prose h2{
    color: var(--ruby-accent);
    margin: 3rem 0 1.2rem;
    font-weight: 600;
  }



  .prose h2 {
    font-size: 1.9rem;
    padding-bottom: 0.7rem;
    border-bottom: 1px solid rgba(114, 20, 34, 0.13);
  }


  .prose p {
    color: var(--text-main);
    margin-bottom: 1.5rem;
  }

  .prose ul {
    list-style: none;
    padding-left: 1.9rem;
    margin: 1.2rem 0 1.8rem;
  }

  .prose ul li {
    position: relative;
    margin-bottom: 0.95rem;
    color: var(--text-main);
  }

  .prose ul li::before {
    content: "→";
    position: absolute;
    left: -1.6rem;
    color: var(--ruby-accent);
    font-weight: bold;
  }


  .prose .italic-note {
    font-style: italic;
    color: var(--text-main);
    opacity: 0.78;
    text-align: center;
    margin: 3.8rem 0 1rem;
    padding: 1.2rem 0;
    border-top: 1px solid rgba(114, 20, 34, 0.12);
    font-size: 1.03rem;
  }


</style>