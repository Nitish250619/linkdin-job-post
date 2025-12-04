// ../data/reactPosts.js
const reactPosts = [
  {
    id: 1,
    title: "Do you know why React Fiber keeps your UI responsive under load?",
    tags: ["fiber", "reconciliation", "priorities"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🚀 React Fiber breaks work into small units and assigns priorities so rendering can be interrupted and resumed. Reconciliation compares element trees using keys and types, reusing nodes to preserve state. In concurrent rendering, the scheduler can preempt low priority updates in favor of urgent ones such as typing, keeping the UI responsive. Understanding the render phase where React computes the next tree versus the commit phase where mutations are applied explains deferrals, batching, and why heavy render logic or bad keys can negate performance benefits.",
    key_takeaways: [
      "Fiber enables interruptible rendering and prioritization",
      "Render computes changes; commit applies DOM mutations",
      "Stable keys preserve state and reduce unnecessary mounts",
    ],
    interview_questions: [
      "How does Fiber improve responsiveness compared to legacy stacks",
      "Differentiate render versus commit phases and side effects",
      "How can incorrect keys harm reconciliation and state preservation",
    ],
    cta: "Share a performance fix where understanding Fiber reduced input lag noticeably.",
    hashtags: ["#ReactJS", "#Fiber", "#Frontend", "#Performance", "#React18"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 2,
    title:
      "Have you separated urgent from non urgent updates with startTransition and useTransition?",
    tags: ["concurrent", "useTransition", "startTransition", "scheduling"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "⚡ Concurrent rendering separates urgent updates like typing and clicks from non urgent recomputations such as filters. startTransition marks updates as interruptible, keeping input snappy, while useTransition exposes pending state for fallbacks like skeletons. Design idempotent computations that tolerate restarts, stabilize references, and cache expensive derived data. Transitions do not guarantee completion order and can be interrupted; structure flows to avoid flicker and stale UI.",
    key_takeaways: [
      "Transitions yield to urgent interactions for responsiveness",
      "useTransition provides pending state to drive fallbacks",
      "Idempotent computations prevent flicker when transitions restart",
    ],
    interview_questions: [
      "What problems does concurrent rendering solve in complex UIs",
      "How would you split urgent versus non urgent updates in a search UI",
      "What pitfalls occur when transitions are restarted mid render",
    ],
    cta: "Describe a typeahead design using startTransition that stayed responsive under load.",
    hashtags: [
      "#ReactJS",
      "#ConcurrentRendering",
      "#UX",
      "#Performance",
      "#React18",
    ],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 3,
    title:
      "What nobody tells you about Suspense boundaries and error handling in data fetching",
    tags: ["suspense", "data-fetching", "fallbacks", "error-boundaries"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🔎 Suspense defers rendering until data is ready and shows a fallback in the meantime. Place boundaries close to slow components for granular loading states. Pair Suspense with Error Boundaries so pending and failure paths are distinct and predictable. In React 18, streaming SSR works with Suspense to progressively flush HTML and hydrate in chunks, improving perceived performance. Design resource ownership, prefetch strategies, and fallback hierarchies to avoid blank screens and minimize layout shifts.",
    key_takeaways: [
      "Place Suspense boundaries near slow components for precise fallbacks",
      "Use Error Boundaries alongside Suspense to handle failures cleanly",
      "Streaming SSR and Suspense improve perceived performance for large pages",
    ],
    interview_questions: [
      "How do you decide where to place Suspense boundaries",
      "What differentiates pending fallbacks from error handling flows",
      "How does Suspense interact with streaming SSR in practice",
    ],
    cta: "Share your boundary layout for dashboards with multiple asynchronous widgets.",
    hashtags: ["#ReactJS", "#Suspense", "#SSR", "#Frontend", "#UX"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 4,
    title:
      "Have you moved non interactive UI to React Server Components safely?",
    tags: ["server-components", "rsc", "serialization", "interop"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "📦 React Server Components render on the server and stream lightweight payloads to the client, reducing shipped JavaScript for non interactive UI. Server components cannot use client only hooks such as useState or useEffect and must adhere to serialization constraints. Client Components handle interactivity and are imported explicitly. Design props that serialize cleanly, plan boundary placement, and avoid hydration mismatches. The payoff is smaller bundles, simpler data access on the server, and faster initial display.",
    key_takeaways: [
      "RSC reduces client JS by rendering non interactive UI on the server",
      "Server components cannot use client hooks; respect boundaries explicitly",
      "Design serialization friendly props for safe server client interop",
    ],
    interview_questions: [
      "What constraints apply to Server Components versus Client Components",
      "How do RSCs impact bundle size and hydration complexity",
      "Describe a pattern that shares UI across server and client layers",
    ],
    cta: "Share a real win from moving static UI to server components to cut the JS payload.",
    hashtags: [
      "#ReactJS",
      "#ServerComponents",
      "#Performance",
      "#SSR",
      "#Architecture",
    ],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 5,
    title:
      "Before your next release, align hydration with streaming SSR and selective islands",
    tags: ["ssr", "streaming", "hydration", "islands"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🌊 Streaming SSR progressively flushes HTML and hydrates parts as they arrive, improving time to usable content. Selective hydration prioritizes interactive islands based on user interaction and resource readiness, avoiding blocking on less critical pieces. Prevent hydration mismatches by ensuring consistent data, locales, and markup between server and client. Segment pages into islands for parallelization and instrument hydration times and interactivity metrics to validate gains.",
    key_takeaways: [
      "Streaming SSR improves perceived performance via progressive HTML flush",
      "Selective hydration focuses on important islands first",
      "Prevent mismatches with consistent seeds and deterministic markup",
    ],
    interview_questions: [
      "What causes hydration mismatches and how do you prevent them",
      "How do you prioritize which islands hydrate first",
      "Compare CSR only to SSR and streaming SSR with trade offs",
    ],
    cta: "Describe a migration to streaming SSR that improved interactivity without regressions.",
    hashtags: ["#ReactJS", "#SSR", "#Hydration", "#Performance", "#Frontend"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 6,
    title:
      "Have you fixed state loss from bad keys? Keying strategies that preserve UI",
    tags: ["keys", "lists", "state-preservation"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🧷 Keys identify list items for React’s diffing. Stable, unique keys preserve component state across reorders. Using indices or unstable keys triggers remounts and lost inputs or focus. Keys also affect reconciliation when swapping siblings; different keys force remount, same keys reuse nodes. Design keys with durable IDs, keep key scopes minimal, and exploit controlled remounting intentionally when flows need reset.",
    key_takeaways: [
      "Stable unique keys preserve state through reorders",
      "Index keys cause remounts and subtle UX bugs",
      "Use keys intentionally to force or avoid remounting",
    ],
    interview_questions: [
      "Why do index keys break reordering lists",
      "How do keys interact with sibling swaps and state reuse",
      "When would you force a remount using a new key",
    ],
    cta: "Share a keying fix that stopped lost input state in reordering lists.",
    hashtags: ["#ReactJS", "#Keys", "#Lists", "#Frontend", "#BestPractices"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 7,
    title:
      "Do you memoize with purpose? React.memo, useMemo, and useCallback without placebo",
    tags: ["memoization", "react-memo", "useMemo", "useCallback"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🎛️ Memoization has overhead and can hurt performance when misapplied. React.memo skips re renders when props are shallow equal, useMemo caches derived values, and useCallback memoizes functions. Focus on large subtrees and expensive derivations. Stabilize prop identities such as handlers and derived data to avoid churn. Dependency arrays must be correct; stale memoization causes bugs and unnecessary renders. Validate results with the Profiler instead of intuition.",
    key_takeaways: [
      "Memoization has a cost; apply it to expensive subtrees or computations",
      "Stabilize prop identities to unlock React.memo benefits",
      "Validate with Profiler to avoid placebo optimizations",
    ],
    interview_questions: [
      "When does React.memo produce negative ROI",
      "How do you choose dependency arrays for useMemo and useCallback",
      "Describe a profiler driven memoization win in a real app",
    ],
    cta: "Post a measured case where memoization reduced commit time significantly.",
    hashtags: [
      "#ReactJS",
      "#Performance",
      "#Memoization",
      "#Frontend",
      "#Profiler",
    ],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 8,
    title:
      "Have you picked the right effect timing? useEffect versus useLayoutEffect",
    tags: ["useEffect", "useLayoutEffect", "effects", "cleanup"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🧭 useEffect runs after paint and is ideal for side effects that should not block layout. useLayoutEffect runs synchronously after DOM mutations but before paint, which is useful for measurements and layout writes but can block rendering if overused. Always return cleanups to avoid leaks and ensure dependency arrays represent true inputs. Under StrictMode, React replays effects in development to surface non idempotent logic. Design effects to run twice safely and clean up consistently.",
    key_takeaways: [
      "useEffect is for post paint effects; useLayoutEffect is for pre paint measurements",
      "Dependency arrays must reflect external inputs accurately",
      "StrictMode double invocation demands idempotent effects and cleanups",
    ],
    interview_questions: [
      "When do you prefer useLayoutEffect over useEffect",
      "How do you avoid stale closure issues in effects",
      "What cleanup strategies prevent resource leaks across mounts",
    ],
    cta: "Share a bug fixed by moving layout sensitive code to useLayoutEffect with reliable cleanup.",
    hashtags: [
      "#ReactJS",
      "#Hooks",
      "#useEffect",
      "#Performance",
      "#StrictMode",
    ],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 9,
    title:
      "Do you broadcast state wisely? useReducer and Context without render storms",
    tags: ["state", "useReducer", "context", "performance"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🧠 Use local state for component specific data and useReducer for complex transitions with pure reducers and explicit actions. Context shares values across trees but re renders all consumers when the value changes. Memoize provider values, split contexts by concern, and build selectors or custom hooks to minimize derived re renders. Plan ownership so unrelated changes do not propagate widely.",
    key_takeaways: [
      "Reducers excel at complex deterministic transitions",
      "Context can cause widespread re renders; memoize and split",
      "Selectors minimize updates by scoping derived values",
    ],
    interview_questions: [
      "When would you replace local state with useReducer in a component",
      "How do you avoid context triggered render storms",
      "What is your approach to state ownership in large React apps",
    ],
    cta: "Describe how splitting a context improved performance and readability in a large tree.",
    hashtags: [
      "#ReactJS",
      "#StateManagement",
      "#Context",
      "#Frontend",
      "#Architecture",
    ],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 10,
    title:
      "Have you designed custom hooks with real contracts and predictable effects?",
    tags: ["custom-hooks", "reuse", "invariants", "dependencies"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🧩 Custom hooks encapsulate logic and side effects into reusable units. Define clear inputs and outputs, enforce invariants such as required options, and reflect external values faithfully in dependency arrays. Prefer returning derived values and callbacks over exposing mutable refs unless necessary. Document timing guarantees and cleanup behavior. Test hooks for correctness under different effect timings and transitions.",
    key_takeaways: [
      "Custom hooks are reusable logic units with clear contracts",
      "Dependency arrays must represent external inputs accurately",
      "Test hooks for effect timing and cleanup correctness",
    ],
    interview_questions: [
      "How do you design a hook with predictable side effects and cleanup",
      "What makes a hook API stable and reusable across features",
      "How do you test hooks for timing sensitivities under concurrency",
    ],
    cta: "Share a custom hook that eliminated duplicated logic across multiple views.",
    hashtags: ["#ReactJS", "#Hooks", "#Architecture", "#Frontend", "#Testing"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 11,
    title:
      "Have you balanced forms for performance? Controlled versus uncontrolled inputs",
    tags: ["forms", "controlled", "uncontrolled", "performance"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🖊️ Controlled inputs store value in state and update on change events, enabling validation and consistent UI. Uncontrolled inputs rely on the DOM for state using defaultValue and refs, which can be lighter under heavy typing. Mix strategies: uncontrolled for raw typing performance, controlled at boundaries for validation and submission. Debounce expensive validations, stabilize handlers, and manage focus. Avoid re rendering on each keypress when not necessary.",
    key_takeaways: [
      "Controlled means full control; uncontrolled improves raw typing performance",
      "Debounce validations and avoid heavy work per keystroke",
      "Balance UX needs with rendering costs under interaction",
    ],
    interview_questions: [
      "When do uncontrolled inputs outperform controlled ones",
      "How do you structure validation without hurting input latency",
      "Which strategies improve perceived performance in complex forms",
    ],
    cta: "Post your pattern combining uncontrolled typing with controlled validation boundaries.",
    hashtags: ["#ReactJS", "#Forms", "#UX", "#Frontend", "#Performance"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 12,
    title:
      "Do you expose the right imperative APIs? useRef, forwardRef, and useImperativeHandle",
    tags: ["refs", "forwardRef", "useImperativeHandle", "imperative"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🎮 useRef stores mutable values that persist across renders without causing re renders which is ideal for timers, previous values, and DOM nodes. forwardRef passes refs through component boundaries, while useImperativeHandle exposes a deliberate imperative API to parents such as focus or reset without leaking internals. Use refs judiciously, defining narrow handles that stabilize interactions while preserving component encapsulation.",
    key_takeaways: [
      "Refs persist values without triggering renders for non visual state",
      "Imperative handles provide controlled APIs across boundaries",
      "Prefer narrow stable handles to preserve encapsulation and predictability",
    ],
    interview_questions: [
      "When do refs beat state for storing values safely",
      "How do you design a constrained imperative handle API",
      "What risks arise from overusing refs in complex components",
    ],
    cta: "Share a component API built with useImperativeHandle that improved parent control cleanly.",
    hashtags: ["#ReactJS", "#Refs", "#Frontend", "#Architecture", "#Hooks"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 13,
    title: "What nobody tells you about Error Boundaries and recovery UX",
    tags: ["error-boundaries", "fallback", "recovery"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🛑 Error Boundaries catch exceptions during render, lifecycle, and constructors of children, replacing them with fallback UI. They do not catch errors in event handlers or async code which require separate handling. Place boundaries around risky areas such as dynamic widgets or third party code, provide recovery UI, and log errors with context to observability systems. Choose boundary granularity that reveals signal without fragmenting user experience.",
    key_takeaways: [
      "Boundaries catch render and lifecycle errors, not events or async",
      "Place boundaries around risky subtrees and provide meaningful fallbacks",
      "Integrate recovery mechanisms and telemetry for quick diagnosis",
    ],
    interview_questions: [
      "What errors escape Error Boundaries and how do you handle them",
      "How do you choose boundary granularity in complex pages",
      "What is your error logging pattern with boundaries and recovery",
    ],
    cta: "Share a boundary design that improved reliability without hiding useful signal.",
    hashtags: ["#ReactJS", "#ErrorHandling", "#Frontend", "#Reliability"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 14,
    title:
      "Have you audited effects under StrictMode? Double invocations and idempotency",
    tags: ["strictmode", "effects", "auditing"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🔦 StrictMode in development intentionally replays certain lifecycles and effects to surface impure logic and missing cleanups. This audit helps find unsafe side effects and resource leaks. Ensure effects can run twice without breaking, return cleanups consistently, and encode dependency arrays to reflect true external inputs. Distinguish development behavior from production and build tests aligned with StrictMode semantics.",
    key_takeaways: [
      "StrictMode replays effects to expose non idempotent logic",
      "Always provide cleanups for side effects across mounts",
      "Treat StrictMode as a dev harness, not a runtime change",
    ],
    interview_questions: [
      "Why does StrictMode cause double invocation of effects in development",
      "How do you write idempotent effects and cleanups",
      "What tests ensure effects clean up correctly under concurrency",
    ],
    cta: "Share a bug discovered via StrictMode replay and how you hardened the effect.",
    hashtags: ["#ReactJS", "#StrictMode", "#Hooks", "#Frontend", "#Testing"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 15,
    title:
      "Do you rely on automatic batching correctly across async boundaries",
    tags: ["batching", "react18", "async", "updates"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🧪 React 18 introduced automatic batching for state updates across async boundaries such as timeouts and promises which reduces unnecessary renders. Previously, updates outside event handlers often flushed separately. Leverage batching to improve performance while tracking ordering and dependencies. Avoid mixing unrelated state updates that complicate mental models and use transitions to separate urgent from non urgent updates.",
    key_takeaways: [
      "React 18 batches updates across async contexts by default",
      "Batching reduces renders but requires deliberate update grouping",
      "Combine batching with transitions for responsive UIs",
    ],
    interview_questions: [
      "How did batching change from earlier versions to React 18",
      "When do you avoid batching or separate updates intentionally",
      "How do batching and transitions interact under concurrency",
    ],
    cta: "Share a case where automatic batching cut renders in a complex async workflow.",
    hashtags: ["#ReactJS", "#React18", "#Performance", "#Frontend", "#Async"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 16,
    title: "Have you virtualized large lists to remove jank",
    tags: ["virtualization", "lists", "performance"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🪟 Virtualization renders only visible items and placeholders for others, massively reducing DOM nodes and reconciliation work. Handle dynamic heights carefully, tune overscan for smooth scroll, and memoize item renderers. Measure interactivity metrics and avoid layout patterns that cause thrash. Combine with Suspense and transitions so interactions stay smooth while data arrives.",
    key_takeaways: [
      "Render only visible items to cut DOM and reconciliation costs",
      "Tune overscan and handle dynamic heights to avoid layout thrash",
      "Measure interactivity and validate virtualization impact",
    ],
    interview_questions: [
      "What problems arise with variable row heights in virtualized lists",
      "How do you keep lists responsive during data fetches and transitions",
      "Which metrics validate virtualization benefits in production",
    ],
    cta: "Describe your virtualization strategy for a massive table and the metrics you tracked.",
    hashtags: ["#ReactJS", "#Performance", "#Lists", "#Frontend", "#UX"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 17,
    title: "Do you guard against stale closures in hooks",
    tags: ["stale-closures", "hooks", "dependencies"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🧠 Hooks capture variables at render time. If effects or callbacks reference outdated values due to missing dependencies, logic runs with old state or props. Treat dependency arrays as contracts. Use functional state updates where possible and refs for non reactive data that should not trigger renders. Design hooks to accept explicit inputs instead of reaching into captured globals for consistent testable behavior.",
    key_takeaways: [
      "Dependency arrays must include all external values used",
      "Functional updates avoid brittle dependencies in setState flows",
      "Refs store non reactive values safely without re rendering",
    ],
    interview_questions: [
      "What is a stale closure and how do you detect it",
      "How do refs help avoid unnecessary re renders",
      "Provide a reliable pattern for effect dependencies under concurrency",
    ],
    cta: "Share a refactor that eliminated a stale closure causing intermittent bugs.",
    hashtags: [
      "#ReactJS",
      "#Hooks",
      "#Frontend",
      "#BestPractices",
      "#Reliability",
    ],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 18,
    title:
      "Have you placed split points with React.lazy and handled chunk failures gracefully",
    tags: ["code-splitting", "react-lazy", "suspense", "chunks"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "📦 React.lazy loads components on demand and works with Suspense fallbacks to keep the UI responsive while chunks download. Place split points at route or feature boundaries, preload critical paths, and handle chunk load errors by retrying or degrading gracefully. Measure bundle impacts, ensure caching strategies work, and design fallbacks that avoid layout shifts.",
    key_takeaways: [
      "Split by routes or features and provide meaningful fallbacks",
      "Handle chunk load failures with retries or graceful degradation",
      "Measure real startup and navigation improvements from splitting",
    ],
    interview_questions: [
      "Where would you place code splitting boundaries in a large app",
      "How do you recover from chunk load errors without breaking UX",
      "Which metrics prove improved startup time and navigation",
    ],
    cta: "Share your split strategy tied to actual user journeys and caching results.",
    hashtags: [
      "#ReactJS",
      "#CodeSplitting",
      "#Suspense",
      "#Frontend",
      "#Performance",
    ],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 19,
    title: "Do you measure renders correctly with the Profiler",
    tags: ["profiler", "renders", "performance", "measurement"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🧪 The Profiler identifies expensive renders and long commits. Profile user interactions, isolate hot components, and validate memoization or virtualization against real workloads. Correlate render counts with props or state changes and confirm improvements that move user facing metrics. Avoid micro optimizations that do not change interactivity or commit times.",
    key_takeaways: [
      "Measure before optimizing and use Profiler to find hot paths",
      "Correlate renders with prop or state changes to locate churn",
      "Validate optimizations against realistic user interactions",
    ],
    interview_questions: [
      "How do you use Profiler to justify memoization or splitting",
      "What is a common false positive during profiling sessions",
      "How do you connect profiler results to UX metrics like interactivity",
    ],
    cta: "Share a profiler session where you eliminated a render bottleneck measurably.",
    hashtags: [
      "#ReactJS",
      "#Profiler",
      "#Performance",
      "#Frontend",
      "#Measurement",
    ],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 20,
    title:
      "Have you used portals to fix modals, focus management, and bubbling issues",
    tags: ["portals", "modals", "focus", "events"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🪟 Portals render children into a different DOM subtree while preserving React’s event bubbling. Use portals for modals and overlays with focus traps, focus restoration on close, and predictable keyboard navigation. Guard scrolling and backdrop interactions across z index layers, ensure accessibility labels, and preserve consistent event behavior.",
    key_takeaways: [
      "Portals preserve React event bubbling across DOM boundaries",
      "Manage focus actively for modals and ensure restoration",
      "Design keyboard and backdrop interactions deliberately",
    ],
    interview_questions: [
      "How does event bubbling behave with portals in React",
      "What is a robust focus trap strategy for modals",
      "How do you avoid scroll and overlay conflicts across layers",
    ],
    cta: "Describe a modal portal pattern with predictable focus and event behavior.",
    hashtags: ["#ReactJS", "#Portals", "#Accessibility", "#Frontend", "#UX"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 21,
    title:
      "Do you prevent hydration mismatches with useId and deterministic markup",
    tags: ["hydration", "useId", "mismatch", "ssr"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🧩 Hydration mismatches happen when server rendered HTML does not match client rendered markup. Causes include random IDs, locale or time differences, and branching on client only state. useId generates deterministic IDs that align across server and client. Seed data consistently, avoid client only branches during the initial render, and move non deterministic logic to effects. Build SSR boundaries with clear rules for server versus client rendering to prevent costly re hydration.",
    key_takeaways: [
      "useId produces consistent IDs across SSR and CSR",
      "Seed data and avoid client only branches on first render",
      "Move non deterministic logic to effects post hydration",
    ],
    interview_questions: [
      "What triggers hydration mismatches and how do you debug them",
      "How does useId help maintain SSR compatibility",
      "How do you fix mismatches efficiently without degrading UX",
    ],
    cta: "Share a mismatch you fixed with deterministic IDs and consistent data seeds.",
    hashtags: ["#ReactJS", "#SSR", "#Hydration", "#Frontend", "#Reliability"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 22,
    title:
      "Have you minimized context churn with provider memoization and selectors",
    tags: ["context", "memoization", "selectors", "performance"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🧠 Context updates re render all consumers by default. Memoize provider values and split context by concern to reduce blast radius. Create selectors or custom hooks that compute derived values locally rather than broadcasting changes. Stabilize identities of provider values to avoid unnecessary re renders throughout the tree.",
    key_takeaways: [
      "Memoize provider values and split contexts for precision",
      "Selectors minimize updates by scoping derived values",
      "Stabilize identities to avoid shallow change churn",
    ],
    interview_questions: [
      "Why can context be a performance footgun in large trees",
      "How do you minimize re renders with context and selectors",
      "What patterns scale context usage in big applications",
    ],
    cta: "Share an example where splitting context improved render performance dramatically.",
    hashtags: [
      "#ReactJS",
      "#Context",
      "#Performance",
      "#Frontend",
      "#Architecture",
    ],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 23,
    title: "Do you keep typeahead responsive with useDeferredValue",
    tags: ["useDeferredValue", "typeahead", "filters", "concurrency"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "⌛ useDeferredValue lets you derive a deferred version of input so typing remains urgent while expensive updates such as filtering large lists are deferred. Pair deferred values with Suspense fallbacks and memoized computations. Signal pending states clearly to avoid stale UI confusion and design flows that tolerate deferred updates gracefully.",
    key_takeaways: [
      "Defer expensive derivations while keeping input snappy",
      "Use pending indicators to prevent stale UI confusion",
      "Combine with memoization and Suspense for smooth experience",
    ],
    interview_questions: [
      "When is useDeferredValue preferable to transitions",
      "How do you prevent stale display with deferred data",
      "Describe a responsive typeahead design using deferred values",
    ],
    cta: "Share your typeahead pattern using useDeferredValue with clear pending UI.",
    hashtags: [
      "#ReactJS",
      "#ConcurrentRendering",
      "#UX",
      "#Frontend",
      "#Performance",
    ],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 24,
    title:
      "Have you aligned React’s synthetic events with priorities and batching",
    tags: ["events", "synthetic", "priorities", "batching"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🎯 React’s synthetic events normalize behavior across browsers and integrate with the scheduler’s priorities. Automatic batching in React 18 reduces render churn across async boundaries. Avoid long running handlers, stabilize handler identities, and design interactions that yield to urgent updates. Ensure cleanup and predictable behavior when events trigger state changes.",
    key_takeaways: [
      "Synthetic events normalize behavior and integrate with priorities",
      "Automatic batching reduces renders for grouped updates",
      "Avoid heavy synchronous work inside event handlers",
    ],
    interview_questions: [
      "How has batching changed in React 18 for events and async",
      "Why are stable handler identities important in large components",
      "When do you offload work to transitions or deferred values",
    ],
    cta: "Share an event pattern that maintained responsiveness under heavy work.",
    hashtags: ["#ReactJS", "#Events", "#Batching", "#Frontend", "#React18"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 25,
    title: "Do you avoid derived state traps and keep a single source of truth",
    tags: ["derived-state", "anti-patterns", "source-of-truth"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🧭 Duplicating state by storing props derived values locally causes divergence and bugs. Keep a single source of truth and derive data on the fly using memoization when expensive. Avoid setting state from props unless intentional and documented such as resetting with keys. Design selectors and clear contracts for derivations to maintain deterministic behavior.",
    key_takeaways: [
      "Maintain a single source of truth and derive values as needed",
      "Use memoization for expensive derivations instead of duplication",
      "Reset intentionally via keys rather than props driven local state",
    ],
    interview_questions: [
      "When is derived state acceptable and why",
      "How do you avoid divergence between props and local state",
      "Describe a bug caused by duplicated state and the fix",
    ],
    cta: "Share a refactor that removed derived state and stabilized updates cleanly.",
    hashtags: ["#ReactJS", "#StateManagement", "#BestPractices", "#Frontend"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 26,
    title: "Have you avoided layout thrash by separating reads and writes",
    tags: ["rendering", "layout-thrash", "raf", "performance"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🧱 React minimizes direct DOM manipulation, but side effects can still cause layout thrash when reads and writes are interleaved. Batch DOM reads together and writes together, align visual updates with requestAnimationFrame, and keep effects free of unnecessary synchronous layout work. Reduce style recalculations and avoid forcing layout mid render.",
    key_takeaways: [
      "Separate DOM reads from writes and align updates with rAF",
      "Minimize synchronous layout work inside effects",
      "Measure before mutating to avoid reflow loops and jank",
    ],
    interview_questions: [
      "How do you prevent layout thrash in React apps under animation",
      "When do you move work into rAF or microtasks",
      "What patterns reduce style recalculations across updates",
    ],
    cta: "Describe an optimization that eliminated jank by scheduling DOM work correctly.",
    hashtags: ["#ReactJS", "#Rendering", "#Performance", "#Frontend", "#UX"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 27,
    title:
      "Do your components honor accessibility with ARIA, focus, and clear contracts",
    tags: ["accessibility", "aria", "focus", "contracts"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🧑‍🦯 Accessible components require correct semantics and focus management. Use ARIA roles and states only when needed to supplement semantics, maintain logical focus order, and restore focus on close. Design component contracts that expose props for labels, descriptions, and keyboard handlers. Accessibility improves usability for everyone and prevents hidden UX debt.",
    key_takeaways: [
      "Use ARIA sparingly to supplement native semantics",
      "Manage focus order and restoration explicitly in modals and widgets",
      "Expose clear accessibility props on components",
    ],
    interview_questions: [
      "How do you handle keyboard navigation in custom components",
      "When do you use ARIA versus native semantics",
      "What is your approach to focus restoration on close actions",
    ],
    cta: "Share a component API that improved accessibility without adding complexity.",
    hashtags: [
      "#ReactJS",
      "#Accessibility",
      "#Frontend",
      "#UX",
      "#InclusiveDesign",
    ],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 28,
    title:
      "Have you orchestrated multiple Suspense boundaries with SuspenseList",
    tags: ["suspense-list", "boundaries", "orchestration"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🎼 Complex pages often require multiple Suspense boundaries that should reveal content in a coherent order. SuspenseList orchestrates reveal policies such as together or back to front to avoid jarring updates. Arrange boundaries around widgets, pick reveal policies aligned with user value, and coordinate with streaming SSR for progressive rendering without overwhelming the user.",
    key_takeaways: [
      "Use SuspenseList to orchestrate reveal order across boundaries",
      "Boundary placement drives perceived performance and coherence",
      "Coordinate with SSR streaming for progressive hydration",
    ],
    interview_questions: [
      "When would you use a SuspenseList instead of independent boundaries",
      "How do reveal policies influence UX in dashboards",
      "Describe how multiple boundaries interact under streaming SSR",
    ],
    cta: "Share a dashboard layout that used SuspenseList to keep UX coherent under load.",
    hashtags: ["#ReactJS", "#Suspense", "#UX", "#Frontend", "#SSR"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 29,
    title:
      "Do you minimize re renders with stable props, selectors, and composition",
    tags: ["re-renders", "stable-props", "selectors", "composition"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🧩 Reduce re renders by stabilizing prop identities through memoized callbacks and derived values, composing components with narrow props, and using selectors in context or state management to avoid broadcasting changes. Measure render counts, simplify component contracts, and prioritize memoization based on subtree cost rather than sprinkling memo everywhere. Design APIs that minimize prop churn and decouple unrelated updates cleanly.",
    key_takeaways: [
      "Stabilize prop identities to avoid shallow prop changes",
      "Selectors narrow updates to consumers that need them",
      "Memoize where subtree cost justifies the overhead",
    ],
    interview_questions: [
      "What strategies stabilize props in complex component trees",
      "How do selectors help with context or global stores",
      "Share a scenario where composition reduced re renders significantly",
    ],
    cta: "Post an API redesign that cut renders via stable identities and selectors.",
    hashtags: [
      "#ReactJS",
      "#Performance",
      "#Architecture",
      "#Frontend",
      "#Memoization",
    ],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
  },

  {
    id: 30,
    title:
      "Have you tested components with RTL to handle concurrency and fallbacks",
    tags: ["testing", "rtl", "concurrency", "effects"],
    topic_area: "React.js",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🧪 React Testing Library encourages testing via user facing queries and interactions. Write tests that await UI changes using findBy rather than reaching into implementation details, and account for concurrent rendering by awaiting transitions and Suspense fallbacks deterministically. Test effect cleanups, error boundaries, and accessibility interactions such as keyboard and focus to ensure robust behavior under real conditions.",
    key_takeaways: [
      "Prefer user facing queries and interactions over implementation details",
      "Account for concurrency and Suspense in async expectations",
      "Test accessibility and cleanup behaviors explicitly",
    ],
    interview_questions: [
      "What makes a React test resilient to refactors under concurrency",
      "How do you test components that use Suspense and transitions",
      "Describe a testing strategy for error boundaries and focus management",
    ],
    cta: "Share a concurrency aware test pattern that made your suite more reliable.",
    hashtags: ["#ReactJS", "#Testing", "#RTL", "#Frontend", "#Reliability"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
  },
];

export default reactPosts;
