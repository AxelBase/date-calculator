<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | Simple Date Calculator</title>
  <meta name="description" content="Review the terms of use for the Simple Date Calculator – a free, client-side date arithmetic tool with no warranties or liability." />
  <meta property="og:title" content="Terms and Conditions | Simple Date Calculator" />
  <meta property="og:description" content="Review the terms of use for the Simple Date Calculator – a free, client-side date arithmetic tool with no warranties or liability." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms and Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>

    <p class="post-meta">Effective Date: February 25, 2026</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using the <strong>Simple Date Calculator</strong> (the "Service"), you agree to be bound by these Terms and Conditions ("Terms"). If you do not agree, you must not use the Service. These Terms constitute a legally binding agreement between you and the operator of this static web utility.</p>

    <h2>2. Description of Service</h2>
    <p>The Service is a free, open-source, client-side web application that performs basic date calculations: days between two dates, adding days to a date, and subtracting days from a date. All computations occur in your browser using JavaScript. <strong>No data is sent to or stored on any server</strong>.</p>

    <h2>3. No Warranties</h2>
    <p>The Service is provided "as is" and "as available" without any warranties of any kind, express or implied, including but not limited to:</p>
    <ul>
      <li>Accuracy, reliability, or correctness of any calculation result.</li>
      <li>Fitness for any particular purpose or non-infringement.</li>
      <li>Continuous, uninterrupted, or error-free operation.</li>
    </ul>
    <p>Date calculations rely on the browser's native Date object and may behave differently across browsers or in edge cases (extremely old/future dates, invalid inputs). <strong>Use results at your own risk</strong>.</p>

    <h2>4. Limitation of Liability</h2>
    <p>To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service, even if advised of the possibility of such damages. This includes (but is not limited to) errors in date arithmetic leading to financial, legal, personal, or professional harm.</p>

    <h2>5. Prohibited Uses</h2>
    <p>You agree not to:</p>
    <ul>
      <li>Use the Service for any illegal purpose.</li>
      <li>Attempt to reverse-engineer, decompile, or extract source code beyond what is publicly available.</li>
      <li>Impersonate any person or misrepresent your affiliation.</li>
      <li>Interfere with or disrupt the Service (although, being static, interference is extremely limited).</li>
    </ul>

    <h2>6. Intellectual Property</h2>
    <p>The design, layout, and code (unless otherwise noted) are owned by the creator. You may use the Service freely for personal and non-commercial purposes. Forking or modifying the open-source code (if released) is permitted under the project's license (typically MIT or similar – check repository for exact terms).</p>

    <h2>7. Changes to Terms</h2>
    <p>We may update these Terms at any time. Continued use after posting revised Terms constitutes acceptance of the changes.</p>

    <h2>8. Governing Law</h2>
    <p>These Terms are governed by the laws of the jurisdiction where the site operator resides, without regard to conflict of law principles.</p>

    <h2>9. Contact</h2>
    <p>For questions regarding these Terms, use the project's GitHub issues or any contact method provided on the site.</p>

    <p class="italic-note">By using the Simple Date Calculator you accept these Terms and acknowledge that the tool is provided <strong>without any guarantees or liability</strong> for calculation outcomes or consequences of use.</p>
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