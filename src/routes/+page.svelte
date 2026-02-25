<script>
  import { base } from '$app/paths';
  import { fly, fade } from 'svelte/transition';
</script>

<svelte:head>
  <title>Simple Date Calculator – Accurate Days Between Dates & Add/Subtract Days</title>
  <meta name="description" content="Free, private, browser-only date calculator. Instantly compute exact days between two dates or add/subtract days with full leap-year accuracy. No data leaves your device." />
  <meta name="keywords" content="date calculator, days between dates, add days to date, subtract days, leap year calculator, free date tool, client-side calculator, privacy date calculator" />
  
  <!-- Open Graph / Facebook -->
  <meta property="og:title" content="Simple Date Calculator – Fast & Private Date Arithmetic" />
  <meta property="og:description" content="Calculate precise days between dates, add or subtract days from any date – all locally in your browser with automatic leap year handling. Zero tracking, zero data collection." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{base}/" />
  <meta property="og:site_name" content="Simple Date Calculator" />
  <meta property="og:image" content="{base}/AxelLab-Logo1.jpg" />

  <!-- Twitter / X Cards -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Simple Date Calculator – Accurate & Private" />
  <meta name="twitter:description" content="Browser-based tool for days between dates and day shifting. Leap-year safe, no server, no tracking." />
  <meta name="twitter:image" content="{base}/AxelLab-Logo1.jpg" />
</svelte:head>

<div class="container py-5">
  <div class="text-center mb-5" in:fade={{ duration: 1000 }}>
    <h1 class="display-3 fw-bold text-gradient">AxelBase</h1>
    <p class="lead opacity-75">Sophisticated Date Arithmetic for Modern Professionals.</p>
  </div>

  <div class="row justify-content-center g-4">
    <div class="col-md-5" in:fly={{ y: 30, delay: 200 }}>
      <a href="{base}/days-between" class="text-decoration-none text-reset">
        <div class="glass glass-card p-5 text-center h-100">
          <div class="icon-blob mb-4 mx-auto"><i class="bi bi-calendar-range fs-1"></i></div>
          <h2 class="fw-bold">Days Between</h2>
          <p class="opacity-75">Calculate durations with business day exclusions and inclusive counting.</p>
          <span class="btn btn-ruby mt-3">Calculate Now</span>
        </div>
      </a>
    </div>

    <div class="col-md-5" in:fly={{ y: 30, delay: 400 }}>
      <a href="{base}/add-subtract" class="text-decoration-none text-reset">
        <div class="glass glass-card p-5 text-center h-100">
          <div class="icon-blob mb-4 mx-auto"><i class="bi bi-calendar-plus fs-1"></i></div>
          <h2 class="fw-bold">Add / Subtract</h2>
          <p class="opacity-75">Effortlessly shift dates forward or backward through time.</p>
          <span class="btn btn-ruby mt-3">Shift Date</span>
        </div>
      </a>
    </div>
  </div>

