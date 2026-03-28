let dark = false;
function toggleTheme() {
  dark = !dark;
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  document.getElementById("theme-icon").src = dark
    ? "https://img.icons8.com/ios/50/moon-symbol.png"
    : "https://img.icons8.com/ios/50/sun--v1.png";
}

/* ── SEARCH ────────────────────────────────────── */
const searchData = [
  { title: "The Last Train Home", type: "Novel", id: "the-last-train" },
  {
    title: "Stories from the Margins",
    type: "Short Story Collection",
    id: "stories-margins",
  },
  {
    title: "Between the Lines: Essays on Reading & Writing",
    type: "Essay Collection",
    id: "between-lines",
  },
  {
    title: "Whispers in the Silence",
    type: "Short Story",
    id: "whispers-silence",
  },
  {
    title: "The Art of Belonging: Navigating Identity",
    type: "Essay",
    id: null,
  },
  {
    title: "Voices of Tomorrow: New Writers Anthology",
    type: "Anthology",
    id: null,
  },
  { title: "Character Development", type: "Skills", id: null },
  { title: "Literary Fiction", type: "Skills", id: null },
  { title: "Personal Essay", type: "Skills", id: null },
  { title: "National Book Award Finalist", type: "Awards", id: null },
];

function toggleSearch() {
  const overlay = document.getElementById("search-overlay");
  const isOpen = overlay.classList.contains("open");
  if (isOpen) {
    overlay.classList.remove("open");
  } else {
    overlay.classList.add("open");
    setTimeout(() => document.getElementById("search-input").focus(), 50);
  }
}

document.getElementById("search-overlay").addEventListener("click", (e) => {
  if (e.target === document.getElementById("search-overlay")) toggleSearch();
});

document.getElementById("search-input").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase().trim();
  const results = document.getElementById("search-results");
  if (!q) {
    results.innerHTML =
      '<div class="search-empty">Start typing to search writing samples and topics.</div>';
    return;
  }
  const matches = searchData.filter(
    (d) =>
      d.title.toLowerCase().includes(q) || d.type.toLowerCase().includes(q),
  );
  if (!matches.length) {
    results.innerHTML =
      '<div class="search-empty">No results found for "' +
      e.target.value +
      '".</div>';
    return;
  }
  results.innerHTML = matches
    .map(
      (m) => `
    <div class="search-result-item" onclick="${m.id ? `openModal('${m.id}');toggleSearch()` : "toggleSearch()"}">
      <span class="sr-type">${m.type}</span>
      <span class="sr-title">${m.title}</span>
    </div>
  `,
    )
    .join("");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.getElementById("search-overlay").classList.remove("open");
    document.getElementById("modal-overlay").classList.remove("open");
  }
});

/* ── FILTER ────────────────────────────────────── */
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll("#work-grid .work-item").forEach((item) => {
      if (filter === "all" || item.dataset.category === filter) {
        delete item.dataset.hidden;
        item.style.display = "";
      } else {
        item.style.display = "none";
      }
    });
  });
});

/* ── CASE STUDY ACCORDION ──────────────────────── */
function toggleCS(header) {
  const card = header.closest(".cs-card");
  card.classList.toggle("open");
}

