/**
 * Canonical project → screenshot map. Single source of truth.
 * Both WorkPageClient and ProjectCaseStudy import from here.
 *
 * ONLY list entries whose file actually exists in public/screenshots/.
 * Projects without an entry get a typographic plate (`.eTypeplate`), which
 * reads as intentional; a broken <Image> 404 does not. Run
 * `pnpm screenshots` to capture more, then add the entry here.
 */
export const PROJECT_SCREENSHOTS: Record<string, string> = {
  // Enterprise
  'caipo-ai': '/screenshots/caipo-ai.webp',
  'robocollective-ai': '/screenshots/robocollective-ai.webp',
  // AI Frontier
  'timeslip-search': '/screenshots/timeslip-search.webp',
  'finance-quest': '/screenshots/finance-quest.webp',
  stancestream: '/screenshots/stancestream.webp',
  explainthiscode: '/screenshots/explain-this-code.webp',
  contradictme: '/screenshots/contradictme.webp',
  'autodocs-ai': '/screenshots/autodocs-ai.webp',
  'mcp-server-studio': '/screenshots/mcp-server-studio.webp',
  trace: '/screenshots/trace.webp',
  storyvision: '/screenshots/storyvision.webp',
  tubedigest: '/screenshots/tubedigest.webp',
  'skill-mapper': '/screenshots/skill-mapper.webp',
  pollyglot: '/screenshots/pollyglot.webp',
  kindred: '/screenshots/kindred.webp',
  // Full-Stack
  'hire-ready': '/screenshots/hire-ready.webp',
  'ucp-guard': '/screenshots/ucp-guard.webp',
  'portfolio-pro': '/screenshots/portfolio-pro.webp',
  reprise: '/screenshots/reprise.webp',
  aqualog: '/screenshots/aqualog.webp',
  testimoniq: '/screenshots/testimoniq.webp',
  dwello: '/screenshots/dwello.webp',
  'create-surveys': '/screenshots/create-surveys.webp',
  'accessibility-checker': '/screenshots/accessibility-checker.webp',
  'consent-compass': '/screenshots/consent-compass.webp',
  'security-trainer': '/screenshots/security-trainer.webp',
  'encryption-visualizer': '/screenshots/encryption-visualizer.webp',
  'rocket-vitals': '/screenshots/rocket-vitals.webp',
  'app-idea-miner': '/screenshots/app-idea-miner.webp',
  'competitor-stalker': '/screenshots/competitor-stalker.webp',
  // Experimental / Creative
  mythos: '/screenshots/mythos.webp',
  'plant-therapy': '/screenshots/plant-therapy.webp',
  'color-studio': '/screenshots/color-studio.webp',
  'space-travel': '/screenshots/space-travel.webp',
  'coding-jokes': '/screenshots/coding-jokes.webp',
  'goodstuff-foodtruck': '/screenshots/goodstuff-foodtruck.webp',
  'studio-furniture': '/screenshots/studio-furniture.webp',
  'ocean-simulator': '/screenshots/ocean-simulator.webp',
  'apoc-bnb': '/screenshots/apoc-bnb.webp',
  'cereal-tasting': '/screenshots/cereal-tasting.webp',
  'pass-game': '/screenshots/pass-game.webp',
  'critter-vale': '/screenshots/critter-vale.webp',
  'canvas-flow': '/screenshots/canvas-flow.webp',
  'constellation-events': '/screenshots/constellation-events.webp',
  'every-jot': '/screenshots/every-jot.webp',
  'bible-atlas': '/screenshots/bible-atlas.webp',
  goodshape: '/screenshots/goodshape.webp',
  'ghost-drift': '/screenshots/ghost-drift.webp',
  remedylog: '/screenshots/remedylog.webp',
  personaudit: '/screenshots/personaudit.webp',
  'codecraft-dev': '/screenshots/codecraft-dev.webp',
  stepfree: '/screenshots/stepfree.webp',
  'nova-particles': '/screenshots/nova-particles.webp',
  'guts-and-glory': '/screenshots/guts-and-glory.webp',
}

/**
 * Descriptive alt text, written from the committed screenshot in public/screenshots/.
 * Describes what the image shows, nothing beyond it. Keys must match PROJECT_SCREENSHOTS.
 */
