<script lang="ts">
  import { shiftDays } from '$lib/date-utils';
  import CustomDatePicker from '$lib/CustomDatePicker.svelte';
  import { fly, scale, fade } from 'svelte/transition';

  let startDate = ''; 
  let days = 0;
  let operation = 'add';
  let businessDays = false;
  let result = '';
  let error = '';

  // Initialize selectedDate with current date
  let selectedDate: Date | null = new Date();

  // Keep startDate string in sync with the Date object from picker
  $: if (selectedDate) {
    const iso = selectedDate.toISOString().split('T')[0];
    if (iso !== startDate) startDate = iso;
  }

  // Calculate result reactively
  $: if (startDate && Number.isInteger(Number(days))) {
    try {
      error = '';
      const numericDays = Number(days);
      const shift = operation === 'add' ? numericDays : -numericDays;
      result = shiftDays(startDate, shift, { businessDays });
    } catch (e: any) {
      result = '';
      error = e.message;
    }
  } else {
    result = '';
    error = '';
  }
</script>

<div class="container mt-5" in:fly={{ y: 30, duration: 800 }}>
  <div class="row justify-content-center">
    <div class="col-md-6">
      <div class="glass glass-card p-5 main-card">
        <h2 class="text-center mb-4 fw-bold text-gradient">Add or Subtract Days</h2>
        
        <div class="mb-4 picker-section">
          <!-- svelte-ignore a11y_label_has_associated_control -->
          <label class="form-label fw-semibold opacity-75">Start Date</label>
          <div class="picker-wrapper">
             <CustomDatePicker bind:selectedDate />
          </div>
        </div>

        <div class="mb-4">
          <!-- svelte-ignore a11y_label_has_associated_control -->
          <label class="form-label fw-semibold opacity-75">Number of Days</label>
          <input type="number" class="form-control custom-input" bind:value={days} step="1" />
        </div>

        <div class="d-flex gap-3 mb-4">
          <button 
            type="button"
            class="opt-btn {operation === 'add' ? 'active' : ''}" 
            on:click={() => operation = 'add'}>
            <i class="bi bi-plus-circle me-2"></i> Add
          </button>
          <button 
            type="button"
            class="opt-btn {operation === 'subtract' ? 'active' : ''}" 
            on:click={() => operation = 'subtract'}>
            <i class="bi bi-dash-circle me-2"></i> Subtract
          </button>
        </div>

        <div class="form-check form-switch custom-switch mb-3">
          <input class="form-check-input" type="checkbox" bind:checked={businessDays} id="biz">
          <label class="form-check-label fw-medium opacity-75" for="biz">
            Exclude Weekends (Mon–Fri Only)
          </label>
        </div>

        {#if error}
          <div class="alert-custom error mt-3" in:scale>
            <i class="bi bi-exclamation-triangle me-2"></i> {error}
          </div>
        {/if}

        {#if result}
          <div class="result-floating mt-4 text-center" in:fly={{ y: 20, duration: 500 }}>
            <span class="result-label">RESULTING DATE</span>
            <div class="result-value">{result}</div>
          </div>
        {/if}
      </div>
    </div>
  </div>
</div>

<style>
  /* CRITICAL: Ensure the card doesn't cut off the absolute positioned picker */
  .main-card {
    position: relative;
    overflow: visible !important;
    z-index: 1;
  }

  .picker-section {
    position: relative;
    z-index: 100; /* Higher than the rest of the form */
  }

  .custom-input {
    border-radius: 15px;
    padding: 12px 20px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    color: var(--text-main);
    transition: all 0.3s ease;
  }

  .custom-input:focus {
    background: rgba(255, 255, 255, 0.1);
    box-shadow: 0 0 0 0.25rem rgba(114, 20, 34, 0.1);
    border-color: var(--ruby-red);
    outline: none;
  }

  .opt-btn {
    flex: 1;
    padding: 12px;
    border-radius: 15px;
    border: 1px solid var(--glass-border);
    background: var(--glass-bg);
    color: var(--text-main);
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .opt-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  }

  .opt-btn.active {
    background: var(--ruby-red);
    color: white;
    border-color: var(--ruby-red);
    transform: scale(1.05);
  }

  .custom-switch .form-check-input {
    cursor: pointer;
    height: 1.5em;
    width: 3em;
  }

  .custom-switch .form-check-input:checked {
    background-color: var(--ruby-red);
    border-color: var(--ruby-red);
  }

  .result-floating {
    background: linear-gradient(135deg, var(--ruby-red), var(--ruby-accent));
    padding: 25px;
    border-radius: 20px;
    color: white;
    box-shadow: 0 15px 30px rgba(114, 20, 34, 0.25);
  }

  .result-label {
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 2px;
    opacity: 0.8;
  }

  .result-value {
    font-size: 1.8rem;
    font-weight: 700;
    margin-top: 5px;
  }

  .alert-custom.error {
    background: rgba(192, 57, 43, 0.1);
    color: #e74c3c;
    padding: 12px;
    border-radius: 12px;
    border-left: 4px solid #e74c3c;
  }
</style>