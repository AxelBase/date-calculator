<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { fly, fade } from 'svelte/transition';
  
  let isDropdownOpen = false;
  let isDarkMode = false;

  function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.dataset.bsTheme = isDarkMode ? 'dark' : 'light';
  }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="fixed-top p-3 w-100" style="z-index: 1040;">
  <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center shadow-sm" style="max-width: 1150px;">
    
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center gap-2 text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="logo-img" style="height: 35px;" />
        <span class="fw-bold fs-5 d-none d-md-inline" style="color: var(--ruby-red);">AxelBase</span>
      </a>

      <div class="position-relative" use:clickOutside on:click_outside={() => isDropdownOpen = false}>
        <button 
          class="bmac-button d-flex align-items-center gap-2 text-white border-0 px-3 py-2 rounded-pill shadow-sm"
          on:click={() => isDropdownOpen = !isDropdownOpen}
          aria-label="Support options"
        >
          <i class="bi bi-cup-hot-fill"></i>
          <span class="d-none d-sm-inline fw-semibold small">Buy me a Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="bmac-dropdown mt-2 glass shadow-lg" transition:fly={{ y: -10, duration: 250 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener">
              <span>One Coffee</span> <span class="amount">$3</span>
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener">
              <span>Two Coffees</span> <span class="amount">$5</span>
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener">
              <span>Three Coffees</span> <span class="amount">$10</span>
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" class="custom-amount">
              Custom Amount
            </a>
            <a href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9" class="custom-amount crypto">
              <i class="bi bi-currency-bitcoin"></i> Bitcoin
            </a>
          </div>
        {/if}
      </div>
    </div>

    <ul class="nav d-none d-lg-flex align-items-center gap-2 m-0">
      <li><a class="nav-link-custom" href="{base}/">Home</a></li>
      <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
      <li><a class="nav-link-custom" href="{base}/#how-to">How to use</a></li>
      <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
      <li class="ms-2"><a class="btn btn-ruby btn-sm px-3" href="{base}/blog">Blog</a></li>
    </ul>

    <button class="btn-theme-toggle" on:click={toggleTheme} aria-label="Toggle Theme">
      {#if isDarkMode}
        <i class="bi bi-sun-fill" in:fade></i>
      {:else}
        <i class="bi bi-moon-stars-fill" in:fade></i>
      {/if}
    </button>
  </nav>
</header>

<main class="pt-5 mt-4">
  <slot />
</main>

<footer class="glass border-top py-3 mt-5">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center small opacity-75">
    <span>© {new Date().getFullYear()} AxelBase Date Calculator</span>
    <div class="d-flex gap-3 mt-2 mt-md-0">
      <a href="{base}/privacy" class="text-decoration-none text-reset">Privacy</a>
      <a href="{base}/terms" class="text-decoration-none text-reset">Terms</a>
    </div>
  </div>
</footer>

<style>
  .logo-img { transition: transform 0.3s ease; }
  .logo-img:hover { transform: rotate(15deg) scale(1.1); }

  .nav-link-custom {
    padding: 8px 15px;
    color: var(--text-main);
    text-decoration: none;
    font-weight: 600;
    font-size: 0.9rem;
    transition: 0.3s;
  }
  .nav-link-custom:hover { color: var(--ruby-red); }

  /* BMAC BUTTON STYLING */
  .bmac-button {
    background: var(--ruby-red);
    font-size: 0.85rem;
    transition: all 0.3s ease;
  }
  .bmac-button:hover {
    background: var(--ruby-accent);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(114, 20, 34, 0.2);
  }

  /* BMAC DROPDOWN STYLING */
  .bmac-dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    width: 220px;
    border-radius: 16px;
    overflow: hidden;
    z-index: 1050;
    border: 1px solid var(--glass-border);
    padding: 8px;
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 15px;
    color: var(--text-main);
    text-decoration: none;
    font-size: 0.9rem;
    border-radius: 10px;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: var(--ruby-red);
    color: white !important;
  }

  .bmac-dropdown .amount {
    font-weight: 700;
    color: var(--ruby-red);
  }
  
  .bmac-dropdown a:hover .amount {
    color: white;
  }

  .bmac-dropdown .custom-amount {
    font-weight: 600;
    border-top: 1px solid var(--glass-border);
    margin-top: 5px;
    padding-top: 12px;
    justify-content: center !important;
  }

  .crypto { font-size: 0.8rem !important; opacity: 0.8; }

  /* THEME TOGGLE */
  .btn-theme-toggle {
    background: var(--glass-border);
    border: none;
    color: var(--ruby-red);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: 0.3s;
  }
  .btn-theme-toggle:hover { transform: rotate(20deg); background: var(--ruby-red); color: white; }
</style>