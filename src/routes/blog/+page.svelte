<script lang="ts">
  import { base } from '$app/paths';

  const posts = [
    { href: '/blog/posts/post1', title: 'Introducing the Simple Date Calculator', description: 'An overview of this client-side utility for precise date manipulations, focusing on days between dates and day additions/subtractions while ensuring accuracy across calendar variations.' },
    { href: '/blog/posts/post2', title: 'The Logic Behind Calculating Days Between Dates', description: 'An exploration of the mathematical principles used to determine the exact number of days between two dates, accounting for leap years and differing month durations.' },
    { href: '/blog/posts/post3', title: 'Getting Started: Computing Date Differences', description: 'A straightforward guide to inputting dates and interpreting the results for days-between calculations.' },
    { href: '/blog/posts/post4', title: 'Mechanics of Adding Days to a Date', description: 'Details on how day additions navigate through months and years, maintaining calendar integrity.' },
    { href: '/blog/posts/post5', title: 'Subtracting Days: Backward Calendar Navigation', description: 'Insights into the process of subtracting days and correctly adjusting for prior months and years.' },
    { href: '/blog/posts/post6', title: 'Incorporating Leap Years in Date Arithmetic', description: 'Explanation of leap year detection rules and their role in ensuring reliable date calculations.' },
    { href: '/blog/posts/post7', title: 'Real-World Applications of Date Calculations', description: 'Examples of using date arithmetic for planning, tracking durations, and scheduling in various contexts.' }
  ];
</script>

<svelte:head>
  <title>Blog | Simple Date Calculator Insights</title>
  <meta name="description" content="Explore guides, explanations, and applications for using the client-side Simple Date Calculator." />
</svelte:head>

<div class="container fade-in blog-index">
  <header class="blog-header">
    <h1><i class="bi bi-calendar-event"></i> Blog: Simple Date Calculator Insights</h1>
    <p class="subtitle">
      In-depth articles and tips on date calculation techniques with a focus on accuracy and privacy. 
      Learn about the functional aspects of handling dates in a browser-based environment.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post}
      <a href="{base}{post.href}" class="card post-card">
        <div class="card-body">
          <h2 class="post-title">{post.title}</h2>
          <p class="post-description">{post.description}</p>
          <span class="read-more">Read Article &rarr;</span>
        </div>
      </a>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    padding-top: 2.5rem;
    padding-bottom: 6rem;
  }

  .blog-header {
    text-align: center;
    margin-bottom: 3.5rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid rgba(114, 20, 34, 0.15);
  }

  .blog-header h1 {
    font-size: 2.8rem;
    margin-bottom: 1.2rem;
    background: linear-gradient(135deg, var(--ruby-red), var(--ruby-accent));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .subtitle {
    font-size: 1.1rem;
    color: var(--text-main);
    opacity: 0.85;
    max-width: 720px;
    margin: 0 auto;
    line-height: 1.75;
  }
  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 1.75rem;
  }

  .post-card {
    text-decoration: none;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
    transition: transform 0.35s ease, box-shadow 0.35s ease;
  }

  .post-card:hover {
    transform: translateY(-8px);
  }

  .post-card .card-body {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 1.5rem;
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-bubbly);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
  }



  .post-title {
    font-size: 1.35rem;
    color: var(--ruby-accent);
    margin-bottom: 0.9rem;
    font-weight: 600;
    line-height: 1.35;
  }


  .post-description {
    color: var(--text-main);
    opacity: 0.88;
    flex-grow: 1;
    margin-bottom: 1.25rem;
    line-height: 1.65;
    font-size: 0.98rem;
  }

  .read-more {
    color: var(--ruby-accent);
    font-weight: 600;
    font-size: 0.95rem;
    align-self: flex-start;
    transition: transform 0.3s ease, color 0.25s ease;
  }



  .post-card:hover .read-more {
    color: var(--ruby-red);
    transform: translateX(8px);
  }
</style>