/* ── MODAL ─────────────────────────────────────── */
const modalContent = {
  "api-guide": {
    type: "API Documentation",
    title: "Stripe Payments API Reference Guide",
    updated: "Last updated: January 2026",
    toc: [
      "Overview",
      "Authentication",
      "Endpoints",
      "Code Examples",
      "Error Handling",
    ],
    body: `
      <div class="modal-section" id="toc-overview">
        <h3>Overview</h3>
        <p>This reference covers the Stripe Payments API v3. It documents all available endpoints for processing payments, managing customers, handling refunds, and working with webhooks.</p>
        <p>Base URL: <code style="font-family:var(--mono);background:var(--bg3);padding:2px 6px;border-radius:3px;font-size:.82rem;">https://api.stripe.com/v1</code></p>
      </div>
      <div class="modal-section" id="toc-authentication">
        <h3>Authentication</h3>
        <p>All API requests must include your secret key in the Authorization header using Bearer token format. Test keys begin with <code style="font-family:var(--mono);background:var(--bg3);padding:2px 6px;border-radius:3px;font-size:.82rem;">sk_test_</code>.</p>
        <div class="code-block">
          <div class="code-block-header">
            <span class="code-block-lang">bash</span>
            <button class="copy-btn" onclick="copyCode(this)">
              <img src="https://img.icons8.com/ios/50/copy.png" alt="copy" style="filter:var(--icon-filter);" />
              Copy
            </button>
          </div>
          <pre>curl https://api.stripe.com/v1/charges \
  -H "Authorization: Bearer sk_test_4eC39Hq..."</pre>
        </div>
      </div>
      <div class="modal-section" id="toc-endpoints">
        <h3>Endpoints</h3>
        <p><strong style="color:var(--primary);">POST /charges</strong> — Create a new charge. Requires amount (integer, in cents), currency, and payment method.</p>
        <p><strong style="color:var(--primary);">GET /charges/:id</strong> — Retrieve a charge by its unique identifier. Returns full charge object.</p>
        <p><strong style="color:var(--primary);">POST /refunds</strong> — Create a refund. Requires charge ID. Optionally specify partial amount.</p>
      </div>
      <div class="modal-section" id="toc-code-examples">
        <h3>Code Examples</h3>
        <div class="code-block">
          <div class="code-block-header">
            <span class="code-block-lang">javascript</span>
            <button class="copy-btn" onclick="copyCode(this)">
              <img src="https://img.icons8.com/ios/50/copy.png" alt="copy" style="filter:var(--icon-filter);" />
              Copy
            </button>
          </div>
          <pre>const stripe = require('stripe')('sk_test_...');

const charge = await stripe.charges.create({
  amount: 2000,
  currency: 'usd',
  source: 'tok_visa',
  description: 'My First Test Charge',
});</pre>
        </div>
      </div>
      <div class="modal-section" id="toc-error-handling">
        <h3>Error Handling</h3>
        <p>The API uses standard HTTP response codes. Errors return a JSON object with a <code style="font-family:var(--mono);background:var(--bg3);padding:2px 6px;border-radius:3px;font-size:.82rem;">type</code>, <code style="font-family:var(--mono);background:var(--bg3);padding:2px 6px;border-radius:3px;font-size:.82rem;">code</code>, and <code style="font-family:var(--mono);background:var(--bg3);padding:2px 6px;border-radius:3px;font-size:.82rem;">message</code>.</p>
        <p>Common error codes: <strong>card_declined</strong>, <strong>insufficient_funds</strong>, <strong>invalid_cvc</strong>, <strong>expired_card</strong>.</p>
      </div>
    `,
  },
  onboarding: {
    type: "User Guide",
    title: "Developer Onboarding: Zero to First API Call",
    updated: "Last updated: December 2025",
    toc: [
      "Introduction",
      "Prerequisites",
      "Step 1: Create Account",
      "Step 2: Get API Keys",
      "Step 3: First Request",
    ],
    body: `
      <div class="modal-section" id="toc-introduction">
        <h3>Introduction</h3>
        <p>This guide walks you through getting your first successful API call in under 30 minutes. You do not need any prior experience with this platform — just a working development environment.</p>
      </div>
      <div class="modal-section" id="toc-prerequisites">
        <h3>Prerequisites</h3>
        <p>Before you start, confirm you have: Node.js 18+ installed, a package manager (npm or yarn), and a terminal application.</p>
      </div>
      <div class="modal-section" id="toc-step-1-create-account">
        <h3>Step 1: Create Account</h3>
        <p>Navigate to the developer console and register. Confirm your email. You will be issued a sandbox environment automatically on first login.</p>
      </div>
      <div class="modal-section" id="toc-step-2-get-api-keys">
        <h3>Step 2: Get API Keys</h3>
        <p>In your dashboard, navigate to Settings → API Keys. Generate a new key pair. Store your secret key securely — it will only be shown once.</p>
        <div class="code-block">
          <div class="code-block-header">
            <span class="code-block-lang">bash</span>
            <button class="copy-btn" onclick="copyCode(this)">
              <img src="https://img.icons8.com/ios/50/copy.png" alt="copy" style="filter:var(--icon-filter);" />
              Copy
            </button>
          </div>
          <pre>export API_KEY="your_secret_key_here"</pre>
        </div>
      </div>
      <div class="modal-section" id="toc-step-3-first-request">
        <h3>Step 3: Your First Request</h3>
        <p>Run the following command to confirm your credentials are valid and your connection is working:</p>
        <div class="code-block">
          <div class="code-block-header">
            <span class="code-block-lang">bash</span>
            <button class="copy-btn" onclick="copyCode(this)">
              <img src="https://img.icons8.com/ios/50/copy.png" alt="copy" style="filter:var(--icon-filter);" />
              Copy
            </button>
          </div>
          <pre>curl -X GET https://api.example.com/v1/ping \
  -H "Authorization: Bearer $API_KEY"

# Expected response:
# { "status": "ok", "authenticated": true }</pre>
        </div>
      </div>
    `,
  },
  webhooks: {
    type: "Technical Blog",
    title: "Understanding Webhooks: A Practical Guide",
    updated: "Last updated: November 2025",
    toc: [
      "What Are Webhooks",
      "Webhook vs Polling",
      "Setting Up a Receiver",
      "Validating Signatures",
      "Handling Retries",
    ],
    body: `
      <div class="modal-section" id="toc-what-are-webhooks">
        <h3>What Are Webhooks</h3>
        <p>A webhook is an HTTP callback — an event notification sent from one service to another. When something happens in service A, it sends a POST request to a URL you control in service B. No polling needed.</p>
      </div>
      <div class="modal-section" id="toc-webhook-vs-polling">
        <h3>Webhook vs Polling</h3>
        <p>Polling means repeatedly asking "did anything change?" every N seconds. Webhooks flip this model — you register a URL and the service calls you when something changes. Webhooks are more efficient and faster for real-time workflows.</p>
      </div>
      <div class="modal-section" id="toc-setting-up-a-receiver">
        <h3>Setting Up a Receiver</h3>
        <div class="code-block">
          <div class="code-block-header">
            <span class="code-block-lang">javascript (Node.js / Express)</span>
            <button class="copy-btn" onclick="copyCode(this)">
              <img src="https://img.icons8.com/ios/50/copy.png" alt="copy" style="filter:var(--icon-filter);" />
              Copy
            </button>
          </div>
          <pre>const express = require('express');
const app = express();
app.use(express.raw({ type: 'application/json' }));

app.post('/webhook', (req, res) => {
  const event = JSON.parse(req.body);
  console.log('Event received:', event.type);
  res.sendStatus(200);
});

app.listen(3000);</pre>
        </div>
      </div>
      <div class="modal-section" id="toc-validating-signatures">
        <h3>Validating Signatures</h3>
        <p>Always verify that webhook payloads came from the expected source. Most platforms sign payloads using HMAC-SHA256. Compare the signature in the header against your own computed hash using your webhook secret.</p>
      </div>
      <div class="modal-section" id="toc-handling-retries">
        <h3>Handling Retries</h3>
        <p>Webhook deliveries are not guaranteed. Platforms will retry failed deliveries (non-2xx responses) on an exponential backoff schedule. Design your receiver to be idempotent — processing the same event twice should produce the same result.</p>
      </div>
    `,
  },
  graphql: {
    type: "Technical Blog",
    title: "REST vs GraphQL: Which API Style Is Right for You?",
    updated: "Last updated: October 2025",
    toc: [
      "Overview",
      "REST Architecture",
      "GraphQL Architecture",
      "When to Use Each",
      "Decision Framework",
    ],
    body: `
      <div class="modal-section" id="toc-overview">
        <h3>Overview</h3>
        <p>REST and GraphQL are both valid API paradigms but serve different needs. This article compares them on data fetching, flexibility, tooling, and team fit — with a practical decision framework at the end.</p>
      </div>
      <div class="modal-section" id="toc-rest-architecture">
        <h3>REST Architecture</h3>
        <p>REST uses fixed endpoints for each resource. A GET /users/:id returns the full user object. A GET /posts returns all posts. Data shape is determined by the server. Works well for simple, predictable data models.</p>
      </div>
      <div class="modal-section" id="toc-graphql-architecture">
        <h3>GraphQL Architecture</h3>
        <p>GraphQL uses a single endpoint. The client specifies exactly what data it needs in the query. This eliminates over-fetching and under-fetching but adds complexity to the query layer.</p>
        <div class="code-block">
          <div class="code-block-header">
            <span class="code-block-lang">graphql</span>
            <button class="copy-btn" onclick="copyCode(this)">
              <img src="https://img.icons8.com/ios/50/copy.png" alt="copy" style="filter:var(--icon-filter);" />
              Copy
            </button>
          </div>
          <pre>query {
  user(id: "123") {
    name
    email
    posts {
      title
      publishedAt
    }
  }
}</pre>
        </div>
      </div>
      <div class="modal-section" id="toc-when-to-use-each">
        <h3>When to Use Each</h3>
        <p><strong style="color:var(--primary);">Use REST when:</strong> your data model is simple, your clients are uniform, or you need broad tooling support and caching at the HTTP layer.</p>
        <p><strong style="color:var(--primary);">Use GraphQL when:</strong> you have multiple clients with different data needs (mobile vs web), complex nested data, or you want to reduce round trips.</p>
      </div>
      <div class="modal-section" id="toc-decision-framework">
        <h3>Decision Framework</h3>
        <p>Start with REST. Move to GraphQL if you hit consistent over/under-fetching problems, have multiple heterogeneous clients, or need real-time subscriptions. Do not adopt GraphQL because it seems modern — adopt it because it solves a specific problem you have.</p>
      </div>
    `,
  },
};

