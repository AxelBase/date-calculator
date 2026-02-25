<script lang="ts">
  import { daysBetween } from '$lib/date-utils';
  import CustomDatePicker from '$lib/CustomDatePicker.svelte';
  import { fly, fade, scale } from 'svelte/transition';

  let startDate = '';
  let endDate = '';
  let inclusive = false;
  let businessDays = false;
  let result: number | null = null;
  let error = '';

  let startSelected: Date | null = null;
  let endSelected: Date | null = null;

  $: if (startSelected) {
    const iso = startSelected.toISOString().split('T')[0];
    if (iso !== startDate) startDate = iso;
  }

  $: if (endSelected) {
    const iso = endSelected.toISOString().split('T')[0];
    if (iso !== endDate) endDate = iso;
  }

  $: if (startDate && endDate) {
    try {
      error = '';
      result = daysBetween(startDate, endDate, { inclusive, businessDays });
    } catch (e: any) {
      result = null;
      error = e.message;
    }
  } else {
    result = null;
    error = '';
  }
</script>

<div class="container mt-5" in:fly={{ y: 30, duration: 800 }}>
  <div class="row justify-content-center">
    <div class="col-md-8">
      <div class="glass glass-card p-5 main-card">
        <h2 class="text-center mb-5 fw-bold text-gradient">Days Between Dates</h2>

        <div class="row g-4 align-items-center mb-5 position-relative date-selector-grid">
          <div class="col-md-5 start-box-wrapper">
            <div class="date-box" in:fade={{ delay: 200 }}>
              <!-- svelte-ignore a11y_label_has_associated_control -->
              <label class="form-label fw-bold small text-uppercase opacity-50">Start Point</label>
              <CustomDatePicker bind:selectedDate={startSelected} />
            </div>
          </div>
          
          <div class="col-md-2 text-center d-none d-md-block arrow-wrapper">
            <div class="floating-arrow">
              <i class="bi bi-arrow-right-short"></i>
            </div>
          </div>

          <div class="col-md-5 end-box-wrapper">
            <div class="date-box" in:fade={{ delay: 400 }}>
              <!-- svelte-ignore a11y_label_has_associated_control -->
              <label class="form-label fw-bold small text-uppercase opacity-50">End Point</label>
              <CustomDatePicker bind:selectedDate={endSelected} />
            </div>
          </div>
        </div>

        <div class="settings-panel glass p-4 mb-4 rounded-4">
          <div class="row">
            <div class="col-sm-6">
              <div class="form-check form-switch mb-3 mb-sm-0">
                <input class="form-check-input" type="checkbox" bind:checked={inclusive} id="inclusive">
                <label class="form-check-label fw-medium opacity-75" for="inclusive">Include end date</label>
              </div>
            </div>
            <div class="col-sm-6">
              <div class="form-check form-switch">
                <input class="form-check-input" type="checkbox" bind:checked={businessDays} id="business">
                <label class="form-check-label fw-medium opacity-75" for="business">Work days only</label>
              </div>
            </div>
          </div>
        </div>

        {#if error}
          <div class="alert-custom error mb-4" in:fade>
            <i class="bi bi-exclamation-circle me-2"></i> {error}
          </div>
        {/if}

        {#if result !== null}
          <div class="result-bubble text-center" in:scale={{ duration: 400, start: 0.8 }}>
            <div class="total-days">
              <span class="number">{result}</span>
              <span class="unit">{result === 1 ? 'DAY' : 'DAYS'}</span>
            </div>
          </div>
        {/if}
      </div>
    </div>
  </div>
</div>

<style>
  /* 1. Prevent the card from clipping the absolute calendars */
  .main-card {
    position: relative;
    overflow: visible !important;
    z-index: 1;
  }

  /* 2. Create a high stacking context for the date area */
  .date-selector-grid {
    z-index: 10;
  }

  /* 3. Ensure the left calendar sits higher than the right calendar area */
  .start-box-wrapper {
    position: relative;
    z-index: 20; 
  }

  .end-box-wrapper {
    position: relative;
    z-index: 10;
  }

  .arrow-wrapper {
    z-index: 5;
  }

  .date-box {
    background: rgba(255,255,255,0.05);
    padding: 15px;
    border-radius: 20px;
    border: 1px solid var(--glass-border);
    transition: transform 0.3s ease;
    position: relative;
    overflow: visible; /* Ensure picker can pop out of box */
  }

  .date-box:hover {
    transform: translateY(-5px);
  }

  .floating-arrow {
    width: 50px;
    height: 50px;
    background: var(--ruby-red);
    color: white;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    box-shadow: 0 10px 20px rgba(114, 20, 34, 0.2);
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(114, 20, 34, 0.4); }
    70% { transform: scale(1.05); box-shadow: 0 0 0 15px rgba(114, 20, 34, 0); }
    100% { transform: scale(1); }
  }

  .form-check-input:checked {
    background-color: var(--ruby-red);
    border-color: var(--ruby-red);
  }

  .result-bubble {
    background: linear-gradient(135deg, var(--ruby-red), var(--ruby-accent));
    width: 200px;
    height: 200px;
    margin: 0 auto;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    box-shadow: 0 20px 40px rgba(114, 20, 34, 0.3);
    border: 8px solid var(--glass-bg);
  }

  .total-days .number {
    display: block;
    font-size: 4.5rem;
    font-weight: 800;
    line-height: 0.8;
  }

  .total-days .unit {
    font-size: 0.9rem;
    letter-spacing: 5px;
    font-weight: 600;
    text-transform: uppercase;
  }

  .alert-custom.error {
    background: rgba(192, 57, 43, 0.1);
    color: #e74c3c;
    padding: 15px;
    border-radius: 15px;
    text-align: center;
  }
</style>