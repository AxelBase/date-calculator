<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { fade, scale, slide } from 'svelte/transition';

  export let selectedDate: Date | null = new Date();
  
  let today = new Date();
  let currentMonth = selectedDate ? selectedDate.getMonth() : today.getMonth();
  let currentYear = selectedDate ? selectedDate.getFullYear() : today.getFullYear();
  
  let showPicker = false;
  let showYearList = false;
  let showMonthList = false;
  let textInput = selectedDate ? formatDate(selectedDate) : '';
  let wrapper: HTMLDivElement;
  let yearContainer: HTMLDivElement;

  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const years = Array.from({ length: 201 }, (_, i) => 1900 + i);

  function formatDate(d: Date): string {
    return d.toISOString().split('T')[0];
  }

  function handleInput(e: Event) {
    const val = (e.target as HTMLInputElement).value;
    textInput = val;
    if (/^\d{4}-\d{2}-\d{2}$/.test(val)) {
      const parsed = new Date(val);
      if (!isNaN(parsed.getTime())) {
        selectedDate = parsed;
        currentMonth = parsed.getMonth();
        currentYear = parsed.getFullYear();
      }
    }
  }

  function isSameDate(a: Date, b: Date) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  function daysInMonth(year: number, month: number) {
    return new Date(year, month + 1, 0).getDate();
  }

  $: calendarDays = generateCalendarDays(currentYear, currentMonth);

  function generateCalendarDays(year: number, month: number) {
    const first = new Date(year, month, 1);
    const startDay = first.getDay();
    const totalDays = daysInMonth(year, month);
    const prevMonthDays = daysInMonth(year, month - 1);
    const days = [];
    
    for (let i = startDay; i > 0; i--) {
      days.push({ day: prevMonthDays - i + 1, isCurrent: false, date: new Date(year, month - 1, prevMonthDays - i + 1) });
    }
    for (let d = 1; d <= totalDays; d++) {
      days.push({ day: d, isCurrent: true, date: new Date(year, month, d) });
    }
    while (days.length < 42) {
      const nextDay = days.length - totalDays - startDay + 1;
      days.push({ day: nextDay, isCurrent: false, date: new Date(year, month + 1, nextDay) });
    }
    return days;
  }

  function selectDay(date: Date) {
    selectedDate = new Date(date);
    textInput = formatDate(selectedDate);
    showPicker = false;
  }

  async function toggleYearList() {
    showMonthList = false;
    showYearList = !showYearList;
    if (showYearList) {
      await tick();
      const index = years.indexOf(currentYear);
      if (yearContainer) yearContainer.scrollTop = (index * 40) - 80;
    }
  }

  function toggleMonthList() {
    showYearList = false;
    showMonthList = !showMonthList;
  }

  function handleClickOutside(e: MouseEvent) {
    if (wrapper && !wrapper.contains(e.target as Node)) {
      showPicker = false;
      showYearList = false;
      showMonthList = false;
    }
  }

  onMount(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  });

  $: if (selectedDate) textInput = formatDate(selectedDate);
</script>