const PROJECT_SCREENSHOT_ALT = {
  'caipo-ai':
    'CAIPO landing page on a dark background: the heading "Meet CAIPO", a "Coming Soon" notice, a rendered 3D capsule-shaped device, Join Waitlist and Learn More buttons, and a cookie banner.',
  'robocollective-ai':
    'RoboCollective.ai home page: a hero reading "Exclusive Brands & Models" over a blurred photo of a four-legged robot, with View our products and Contact Us buttons and a cookie banner.',
  'timeslip-search':
    'TimeSlip Search home page styled as a newspaper masthead: the title "TimeSlip Search" in large serif type and a date field with the placeholder "e.g. March 15, 1987".',
  'finance-quest':
    'Finance Quest home page: the heading "Start with your paycheck." beside a sample paystub that ends in a take-home figure of $3,652.',
  stancestream:
    'StanceStream home page: the heading "Two bots argue. The rope shows who moves." above a stance scale that puts a Senator bot at 0.4 and a Reformer bot at 0.9, with a 0 to 10 slider and a code panel below.',
  explainthiscode:
    'ExplainThis home page: the heading "Understand the code. Own the next step." above a code sample on the left and a written explanation on the right, with a Try with Sample Code button.',
  contradictme:
    'ContradictMe home page on a pale yellow background: the heading "An AI that disagrees with you" above a demo panel on lined notepad paper that sets a sample claim beside a counterargument.',
  'autodocs-ai':
    'AutomaDocs home page: the heading "Living docs for your private repo that your coding agent can read." beside a product preview of a code file and a generated function reference.',
  'mcp-server-studio':
    'MCP Studio empty builder: a dark canvas with a "Start Building" prompt on the left and an empty Server Manifest panel with Structure, Test and Code tabs on the right.',
  'hire-ready':
    'HireReady home page on a dark background: the heading "Answer out loud. Get scored on a real rubric." above a sample question and a feedback rubric with Situation, Task, Action and Result rows, with a cookie banner along the bottom.',
  'ucp-guard':
    'UCP Guard home page on a dark background: the heading "Know if AI agents can read your store" beside a sample report of pass and fail checks with a score of 65 out of 100.',
  'portfolio-pro':
    'Portfolio Pro home page on a dark background: the heading "Read the code they wrote." above an editor-style panel with a candidate challenge and test results.',
  kindred:
    'Kindred home page on a dark background: the heading "Think in networks, not folders." with the word "networks" in orange italic, beside a constellation of linked notes.',
  reprise:
    'RepRise home page: the heading "Find Your Perfect Trainer" with Start Matching and Explore Trainers buttons, above a comparison of goals, style, personality and schedule sliders.',
  mythos:
    'Mythos Atlas home page on a dark background: the title "Mythos Atlas" in gold serif capitals beside a photo of a bronze statue of a dancing figure in a ring of flames, with a cookie preferences box at the bottom.',
  'plant-therapy':
    'Plant Therapy home page: the heading "The science of plant-based wellness." beside intro text and two buttons, above a table of research articles with title, author and reading-time columns.',
  personaudit:
    'Personaudit home page: the heading "See where a first-time visitor gets stuck on your site." beside a form with a site URL field and a Grade this site button, above a sample persona replay about applying a coupon code.',
  'codecraft-dev':
    'CodeCraft home page over a starfield: a left panel for work order 01, "Build a Header", with three objectives and Start coding and Check solution buttons, and a "Welcome to CodeCraft" dialog, step 1 of 7, at the bottom.',
  stepfree:
    'StepFree home page: the heading "The NYC subway without stairs." above an example route from 1 Av to Lorimer St with an elevator status for each station.',
  'nova-particles':
    'Nova particle engine on a dark background: a 3D grid canvas, a preset list on the left starting with Default, Fireworks, Nebula and Lightning, and gravity, drag, wind and vortex sliders on the right.',
  'guts-and-glory':
    'Gut & Glory home page: the title "Gut & Glory", the line "The conflict-free meal planner for households with complex dietary needs.", the slogan "One meal. Two diets. No drama.", and a Set up household profiles section.',
  'every-jot':
    'Every Jot welcome page on a cream background: the heading "Read the Bible with the Hebrew and Greek beside you." with a Try a short reading button, beside a card showing Psalm 23:1 in the King James Version, above the verse of the day.',
  'bible-atlas':
    'Bible Atlas: a map of the Near East dotted with place markers and clusters, with a "Begin anywhere" list of the most-mentioned places on the left, Jerusalem first at 955 verses, and a legend for how sure each location is.',
  goodshape:
    'GoodShape home page: the heading "Know what\'s due before it costs you." beside a sketch of a furnace filter with the note "Swap by Dec 22", above a short list of dated chores.',
  'ghost-drift':
    'Ghost Drift mid-race on a dark neon track: a daily medal panel with gold, silver and bronze times, a ghost ladder of four bot times, a lap timer, a speedometer, a mini-map and the controls hint along the bottom.',
  remedylog:
    'RemedyLog home page: the heading "Your accessibility work, on the record." with Scan a page free and Explore the sample ledger buttons, beside a numbered sample ledger of logged violations and fixes.',
} satisfies Record<string, string>

export function getProjectScreenshot(projectId: string): string | undefined {
  return PROJECT_SCREENSHOTS[projectId]
}

/** Alt text for a project screenshot, or `fallback` when none is written. */
export function getProjectScreenshotAlt(projectId: string, fallback: string): string {
  return Object.entries(PROJECT_SCREENSHOT_ALT).find(([key]) => key === projectId)?.[1] ?? fallback
}
