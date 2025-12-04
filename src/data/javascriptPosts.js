
// ../data/javascriptPosts.js
const javascriptPosts = [
  {
    id: 1,
    title: "Have you ever shipped a bug because var felt harmless? TDZ and safer scoping explained.",
    tags: ["declarations", "hoisting", "tdz", "const"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🚀 Senior engineering starts with predictable scoping.\n\nVar is function scoped and hoists with an initial undefined value, which makes early reads appear safe but introduces temporal bugs when order changes. Let and const are block scoped and enter the Temporal Dead Zone until initialization, surfacing ReferenceError on premature access and preventing silent mistakes. Const protects the identifier binding, not the contents; arrays and objects can still mutate unless frozen. In non module global code, var leaks onto the global object, while let and const bind to the lexical environment. Choosing the right declaration reduces refactor risk and improves predictability in async heavy flows.",
    key_takeaways: [
      "Prefer block scoped declarations to prevent global leaks",
      "Const locks the binding, not the object contents",
      "TDZ turns early access mistakes into explicit errors"
    ],
    interview_questions: [
      "Why does early access to a let variable throw while var returns undefined",
      "How does var behave at global scope compared to let and const",
      "When is const insufficient for immutability in complex data"
    ],
    cta: "Share a temporal bug you eliminated by moving from var to let or const.",
    hashtags: ["#JavaScript", "#ES6", "#Hoisting", "#TDZ", "#Frontend"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
    code_block:
      "// TDZ example\ntry { console.log(a); } catch (e) { console.log('ReferenceError'); }\nlet a = 10;"
  },
  {
    id: 2,
    title: "Do you know how JavaScript actually finds your variables? Lexical scope decoded.",
    tags: ["scope", "lexical", "environment-records"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🔎 Scope intuition is a core skill for senior devs.\n\nJavaScript resolves identifiers using lexical scope, which means names are found based on where they are written, not where functions are called. Blocks, functions, and modules create environment records that bind names to values. Lookups walk outward along the scope chain until a binding is found, making shadowing predictable. Parameters and catch clauses introduce their own scopes, while eval and with alter lexical rules and should be avoided. Clear scope boundaries reduce cognitive load, prevent leakage, and make refactors safe.",
    key_takeaways: [
      "Lexical scoping depends on write time location, not call site",
      "Blocks and functions create environment records",
      "Intentional shadowing is safe when documented clearly"
    ],
    interview_questions: [
      "Explain how a variable in an outer scope is resolved within nested blocks",
      "How do parameter scopes and catch bindings differ from block scope",
      "Why does lexical scoping improve performance and correctness"
    ],
    cta: "Post a refactor where tightening scope boundaries prevented a production bug.",
    hashtags: ["#JavaScript", "#Scope", "#ES6", "#BestPractices"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 3,
    title: "The truth about closures: Why they can make or break performance and memory.",
    tags: ["closures", "lifetimes", "memory", "leaks"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "⚙️ Closures are powerful and dangerous when lifecycles are unclear.\n\nClosures capture bindings from their lexical environment and keep them alive as long as the function remains reachable. This enables encapsulation and memoization but can create retainer paths that block garbage collection when long lived listeners close over large graphs. Design lifecycle aware APIs: tear down listeners, null out heavyweight references, and prefer passing small values or identifiers instead of entire objects. Closures capture bindings, not single time values; the latest value is observed at execution unless you snapshot explicitly.",
    key_takeaways: [
      "Closures keep captured bindings alive while the function is reachable",
      "Lifecycle discipline prevents accidental memory retention",
      "Prefer lightweight captures or IDs and explicit teardown"
    ],
    interview_questions: [
      "Why can a closure inadvertently cause a memory leak",
      "How would you redesign an event listener to minimize captures",
      "Explain binding capture versus value capture in practice"
    ],
    cta: "Describe a leak you fixed by reducing closure capture and adding teardown.",
    hashtags: ["#JavaScript", "#Closures", "#Memory", "#Reliability", "#Frontend"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
    code_block:
      "// Closure with teardown\nfunction subscribe(node) {\n  const handler = (e) => { /* lightweight handling */ };\n  node.addEventListener('click', handler);\n  return () => node.removeEventListener('click', handler);\n}"
  },
  {
    id: 4,
    title: "What nobody tells you about this: Call site rules and arrow function traps.",
    tags: ["this", "binding", "arrow-functions", "strict-mode"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🧭 Context bugs are subtle—own the binding rules.\n\nThe value of this depends on call site unless you use arrow functions, which capture this lexically from the surrounding scope. Binding modes include default in strict code where this is undefined, implicit where the object appears before the dot, explicit via call apply bind, and constructor where new creates a fresh object and binds this unless the function returns an object explicitly. Arrow functions have no prototype, cannot be used with new, and capture arguments lexically. Stabilize context using bind or arrows and prefer strict mode to avoid silent global bindings.",
    key_takeaways: [
      "This is call site driven unless captured by an arrow function",
      "Strict mode prevents accidental global this",
      "Stabilize callbacks with bind or arrows to avoid context loss"
    ],
    interview_questions: [
      "How does this differ in strict versus non strict code",
      "Why do method extractions often break this when passed around",
      "When should you avoid arrow functions for object methods"
    ],
    cta: "Share a bug caused by this loss and how you fixed it safely.",
    hashtags: ["#JavaScript", "#ThisBinding", "#ES6", "#Frontend", "#BestPractices"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
    code_block:
      "// Safe method extraction\nconst obj = { x: 1, getX() { return this.x; } };\nconst fn = obj.getX.bind(obj);\nfn(); // 1"
  },
  {
    id: 5,
    title: "Before your next system demo, understand the prototype chain the practical way.",
    tags: ["prototype", "inheritance", "object-model", "composition"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🧩 Prototypes are simple when you stop thinking in class terms.\n\nJavaScript uses prototype delegation for property resolution. Access checks the object and then walks the prototype chain through internal links until a match is found or null is reached. ES6 class syntax wraps prototype mechanics, but the semantics remain. Shadowing an inherited property by defining an own property on the instance is predictable. Writes affect only the receiver unless a setter exists up the chain. Deep inheritance hierarchies reduce clarity and can hinder optimization, so prefer composition and explicit object creation using Object.create for intent and performance.",
    key_takeaways: [
      "Property resolution walks the prototype chain until null",
      "Class syntax is sugar over prototype mechanics",
      "Favor composition to avoid brittle deep inheritance trees"
    ],
    interview_questions: [
      "What is property shadowing and how does it affect lookup",
      "Why is Object.setPrototypeOf discouraged in hot paths",
      "How do classes map onto prototype functions and properties"
    ],
    cta: "Share a case where composition beat inheritance for clarity and speed.",
    hashtags: ["#JavaScript", "#Prototypes", "#ES6", "#ObjectModel", "#Architecture"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 6,
    title: "Stop exposing brittle APIs: Use property descriptors to enforce contracts.",
    tags: ["descriptors", "getters", "setters", "immutability"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🛡️ Robust libraries start with deliberate property descriptors.\n\nEvery property has a descriptor defining value, writable, enumerable, configurable, or accessor behavior via get and set. Use Object.defineProperty and Object.getOwnPropertyDescriptor to enforce invariants, hide details with non enumerable properties, or expose derived values with accessors. Non configurable properties cannot be deleted or redefined. Seal prevents adding or removing properties, while freeze makes the first level immutable; nested objects require explicit freezing. Descriptor hygiene is a hallmark of clear library boundaries.",
    key_takeaways: [
      "Descriptors control mutability, visibility, and accessor behavior",
      "Non configurable protects invariants and prevents redefinition",
      "Seal and freeze are shallow by default in nested structures"
    ],
    interview_questions: [
      "When do you prefer accessor properties over computed fields",
      "How does enumerable affect iteration and serialization",
      "What are safe use cases for sealing versus freezing"
    ],
    cta: "Describe a misuse you prevented by tightening property descriptors.",
    hashtags: ["#JavaScript", "#Objects", "#Descriptors", "#APIDesign", "#Frontend"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
    code_block:
      "// Tight descriptor\nconst user = {};\nObject.defineProperty(user, 'id', { value: 42, writable: false, enumerable: true, configurable: false });"
  },
  {
    id: 7,
    title: "Have you tried private fields yet? Real encapsulation for modern classes.",
    tags: ["classes", "private-fields", "static", "encapsulation"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🔒 Encapsulation prevents entire classes of bugs and misuse.\n\nES6 class syntax provides a clear way to build prototype based objects. Instance fields initialize per object, methods live on the prototype, and static fields belong to the constructor. Private fields using the hash prefix enforce real privacy and cannot be accessed outside the class body. Classes are TDZ protected until evaluated, so early references fail. Design light constructors, use private fields to protect invariants, and prefer composition over deep inheritance to keep complexity low.",
    key_takeaways: [
      "Private fields enforce real encapsulation at compile time",
      "Methods live on the prototype and save memory across instances",
      "Classes are TDZ protected and not hoisted like function declarations"
    ],
    interview_questions: [
      "How do private fields differ from convention based privacy",
      "What role do static members play in API design",
      "Why are classes considered sugar over prototypes"
    ],
    cta: "Share a refactor where private fields stabilized a public API contract.",
    hashtags: ["#JavaScript", "#Classes", "#Encapsulation", "#ES6", "#Frontend"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 8,
    title: "Do you know why ES modules scale better? Live bindings and safe async init.",
    tags: ["esm", "modules", "imports", "top-level-await"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "📦 Clean module boundaries are a performance feature.\n\nES modules provide static structure and live bindings. Imports reflect the exporter’s current value rather than copying, making dependency flow explicit and efficient. Top level await supports async initialization but changes dependency timing and can induce deadlocks if cycles exist, so use it sparingly and document clearly. Dynamic import loads code on demand, enabling splitting and measured startup. Circular dependencies require careful design to avoid observing uninitialized bindings.",
    key_takeaways: [
      "Imports are live bindings that track the exporter’s current value",
      "Top level await changes dependency timing and must be documented",
      "Dynamic import enables code splitting and deferred initialization"
    ],
    interview_questions: [
      "How do live bindings differ from copying exported values",
      "What risks come with circular ESM dependencies",
      "When is top level await justified in production modules"
    ],
    cta: "Describe a module boundary decision that reduced complexity and bundle size.",
    hashtags: ["#JavaScript", "#ESModules", "#Imports", "#Frontend", "#Bundling"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 9,
    title: "What nobody tells you about the event loop: Microtasks can starve your UI.",
    tags: ["event-loop", "microtasks", "macrotasks", "rendering"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🕒 Understanding task queues separates seniors from the rest.\n\nJavaScript’s event loop processes macrotasks such as timers and I O callbacks, and microtasks such as Promise reactions and mutation observers. After each macrotask, engines flush microtasks before painting, which means heavy microtask queues can delay rendering. Promise chains run earlier than setTimeout callbacks, and queueMicrotask schedules work in the same checkpoint. Structure work to avoid starvation, break long jobs into chunks, and yield control to keep the UI responsive.",
    key_takeaways: [
      "Microtasks flush before the next macrotask and can starve rendering",
      "Promise reactions run earlier than timer callbacks",
      "Yield or chunk compute work to protect responsiveness"
    ],
    interview_questions: [
      "Why can Promise heavy code degrade interactivity even if CPU use is low",
      "When would you prefer queueMicrotask over setTimeout",
      "How do microtask checkpoints interact with paint"
    ],
    cta: "Share a snippet where re scheduling eliminated input jank.",
    hashtags: ["#JavaScript", "#EventLoop", "#Async", "#Frontend", "#Performance"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
    code_block:
      "// Microtask vs macrotask ordering\nPromise.resolve().then(() => console.log('microtask'));\nsetTimeout(() => console.log('macrotask'), 0);"
  },
  {
    id: 10,
    title: "Before you orchestrate async flows, master promise errors and cancellation.",
    tags: ["promises", "then", "catch", "combinators", "abort-controller"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🧵 Robust async systems start with clear semantics.\n\nPromises represent eventual values and enable structured orchestration. Then returns a new promise allowing chains, while errors propagate to catch. Choose combinators based on semantics: all fails fast, allSettled reports everything, race is useful for timeouts, and any resolves when one succeeds. Pair with AbortController to model cancellation as a normal outcome and ensure cleanup. Separate programmer errors from operational errors, define clear error boundaries, and build idempotent handlers for resilience.",
    key_takeaways: [
      "Then chains resolve values and propagate errors to catch",
      "Pick combinators by desired failure and success behavior",
      "Model cancellation explicitly with AbortController"
    ],
    interview_questions: [
      "When is allSettled preferable to all in production systems",
      "How do you implement timeouts safely using race",
      "What patterns ensure idempotency in async handlers"
    ],
    cta: "Share an incident fixed by changing Promise orchestration or adding cancellation.",
    hashtags: ["#JavaScript", "#Promises", "#Async", "#Resilience", "#Frontend"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
    code_block:
      "// Timeout pattern using race\nconst timeout = (ms) => new Promise((_, r) => setTimeout(() => r(new Error('timeout')), ms));"
  },
  {
    id: 11,
    title: "Do you know why async await slows some apps down? Parallelism isn’t automatic.",
    tags: ["async-await", "parallelism", "errors", "cleanup"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "⚡ Async await is readable, but you must architect for throughput.\n\nAvoid accidental serialization by starting independent tasks first and then awaiting them together. Place try catch around well defined boundaries and use finally for cleanup. In loops, await serializes work; batch or map to promises and await all when safe. Integrate AbortController, design idempotent logic so restarts do not produce duplicates, and document ordering where top level await is involved.",
    key_takeaways: [
      "Start tasks before awaiting to maximize parallelism",
      "Place try catch at clear boundaries and clean up in finally",
      "Batch loop work and await together to avoid unintended serialization"
    ],
    interview_questions: [
      "How do you prevent accidental serialization in async workflows",
      "What patterns produce reliable cleanup after errors",
      "When is top level await acceptable in modules"
    ],
    cta: "Share a refactor that replaced nested promises with async await for clarity and speed.",
    hashtags: ["#JavaScript", "#AsyncAwait", "#Async", "#Frontend", "#CleanCode"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
    code_block:
      "// Parallel awaits example\nconst a = fetch('/a');\nconst b = fetch('/b');\nconst [ra, rb] = await Promise.all([a, b]);"
  },
  {
    id: 12,
    title: "Have you built an efficient loop lately? Iterators and generators explained.",
    tags: ["iterators", "generators", "protocol", "streams"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🪄 Efficient iteration is a cornerstone of frontend performance.\n\nIterables expose a Symbol.iterator that returns an iterator with a next method. For of consumes iterables and handles completion via done. Generators yield values lazily and resume on demand, enabling memory efficient sequences and coroutine style flows. Yield star delegates to another iterable, and throw can signal errors back into the generator. Async iterators extend the protocol for streaming promise based consumption and backpressure aware design.",
    key_takeaways: [
      "Iterables provide a standard protocol consumed by for of",
      "Generators enable lazy sequences and composition with yield star",
      "Async iterators support streaming and backpressure awareness"
    ],
    interview_questions: [
      "What distinguishes iterables from iterators in practice",
      "When do generators provide real memory savings",
      "How would you design a streaming parser as an async iterator"
    ],
    cta: "Share a generator pipeline that processed large data with minimal memory.",
    hashtags: ["#JavaScript", "#Iterators", "#Generators", "#Frontend", "#Efficiency"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 13,
    title: "Do you know the hidden power of Symbols? Collision‑free keys and protocol hooks.",
    tags: ["symbols", "well-known-symbols", "protocols", "branding"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🧠 Symbols are the secret to safe internal contracts.\n\nSymbols are unique primitives often used as non colliding property keys for internal metadata. Well known symbols such as Symbol.iterator, Symbol.toStringTag, Symbol.hasInstance, and Symbol.toPrimitive integrate with language protocols for iteration, branding, instanceof behavior, and coercion. Use Symbol.for to access registry based symbols across realms. Symbols keep public surfaces clean while enabling extension points in shared libraries.",
    key_takeaways: [
      "Symbols create unique keys that avoid name collisions",
      "Well known symbols integrate objects with built in protocols",
      "Registry symbols via Symbol.for can be shared across realms"
    ],
    interview_questions: [
      "Why prefer symbols over strings for internal metadata keys",
      "How does Symbol.toPrimitive influence object coercion",
      "What impact does Symbol.hasInstance have on instanceof"
    ],
    cta: "Explain a design where symbols protected a shared object from collisions.",
    hashtags: ["#JavaScript", "#Symbols", "#Protocols", "#Frontend", "#APIDesign"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 14,
    title: "Stop using Object when Map and Set do the job faster and safer.",
    tags: ["map", "set", "weakmap", "weakset", "data-structures"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🧮 Picking the right structure is a performance decision.\n\nObject works best as a record with string or symbol keys. Map and Set are collections optimized for frequent inserts and lookups, and Map supports any type of key. Map preserves insertion order and has a reliable size, while Object requires extra checks and is influenced by prototypes. WeakMap and WeakSet tie entry lifetimes to object reachability, making them ideal for ephemeral metadata without keeping caches alive. Choosing the right structure improves correctness and throughput.",
    key_takeaways: [
      "Use Map and Set for collection semantics and speed",
      "Weak structures align cache lifetime with object reachability",
      "Object is ideal for records, Map for dynamic keyed collections"
    ],
    interview_questions: [
      "When does WeakMap solve memory management issues cleanly",
      "Why is Object a poor choice for frequent inserts and deletes",
      "What iteration guarantees does Map provide"
    ],
    cta: "Share a bug that vanished after switching from Object to Map in hot paths.",
    hashtags: ["#JavaScript", "#DataStructures", "#Frontend", "#Performance", "#BestPractices"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 15,
    title: "What nobody tells you about coercion: Triple equals prevents subtle bugs.",
    tags: ["coercion", "equality", "toPrimitive", "type-safety"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🧪 Comparisons deserve engineering discipline, not guesswork.\n\nStrict equality avoids implicit coercion, while double equals applies complex rules through the ToPrimitive algorithm and context specific conversions. Footguns arise from double equals, such as empty string equals zero or loose null checks. Prefer explicit casts using Number, String, or Boolean when required and reserve double equals for the rare case of null equals undefined. For objects, Symbol.toPrimitive customizes conversion behavior for arithmetic or concatenation.",
    key_takeaways: [
      "Prefer strict equality to avoid implicit coercion surprises",
      "Explicit casts clarify intent and prevent subtle bugs",
      "Symbol.toPrimitive customizes object coercion safely"
    ],
    interview_questions: [
      "When is double equals justified in application code",
      "How does ToPrimitive decide between valueOf and toString",
      "Share a bug caused by implicit coercion and how you fixed it"
    ],
    cta: "Describe a pattern that eliminated coercion related regressions in your codebase.",
    hashtags: ["#JavaScript", "#TypeCoercion", "#Equality", "#Frontend", "#CleanCode"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 16,
    title: "Ever seen 0.1 + 0.2 break? Numbers and BigInt precision rules that matter.",
    tags: ["number", "nan", "bigint", "precision", "formatting"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🧮 Precision bugs are silent and costly—design them out.\n\nNumber uses IEEE 754 double precision, great for range but lossy for certain decimals, producing rounding surprises such as zero point one plus zero point two not equaling zero point three. BigInt stores exact integers beyond the safe range and cannot be mixed with Number without explicit conversion. NaN does not equal itself and should be checked with Number.isNaN. For finance or high integrity arithmetic, consider decimal libraries and validate inputs. Format user facing numbers with Intl.NumberFormat for locale correctness.",
    key_takeaways: [
      "Floating point math introduces rounding; test critical calculations",
      "Use BigInt for exact large integers and avoid implicit mixing",
      "Intl formatting provides locale aware presentation safely"
    ],
    interview_questions: [
      "Why do floating point representations lead to surprising sums",
      "When do you choose BigInt over Number in production",
      "How do you validate and format numeric inputs correctly"
    ],
    cta: "Share a precision issue you fixed and the guardrails you added.",
    hashtags: ["#JavaScript", "#Numbers", "#BigInt", "#Precision", "#Frontend"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 17,
    title: "Think you know strings? Unicode and graphemes will test your UI.",
    tags: ["strings", "unicode", "graphemes", "intl-segmenter"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🗺️ Unicode bugs are user facing and unforgiving.\n\nJavaScript strings are UTF 16 sequences where some characters are represented by surrogate pairs. Length counts code units, which may not match visible characters. Use codePointAt and fromCodePoint for proper handling, and regex with the Unicode flag to treat non ASCII correctly. Grapheme clusters may combine multiple code points such as emojis with modifiers. Avoid slicing or reversing by code unit in UI logic; use Intl.Segmenter or a library to segment by grapheme. Normalize forms when comparing.",
    key_takeaways: [
      "UTF 16 length may not equal visible character count",
      "Use Unicode aware APIs when iterating or matching",
      "Segment graphemes for user facing operations and normalize when comparing"
    ],
    interview_questions: [
      "Why can str.length mislead UI logic on multi code point characters",
      "How do you iterate over true characters in Unicode safely",
      "What is normalization and when should you apply it"
    ],
    cta: "Describe a Unicode bug you resolved and your safe handling checklist.",
    hashtags: ["#JavaScript", "#Unicode", "#Strings", "#Frontend", "#i18n"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 18,
    title: "Do your regexes scale? Unicode flags, lookarounds, and sticky matches that perform.",
    tags: ["regex", "unicode", "lookaround", "sticky", "parsing"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🧵 Fast parsing is about predictable patterns, not hacks.\n\nRegular expressions support powerful matching with the Unicode flag, lookaheads and lookbehinds, and a sticky flag that continues matching at the current index. Unicode awareness prevents surrogate pair corruption and makes dot behave correctly. Avoid catastrophic backtracking with clear anchors, explicit character classes, and minimal greediness. Document patterns and test against realistic data.",
    key_takeaways: [
      "Use the Unicode flag to treat non ASCII text correctly",
      "Sticky matching anchors progress and simplifies streaming parsers",
      "Avoid backtracking explosions with precise patterns and anchors"
    ],
    interview_questions: [
      "When do you prefer sticky matching over global in tokenization",
      "How do you make a pattern Unicode safe for user input",
      "Share a backtracking issue and how you fixed it with anchors"
    ],
    cta: "Post a pattern that replaced brittle string slicing with clear rules.",
    hashtags: ["#JavaScript", "#RegExp", "#Unicode", "#Frontend", "#Parsing"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 19,
    title: "Do you destructure with confidence? Contracts, rest spread, and copy costs.",
    tags: ["destructuring", "rest", "spread", "contracts"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🧭 Cleaner signatures and safer contracts win reviews.\n\nDestructuring binds properties and elements concisely with support for defaults and nested patterns. Rest collects remaining properties into new containers while spread copies enumerable own properties into literals and arrays. These operations are shallow, meaning nested objects are shared by reference. Prefer parameter destructuring to clarify contracts and avoid undefined access. In hot loops, measure the cost of copying large structures to prevent regressions.",
    key_takeaways: [
      "Destructuring and spread are shallow operations by design",
      "Object spread uses enumerable own properties only",
      "Parameter destructuring clarifies contracts and reduces null checks"
    ],
    interview_questions: [
      "How do defaults interact with destructuring in function parameters",
      "What are spread limitations with nested objects and arrays",
      "When might rest and spread hurt performance noticeably"
    ],
    cta: "Share a function signature that became safer with parameter destructuring.",
    hashtags: ["#JavaScript", "#Destructuring", "#ES6", "#Frontend", "#CleanCode"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 20,
    title: "Do your function APIs avoid ambiguity? Defaults, arity, and arguments done right.",
    tags: ["parameters", "arity", "arguments", "rest-parameters"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🧩 Clear signatures reduce bugs and mental overhead.\n\nDefault parameters evaluate at call time and run only when the argument is undefined, not null. Function length reflects declared parameters before defaults and rest. The arguments object is array like and unavailable in arrow functions; prefer rest parameters to express variable length input. Defaults encode safe contracts that reduce branching. Design explicit options objects when APIs grow and avoid optional ambiguity.",
    key_takeaways: [
      "Defaults run on undefined but not on null values",
      "Arity reports declared parameters before defaults and rest",
      "Prefer rest parameters to arguments for clarity and true arrays"
    ],
    interview_questions: [
      "How do you distinguish between missing versus null inputs safely",
      "Why choose rest parameters over the arguments object",
      "What role does function length play in API design and tooling"
    ],
    cta: "Describe a signature redesign that eliminated edge cases and improved clarity.",
    hashtags: ["#JavaScript", "#Functions", "#ES6", "#Frontend", "#APIDesign"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 21,
    title: "Have you picked the right function form? Declarations, expressions, and arrows.",
    tags: ["functions", "declarations", "expressions", "arrow", "hoisting"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🧠 Function form selection is a design choice, not a style nit.\n\nFunction declarations hoist to the top of their scope and are available before their definition. Function expressions bind at runtime, enabling flexible composition. Arrow functions capture this lexically, have no prototype, cannot be used as constructors, and lack the arguments object. Choose the form that matches your semantics: declarations for top level named functions, expressions for dynamic composition, arrows for callbacks where this stability matters. Naming improves stack traces and diagnostics.",
    key_takeaways: [
      "Declarations hoist while expressions and arrows bind at runtime",
      "Arrows capture this and are not constructible with new",
      "Naming improves diagnostics and error stacks across environments"
    ],
    interview_questions: [
      "When would you avoid arrow functions even for callbacks",
      "How does hoisting affect module organization and readability",
      "Why do named function expressions help debugging significantly"
    ],
    cta: "Share your guidelines for picking function forms in a large codebase.",
    hashtags: ["#JavaScript", "#Functions", "#ES6", "#Frontend", "#CleanCode"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 22,
    title: "Do you control this explicitly? call, apply, and bind patterns that scale.",
    tags: ["call", "apply", "bind", "this", "partial-application"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🕹️ Explicit this binding prevents subtle bugs in large UIs.\n\nCall and apply invoke functions with explicit this, with apply accepting an array of arguments. Bind returns a new function with stable this and optionally preset arguments, enabling partial application. Use bind to stabilize callback context and reduce boilerplate. Bound functions cannot be rebound and have modified length semantics. In performance sensitive areas, avoid creating new bound functions per render; cache them or bind at construction time.",
    key_takeaways: [
      "Call and apply invoke immediately, bind returns a new function",
      "Partial application reduces repeated argument plumbing",
      "Bound functions have fixed this and altered length behavior"
    ],
    interview_questions: [
      "How does bind differ from call and apply in behavior and use cases",
      "When does partial application pay off in complex UI code",
      "Why can method extraction break without explicit binding"
    ],
    cta: "Post a reusable utility built with bind that improved readability and reliability.",
    hashtags: ["#JavaScript", "#Functions", "#ThisBinding", "#Frontend", "#Patterns"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 23,
    title: "The truth about errors: Types, cause, and rethrow strategy that helps teams.",
    tags: ["errors", "stack", "cause", "taxonomy"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🩺 Great error handling turns incidents into diagnostics, not mysteries.\n\nUse typed errors such as TypeError and RangeError to convey intent and handle cases consistently. The cause option on Error lets you chain context across layers so logs and debuggers reveal the full story. Distinguish operational errors such as timeouts from programmer errors and handle them differently. Rethrow when a layer cannot resolve the problem and provide user friendly fallbacks where appropriate. Design an error taxonomy and instrument it to reduce noise while surfacing the right signals.",
    key_takeaways: [
      "Typed errors and cause preserve context for diagnosis",
      "Differentiate operational failures from programmer mistakes",
      "Rethrow at boundaries you cannot resolve locally"
    ],
    interview_questions: [
      "When do you rethrow versus convert an error to a user message",
      "How do you preserve context in async errors across layers",
      "What does a good error taxonomy look like in a complex app"
    ],
    cta: "Share an error taxonomy change that reduced noise and improved actionability.",
    hashtags: ["#JavaScript", "#Errors", "#Observability", "#Frontend", "#BestPractices"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 24,
    title: "Have you broken types with cloning? Use structuredClone and JSON wisely.",
    tags: ["json", "structuredClone", "deep-copy", "identity"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "📦 Copy semantics matter in real products.\n\nJSON stringify parse provides a quick deep copy but drops functions, symbols, dates, and fails on cycles. StructuredClone deep copies many built ins, supports cycles, and preserves typed arrays and maps, but it still does not copy functions. Choose the technique based on data shapes and performance needs. Avoid unnecessary deep copies in hot paths by normalizing and sharing immutable structures, and only copy at boundaries where mutation is required.",
    key_takeaways: [
      "JSON based cloning loses important types and fails on cycles",
      "StructuredClone handles cycles and many complex built ins",
      "Copy intentionally and avoid deep copy overhead in hot paths"
    ],
    interview_questions: [
      "When is structuredClone superior to JSON based cloning",
      "Which types are lost in JSON stringify parse conversions",
      "How do you balance immutability with copy costs in practice"
    ],
    cta: "Share a case where the right cloning approach improved correctness and speed.",
    hashtags: ["#JavaScript", "#StructuredClone", "#JSON", "#Frontend", "#Performance"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 25,
    title: "Do you intercept behavior safely? Proxy and Reflect without breaking invariants.",
    tags: ["proxy", "reflect", "traps", "invariants"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🧰 Proxies are powerful, but safe design comes first.\n\nProxy intercepts operations through traps such as get, set, has, and ownKeys. Traps must respect invariants, for example non configurable properties cannot be reported as missing. Reflect provides default behavior mirroring built in semantics, which keeps proxies predictable. Use proxies to create validation layers, access control, or virtualization, but avoid expensive traps in hot paths. Observe and log proxy behavior for debuggability and performance awareness.",
    key_takeaways: [
      "Respect invariants or risk runtime errors and undefined behavior",
      "Use Reflect to implement safe defaults inside traps",
      "Profile trap costs and avoid overusing proxies in hot paths"
    ],
    interview_questions: [
      "What invariants must proxy traps respect to remain correct",
      "How does Reflect help implement predictable proxy behavior",
      "Why can proxies complicate performance analysis in production"
    ],
    cta: "Describe a proxy design that added safety without hurting throughput.",
    hashtags: ["#JavaScript", "#Proxy", "#Reflect", "#Frontend", "#DesignPatterns"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04",
    code_block:
      "// Safe proxy pattern\nconst handler = { get: (t, k) => Reflect.get(t, k) };\nconst safe = new Proxy({ a: 1 }, handler);\nsafe.a; // 1"
  },
  {
    id: 26,
    title: "Think formatting is trivial? Intl APIs prevent region‑specific incidents.",
    tags: ["intl", "numberformat", "datetimeformat", "collator"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🌍 Locale correctness is not optional in global apps.\n\nIntl.NumberFormat and Intl.DateTimeFormat provide locale aware formatting for currencies, percentages, dates, and times. Avoid hand rolled formatting that breaks in certain locales or time zones. Cache formatters to avoid repeatedly constructing them and measure bundle impact when shipping polyfills. Intl.Collator ensures correct sorting for user facing strings. Treat formatting as a boundary layer with clear rules for locale and time zone.",
    key_takeaways: [
      "Use Intl for correctness rather than manual string manipulation",
      "Cache formatters in hot paths to reduce overhead",
      "Set clear locale and time zone policies at app boundaries"
    ],
    interview_questions: [
      "How do you ensure consistent formatting across locales and regions",
      "What performance practices apply to heavy formatting scenarios",
      "When would you choose Collator over standard string compare"
    ],
    cta: "Share a formatting boundary that made your app i18n friendly and robust.",
    hashtags: ["#JavaScript", "#Intl", "#Localization", "#Frontend", "#UX"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 27,
    title: "Before you push to prod, turn strict mode on and catch silent bugs early.",
    tags: ["strict-mode", "semantics", "errors", "safety"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 4,
    post_body:
      "🧯 Strict mode is a free safety net—use it.\n\nStrict mode prevents silent footguns by disallowing implicit globals, changing this in functions to undefined, rejecting duplicate parameters, and throwing on assignment to non writable properties. Modules apply many strict semantics by default. Adopting strict mode surfaces errors earlier and clarifies optimization opportunities for engines. Use strict everywhere and catch problems during development rather than in production.",
    key_takeaways: [
      "Strict mode disallows implicit global writes and unsafe constructs",
      "Modules adopt strict like behavior automatically",
      "Early error signaling reduces production regressions"
    ],
    interview_questions: [
      "How does strict mode change this semantics inside functions",
      "Which silent failures become explicit errors under strict mode",
      "Why do engines optimize better under strict rules in practice"
    ],
    cta: "Share a bug strict mode uncovered that saved you time later.",
    hashtags: ["#JavaScript", "#StrictMode", "#ES6", "#Frontend", "#Reliability"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 28,
    title: "Have you designed lifecycles with GC in mind? WeakRefs and finalization demystified.",
    tags: ["gc", "weakref", "finalizationregistry", "lifetimes"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🧼 Memory is a product feature—treat it that way.\n\nGarbage collection frees memory for objects that become unreachable. Strong references keep objects alive, while WeakRef enables referring to objects without preventing collection, and FinalizationRegistry schedules cleanup callbacks when objects are collected. Timing is non deterministic, so do not rely on finalization for core logic. Use weak structures such as WeakMap to associate metadata with ephemeral objects. Design explicit lifecycles, avoid long lived roots, and instrument memory to catch regressions.",
    key_takeaways: [
      "Reachability determines GC; strong references keep objects alive",
      "WeakRef and FinalizationRegistry have non deterministic timing",
      "Prefer explicit teardown over relying on finalization callbacks"
    ],
    interview_questions: [
      "What are safe use cases for WeakRef in production systems",
      "Why is finalization timing not suitable for business critical logic",
      "How do you design lifecycles to minimize leaks in large apps"
    ],
    cta: "Describe a memory leak you eliminated using weak structures and better lifecycles.",
    hashtags: ["#JavaScript", "#Memory", "#GC", "#Frontend", "#Reliability"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 29,
    title: "Do you design for speed? Stable object shapes and predictable arrays win.",
    tags: ["performance", "object-shapes", "arrays", "enumeration"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🚀 Performance follows from semantics, not hacks.\n\nModern engines optimize property access and arrays when shapes are stable and data is predictable. Initialize all object properties up front rather than adding later, avoid shape thrash, and keep key orders consistent. Dense numeric arrays outperform sparse or mixed type arrays. Enumeration order for own properties prioritizes integer like keys before string keys and symbols. Align with core semantics for sustained performance wins.",
    key_takeaways: [
      "Stable shapes and upfront initialization aid optimization",
      "Dense homogeneous arrays beat sparse mixed arrays",
      "Enumeration order is defined and should inform API design"
    ],
    interview_questions: [
      "How do late property additions affect optimization and speed",
      "Why do sparse arrays degrade throughput significantly",
      "What enumeration guarantees apply to own properties"
    ],
    cta: "Share a performance improvement achieved by stabilizing shapes and arrays.",
    hashtags: ["#JavaScript", "#Performance", "#Objects", "#Arrays", "#Frontend"],
    style: "authority",
    format: "post",
    updated_at: "2025-12-04"
  },
  {
    id: 30,
    title: "Have you killed jank lately? Timers, microtasks, and rAF for smooth UX.",
    tags: ["timers", "microtasks", "raf", "scheduling", "rendering"],
    topic_area: "JavaScript Core",
    level: "Senior",
    target_package_lpa: "",
    read_time_min: 5,
    post_body:
      "🎛️ Scheduling is a design discipline, not an afterthought.\n\nTimers schedule macrotasks and respect minimum delay clamping, while Promise reactions and queueMicrotask schedule microtasks that run before the next macrotask. For visual updates, use requestAnimationFrame to align changes with the browser’s paint cycle and batch DOM reads and writes separately. Build small schedulers that chunk heavy work, yield between frames, and prevent starvation. Recognize when to defer, when to offload, and how to keep interactions responsive under load.",
    key_takeaways: [
      "Microtasks run before the next macrotask and should be kept short",
      "Use rAF to coordinate visual updates and avoid layout thrash",
      "Chunk heavy work and yield to protect interactivity under load"
    ],
    interview_questions: [
      "When do you prefer microtasks over timers for coordination",
      "How does rAF help prevent jank during visual updates",
      "Describe a scheduler that improved responsiveness in a complex UI"
    ],
    cta: "Share your scheduling heuristics that kept input latency low under pressure.",
    hashtags: ["#JavaScript", "#EventLoop", "#Timers", "#Frontend", "#WebPerformance"],
    style: "mentorship",
    format: "post",
    updated_at: "2025-12-04",
    code_block:
      "// Reads then writes scheduling with rAF\nrequestAnimationFrame(() => {\n  const rect = el.getBoundingClientRect();\n  el.style.transform = 'translateY(' + rect.top + 'px)';\n});"
  }
];

export default javascriptPosts;