<div class="mt-5 pt-5">
  <section id="about" class="py-5" in:fade>
    <h3 class="text-gradient fw-bold mb-4">About the Simple Date Calculator</h3>
    
    <p>The Simple Date Calculator is a minimalist, privacy-first web utility created for anyone who needs fast, trustworthy answers to everyday date questions. Whether you're counting days until a deadline, projecting a future event, backdating a milestone, or simply curious about the exact duration between two moments, this tool delivers results instantly — and keeps every piece of information strictly on your device.</p>
    
    <p>Unlike many online date tools that send your inputs to remote servers for processing (potentially logging dates, IP addresses, or usage patterns), this calculator runs <strong>100% client-side</strong> using only native JavaScript and the browser's built-in Date object. No API calls, no telemetry, no analytics scripts, no cookies for tracking — nothing leaves your browser. This design choice reflects a core philosophy: date calculations are personal and often sensitive; they deserve the highest level of privacy.</p>
    
    <p>The tool focuses on three precise functions:</p>
    <ul class="mb-4">
      <li><strong>Days Between Dates</strong> — computes the absolute number of full days separating two dates (default excludes the end date, matching common real-world usage such as vacation length or notice periods).</li>
      <li><strong>Add Days</strong> — shifts any starting date forward by any number of days, automatically handling month rollovers, year changes, and February 29 in leap years.</li>
      <li><strong>Subtract Days</strong> — moves backward through the calendar with the same accuracy, borrowing correctly from previous months and years.</li>
    </ul>
    
    <p>All arithmetic respects Gregorian calendar rules, including the leap-year formula (divisible by 4, but not by 100 unless also by 400). This ensures correctness across centuries — something manual counting or simplistic formulas frequently get wrong.</p>
    
    <p>Built with SvelteKit and deployed as a static site (typically on GitHub Pages), the application loads quickly, works offline after the first visit, and requires no account or installation. It was designed for developers, project managers, travelers, students, financial planners, legal professionals, and anyone who values speed and discretion when working with dates.</p>
    
    <p class="mt-4">In short, this is not another bloated calendar app. It's a laser-focused, zero-footprint calculator that does three things extremely well — and nothing else. Your dates stay yours.</p>
  </section>

  <section id="how-to" class="py-5">
    <h3 class="text-gradient fw-bold mb-4">How to Use the Simple Date Calculator</h3>
    
    <p>Using the calculator is deliberately straightforward — no tutorials, no sign-ups, no hidden settings. Open any modern browser, visit the site, and start calculating immediately. Here's exactly how each feature works:</p>
    
    <h5 class="mt-4 fw-semibold">1. Days Between Dates</h5>
    <p>Navigate to the "Days Between" page using the navigation bar or home-page card. You'll see two date input fields labeled Start Date and End Date. Click either field to open your browser's native date picker, or type dates manually in YYYY-MM-DD format (e.g., 2026-02-25).</p>
    
    <p>Once both fields contain valid dates, click the blue "Calculate" button. Within milliseconds the result appears below in a green alert box: "Days between: X". The count excludes the end date (so Jan 1 to Jan 2 = 1 day), which aligns with most everyday use cases such as elapsed working days or trip duration. If you need an inclusive count, simply add 1 to the displayed number. Invalid or missing dates trigger a red error message with clear instructions.</p>
    
    <h5 class="mt-4 fw-semibold">2. Add / Subtract Days</h5>
    <p>Go to the "Add/Subtract" page. Enter a starting date in the first field. In the "Number of Days" field, type any non-negative whole number (the input enforces integers ≥ 0). Choose "Add" or "Subtract" using the radio buttons. Hit "Calculate".</p>
    
    <p>The resulting date appears instantly in a green alert: "Resulting Date: YYYY-MM-DD". Adding rolls forward (Jan 28 + 5 days → Feb 2), subtracting rolls backward (Mar 3 – 5 days → Feb 26 in non-leap years). Month lengths and leap years are handled automatically — no manual adjustments needed.</p>
    
    <h5 class="mt-4 fw-semibold">Tips for Best Results</h5>
    <ul class="mb-4">
      <li>Use the date picker whenever possible — it prevents typos and invalid dates.</li>
      <li>Enter dates in YYYY-MM-DD order; most browsers expect this format.</li>
      <li>Results are absolute (order doesn't matter for days-between; subtraction uses positive days to go backward).</li>
      <li>Refresh the page to clear previous inputs — no data is saved between sessions.</li>
    </ul>
    
    <p>The interface uses clean Bootstrap styling and is mobile-responsive by default. Calculations are near-instant even on low-end devices because everything runs locally. No loading spinners, no network delays — just dates and answers.</p>
  </section>

  <section id="faq" class="py-5">
    <h3 class="text-gradient fw-bold mb-4">Frequently Asked Questions</h3>
    
    <div class="glass p-4 rounded-4 mb-4">
      <strong>Are all calculations performed locally?</strong>
      <p class="mb-2 small">Yes — 100%. Every date computation uses only JavaScript in your browser. No data is sent to any server, ever.</p>
    </div>
    
    <div class="glass p-4 rounded-4 mb-4">
      <strong>Does the tool support leap years correctly?</strong>
      <p class="mb-2 small">Yes. It follows standard Gregorian rules (div by 4, not by 100 unless by 400). February 29 is included automatically when relevant.</p>
    </div>
    
    <div class="glass p-4 rounded-4 mb-4">
      <strong>Why does "days between" exclude the end date?</strong>
      <p class="mb-2 small">This matches common real-world counting (e.g., days of vacation, notice periods). To get an inclusive count, simply add 1 to the result.</p>
    </div>
    
    <div class="glass p-4 rounded-4 mb-4">
      <strong>Can I use extremely old or future dates?</strong>
      <p class="mb-2 small">Yes — the JavaScript Date object supports roughly  -271821 to +275760 years. Accuracy is excellent within typical human timescales.</p>
    </div>
    
    <div class="glass p-4 rounded-4 mb-4">
      <strong>Does it work offline?</strong>
      <p class="mb-2 small">After the first load, yes — the static site can be cached by your browser and used without internet (calculations never needed a connection anyway).</p>
    </div>
    
    <div class="glass p-4 rounded-4 mb-4">
      <strong>Is my input data saved or tracked?</strong>
      <p class="mb-2 small">No. Nothing is stored persistently. Refreshing the page clears everything. We do not use cookies, localStorage for tracking, or any analytics.</p>
    </div>
    
    <div class="glass p-4 rounded-4 mb-4">
      <strong>What browsers are supported?</strong>
      <p class="mb-2 small">Any modern browser (Chrome, Firefox, Safari, Edge) released in the last 4–5 years. Mobile browsers work equally well.</p>
    </div>
    
    <div class="glass p-4 rounded-4">
      <strong>Can I add weekends-only or business-days counting?</strong>
      <p class="mb-0 small">Not in the current version. The tool deliberately stays minimal. Future versions may consider it if demand is high.</p>
    </div>
    </section>
</div>
</div>

<style>
  .icon-blob {
    width: 80px;
    height: 80px;
    background: var(--ruby-red);
    color: white;
    border-radius: 35% 65% 70% 30% / 30% 30% 70% 70%;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: morph 6s infinite ease-in-out;
  }

  @keyframes morph {
    0%, 100% { border-radius: 35% 65% 70% 30% / 30% 30% 70% 70%; }
    50% { border-radius: 50%; }
  }

  section { scroll-margin-top: 100px; }
</style>