<div class="datepicker-container" class:is-active={showPicker} bind:this={wrapper}>
  <div class="input-glass-group glass">
    <input 
      type="text" 
      bind:value={textInput} 
      on:input={handleInput} 
      placeholder="YYYY-MM-DD" 
    />
    <button type="button" aria-label="toggle calendar" class="calendar-trigger" on:click={() => showPicker = !showPicker}>
      <i class="bi" class:bi-calendar3={!showPicker} class:bi-calendar-check-fill={showPicker}></i>
    </button>
  </div>

  {#if showPicker}
    <div 
      class="calendar-dropdown glass shadow-lg" 
      in:scale={{ duration: 300, start: 0.9, opacity: 0 }} 
      out:fade={{ duration: 150 }}
    >
      <div class="calendar-header">
        <!-- svelte-ignore a11y_consider_explicit_label -->
        <button type="button" class="nav-btn" on:click={() => { if(currentMonth === 0) { currentYear--; currentMonth=11; } else { currentMonth--; } }}>
          <i class="bi bi-chevron-left"></i>
        </button>
        
        <div class="selectors">
          <div class="selector-wrapper">
            <button type="button" class="label-btn" on:click={toggleMonthList}>
              {monthNames[currentMonth]} <i class="bi bi-caret-down-fill small"></i>
            </button>
            {#if showMonthList}
              <div class="custom-menu glass" in:slide={{duration: 200}}>
                {#each monthNames as m, i}
                  <button type="button" class:active={i === currentMonth} on:click={() => { currentMonth = i; showMonthList = false; }}>
                    {m}
                  </button>
                {/each}
              </div>
            {/if}
          </div>

          <div class="selector-wrapper">
            <button type="button" class="label-btn" on:click={toggleYearList}>
              {currentYear} <i class="bi bi-caret-down-fill small"></i>
            </button>
            {#if showYearList}
              <div class="custom-menu glass years-scroll" bind:this={yearContainer} in:slide={{duration: 200}}>
                {#each years as y}
                  <button type="button" class:active={y === currentYear} on:click={() => { currentYear = y; showYearList = false; }}>
                    {y}
                  </button>
                {/each}
              </div>
            {/if}
          </div>
        </div>

        <!-- svelte-ignore a11y_consider_explicit_label -->
        <button type="button" class="nav-btn" on:click={() => { if(currentMonth === 11) { currentYear++; currentMonth=0; } else { currentMonth++; } }}>
          <i class="bi bi-chevron-right"></i>
        </button>
      </div>

      <div class="day-labels">
        {#each dayNames as d}<span>{d}</span>{/each}
      </div>

      <div class="days-grid">
        {#each calendarDays as cell}
          <button 
            type="button"
            class="day-cell"
            class:muted={!cell.isCurrent}
            class:selected={selectedDate && isSameDate(selectedDate, cell.date)}
            class:today={isSameDate(today, cell.date)}
            on:click={() => selectDay(cell.date)}
          >
            {cell.day}
          </button>
        {/each}
      </div>
    </div>
  {/if}
</div>

<style>
.datepicker-container { 
  position: relative; 
  width: 100%; 
  z-index: 10;
  overflow: visible; 
}

.datepicker-container.is-active { z-index: 1000; }

.input-glass-group {
  display: flex; 
  align-items: center; 
  border-radius: 16px;
  padding: 4px 18px; 
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

input {
  border: none;
  background: transparent;
  color: var(--text-main);
  font-weight: 600;
  width: 100%;
  outline: none;
  padding: 12px 0;
  font-size: 1rem;
}

.calendar-trigger { 
  border: none;
  background: transparent;
  color: var(--ruby-red); 
  font-size: 1.3rem;
  cursor: pointer;
  padding-left: 10px;
}

.calendar-dropdown {
  position: absolute;
  top: calc(100% + 12px);
  left: 0;
  width: 320px;
  padding: 20px;
  border-radius: 24px;
  z-index: 9999; 
  border: 1px solid var(--glass-border);
  background: var(--glass-bg);
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.nav-btn {
  border: none;
  background: var(--glass-border);
  width: 36px;
  height: 36px;
  border-radius: 12px;
  color: var(--ruby-red);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.selectors {
  display: flex;
  gap: 8px;
}

/* FIX: Establish relative positioning for the dropdown menus */
.selector-wrapper {
  position: relative;
}

.label-btn {
  border: none;
  background: var(--glass-border);
  color: var(--text-main);
  font-weight: 700;
  font-size: 0.85rem;
  padding: 8px 12px;
  border-radius: 10px;
  cursor: pointer;
  white-space: nowrap;
}

.custom-menu {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  width: 140px;
  max-height: 200px;
  overflow-y: auto;
  border-radius: 15px;
  z-index: 10005; 
  padding: 8px;
  margin-top: 8px;
  /* Added stronger background to prevent calendar bleed-through */
  background: rgba(30, 30, 30, 0.95); 
  border: 1px solid var(--glass-border);
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.custom-menu button {
  width: 100%;
  border: none;
  background: transparent;
  padding: 10px;
  font-size: 0.9rem;
  border-radius: 10px;
  color: white;
  font-weight: 600;
  cursor: pointer;
  text-align: center;
}

.custom-menu button:hover, .custom-menu button.active {
  background: var(--ruby-red);
  color: white;
}

.day-labels {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--ruby-red);
  opacity: 0.6;
  margin-bottom: 12px;
}

.days-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}

.day-cell {
  border: none;
  background: transparent;
  height: 40px;
  border-radius: 12px;
  font-size: 0.9rem;
  color: var(--text-main);
  cursor: pointer;
}

.day-cell.muted { opacity: 0.25; }

.day-cell.selected {
  background: var(--ruby-red) !important;
  color: #ffffff;
}

.day-cell.today {
  box-shadow: inset 0 0 0 2px var(--ruby-red);
  color: var(--ruby-red);
}

.years-scroll::-webkit-scrollbar { width: 4px; }
.years-scroll::-webkit-scrollbar-thumb {
  background: var(--ruby-red);
  border-radius: 10px;
}
</style>