function openModal(id) {
  const data = modalContent[id];
  if (!data) return;
  const overlay = document.getElementById("modal-overlay");
  const body = document.getElementById("modal-body");
  const toc = document.getElementById("modal-toc");
  body.innerHTML = `
    <span class="modal-badge">${data.type}</span>
    <h2 class="modal-title">${data.title}</h2>
    <div class="modal-updated mono">${data.updated}</div>
    ${data.body}
  `;
  toc.innerHTML = `
    <div class="modal-toc-title">Contents</div>
    ${data.toc.map((item, i) => `<a href="#toc-${item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}">${item}</a>`).join("")}
  `;
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

document.getElementById("modal-overlay").addEventListener("click", (e) => {
  if (e.target === document.getElementById("modal-overlay")) closeModal();
});

/* ── COPY CODE ─────────────────────────────────── */
function copyCode(btn) {
  const pre = btn.closest(".code-block").querySelector("pre");
  navigator.clipboard.writeText(pre.textContent).then(() => {
    const orig = btn.innerHTML;
    btn.innerHTML =
      '<img src="https://img.icons8.com/ios/50/checked--v1.png" alt="ok" style="width:12px;height:12px;filter:var(--icon-filter);" /> Copied';
    setTimeout(() => {
      btn.innerHTML = orig;
    }, 1800);
  });
}

/* ── SCROLL ANIMATIONS ─────────────────────────── */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.08 },
);

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

/* ── HEADER SHADOW ON SCROLL ────────────────────── */
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  if (window.scrollY > 10) {
    header.style.boxShadow = "0 1px 12px rgba(0,0,0,.08)";
  } else {
    header.style.boxShadow = "none";
  }
});
