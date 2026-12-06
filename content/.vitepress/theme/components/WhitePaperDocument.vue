<script setup>
import { ref } from 'vue'
import BumpscopeDiagram from './BumpscopeDiagram.vue'
import SCurveDiagram from './SCurveDiagram.vue'
import TripleDiamondDiagram from './TripleDiamondDiagram.vue'

const openedPanels = ref(['executive-summary'])

const allChapterIds = [
  'executive-summary',
  'axiom',
  'formula',
  'lifecycles',
  'visualising',
  'organising',
  'networks',
  'transformation',
  'intelligence',
  'popper',
  'use-cases',
  'bumponomics',
  'references'
]

const expandAll = () => {
  openedPanels.value = [...allChapterIds]
}

const collapseAll = () => {
  openedPanels.value = []
}

const togglePanel = (id) => {
  if (openedPanels.value.includes(id)) {
    openedPanels.value = openedPanels.value.filter((ch) => ch !== id)
  } else {
    openedPanels.value.push(id)
  }
}

const isOpen = (id) => openedPanels.value.includes(id)

const printDocument = () => {
  if (typeof window !== 'undefined') {
    expandAll()
    setTimeout(() => {
      window.print()
    }, 200)
  }
}

const cases = [
  {
    category: 'Personal',
    icon: '👤',
    title: 'Parenting a Teenager',
    summary: 'A home struggling with a teenager\'s excessive screen time, leading to constant challenges, rule-breaking, and a breakdown of offline family time. The family attempts to set screen boundaries, but it triggers school-wide social FOMO and isolation.',
    formula: 'Place: Household & school environment | Participants: Parents & teenager | Problems: Excessive digital screen-time addiction',
    diverge: 'Diverge on boundaries (app locks, contracts, rules)',
    converge: 'Converge on a shared charging station in the kitchen.',
    emergent: 'Peer isolation and FOMO at school due to offline restrictions (starts the next PTO cycle).'
  },
  {
    category: 'Personal',
    icon: '💼',
    title: 'Being Unemployed',
    summary: 'A young adult struggling with long-term unemployment and a loss of direction. Standard resume submissions fail to yield callbacks, leading to isolation and financial distress, which prompts them to start a community upskilling network.',
    formula: 'Place: Residence & job portals | Participants: Job seeker & recruiters | Problems: Income loss & isolation',
    diverge: 'Diverge on random applications',
    converge: 'Converge on creating a local peer upskilling and support circle.',
    emergent: 'Scaling the support circle turns it into an unregulated cooperative business, introducing legal and tax compliance problems (starts the next PTO cycle).'
  },
  {
    category: 'Personal',
    icon: '🌱',
    title: 'Dealing with Depression',
    summary: 'An individual struggling with chronic clinical depression and lethargy. Daily tasks feel insurmountable, creating friction with family and career duties, leading them to start a micro-step routine journaling method.',
    formula: 'Place: Bedroom & therapist offices | Participants: Individual & therapist | Problems: Lethargy & withdrawal',
    diverge: 'Diverge on trying various heavy medication regimens and routines',
    converge: 'Converge on a low-barrier, micro-step daily checklist.',
    emergent: 'Becoming overly dependent on strict micro-routine checklists, causing anxiety when unexpected schedule changes arise (starts the next PTO cycle).'
  },
  {
    category: 'Professional',
    icon: '🚀',
    title: 'Sending Humans to Mars',
    summary: 'A multi-year crewed mission transit to the Martian surface plagued by fatal space radiation hazards. Shielding designs must protect astronaut DNA, but the chosen solution creates crop contamination problems upon landing.',
    formula: 'Place: Transit spacecraft & Martian surface | Participants: Astronauts, NASA & SpaceX | Problems: Fatal solar radiation hazards',
    diverge: 'Diverge on shielding materials (regolith, lead, water)',
    converge: 'Converge to water-wall shields to protect astronaut DNA.',
    emergent: 'Martian soil perchlorates contaminate greenhouse crops (starts the next PTO cycle).'
  },
  {
    category: 'Professional',
    icon: '💡',
    title: 'Starting a Business',
    summary: 'An entrepreneur launching a green energy startup. Developing the initial MVP requires high capital, forcing them to take seed funding which compromises their product timeline.',
    formula: 'Place: Co-working hubs & boardrooms | Participants: Founders & seed investors | Problems: High capital constraints',
    diverge: 'Diverge on custom manufacturing',
    converge: 'Converge to a modular off-the-shelf component prototype to secure funding.',
    emergent: 'Venture investors demand rapid commercial growth, compromising the product\'s ecological standards (starts the next PTO cycle).'
  },
  {
    category: 'Social',
    icon: '🌍',
    title: 'Global Climate Action',
    summary: 'Nations and corporations struggling to curb rising global carbon emissions. Policy systems diverge on taxes and solar incentives, converging on regional cap-and-trade networks which trigger international trade tariff wars.',
    formula: 'Place: International policy forums & ecosystems | Participants: World leaders, corporations, citizens | Problems: Carbon emission overshoot',
    diverge: 'Diverge on localized punitive taxes vs subsidies',
    converge: 'Converge on regional carbon cap-and-trade networks.',
    emergent: 'Carbon border adjustment tariffs trigger retaliatory trade disputes between developing and developed nations (starts the next PTO cycle).'
  }
]
</script>

<template>
  <div class="white-paper-container">
    <!-- Header Controls -->
    <div class="wp-toolbar">
      <div class="wp-toolbar-left">
        <span class="wp-toolbar-title">White Paper Chapters</span>
        <span class="wp-toolbar-counter">({{ openedPanels.length }} of {{ allChapterIds.length }} expanded)</span>
      </div>
      <div class="wp-toolbar-actions">
        <button class="wp-btn wp-btn-primary" @click="printDocument">🖨️ Print / Save PDF</button>
        <button class="wp-btn wp-btn-secondary" @click="expandAll">Expand All</button>
        <button class="wp-btn wp-btn-secondary" @click="collapseAll">Collapse All</button>
      </div>
    </div>

    <!-- Chapter 00: Executive Summary -->
    <div class="wp-chapter" :class="{ 'is-open': isOpen('executive-summary') }">
      <div class="wp-chapter-header" @click="togglePanel('executive-summary')">
        <div class="wp-chapter-number">00</div>
        <div class="wp-chapter-title-wrap">
          <h3 class="wp-chapter-title">Executive Summary: The BUMPS Foundation</h3>
          <p class="wp-chapter-subtitle">A Universal Discipline for Intentional Problem Transformation</p>
        </div>
        <span class="wp-toggle-icon">{{ isOpen('executive-summary') ? '−' : '+' }}</span>
      </div>
      <div v-show="isOpen('executive-summary')" class="wp-chapter-body">
        <div class="wp-highlight-card">
          <h4>A Call for Better Problems</h4>
          <p>
            BUMPS introduces a universal problem-solving and transformation paradigm for individuals, organizations, and global systems. 
            Human and organizational fulfillment stems not from the illusion of eliminating all friction, but from focusing collective talent, agency, and resources on the frontiers that truly matter: transforming dynamic, interconnected problematic situations into compound progress.
          </p>
          <p>
            An obstacle is a bump when it intersects an intended trajectory. Progress requires understanding how friction points emerge, mapping the multi-perspective problem landscape, and deploying deliberate transformation strategies.
          </p>
        </div>

        <div class="wp-cards-grid">
          <div class="wp-subcard">
            <span class="wp-subcard-tag">FOUNDATIONAL IDENTITY</span>
            <h4>Big Unsolved Meaningful Problems worth Solving®</h4>
            <p>Our registered trademark and original thesis: human and organizational fulfillment stems not from eliminating all friction, but from focusing collective talent on the frontiers that truly matter.</p>
          </div>
          <div class="wp-subcard">
            <span class="wp-subcard-tag">EVOLVED REALIZATION</span>
            <h4>Big UnTransformed Meaningful Problematic Situations™</h4>
            <p>Our evolved systemic understanding: real-world challenges are rarely neat, isolated puzzles with singular answers. They are dynamic situations that must be modeled, aligned, and transformed over time.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Chapter 01: The Core Axiom -->
    <div class="wp-chapter" :class="{ 'is-open': isOpen('axiom') }">
      <div class="wp-chapter-header" @click="togglePanel('axiom')">
        <div class="wp-chapter-number">01</div>
        <div class="wp-chapter-title-wrap">
          <h3 class="wp-chapter-title">The Core Axiom: All Life is Problem Transforming</h3>
          <p class="wp-chapter-subtitle">Why Friction is the Raw Kinetic Fuel of Human Evolution</p>
        </div>
        <span class="wp-toggle-icon">{{ isOpen('axiom') ? '−' : '+' }}</span>
      </div>
      <div v-show="isOpen('axiom')" class="wp-chapter-body">
        <blockquote class="wp-quote">
          "Problems act as a societal magnetism—their polarization, drawing us together to coordinate, collaborate, and cooperate, or pushing us apart to compete, is the primary force that pulls humanity out of isolation. Because these magnetic fields of conflict and friction compel us to act, they determine our progress."
        </blockquote>

        <div class="wp-cards-grid mb-4">
          <div class="wp-subcard">
            <h4>📈 No Problems, No Progress</h4>
            <p>Progress is not the utopian fantasy of a friction-free existence. True advancement is the continual upgrading of the quality of problems we confront. When we eliminate low-level administrative, operational, or emotional friction, we unlock collective ingenuity to tackle higher-order frontiers.</p>
          </div>
          <div class="wp-subcard">
            <h4>💼 No Problems, No Business</h4>
            <p>Every viable commercial enterprise in human history exists for one reason: to absorb, simplify, or transform a problem on behalf of someone else. Without an acute problematic situation, there is no demand, no value creation, and no economic exchange.</p>
          </div>
        </div>

        <div class="wp-highlight-card">
          <h4>The Etymology of "Problem": What Lies Before Us</h4>
          <p>
            The word <em>problem</em> traces back to the Ancient Greek noun <strong>próblēma</strong> (<em>πρόβλημα</em>), meaning "something put forward or proposed."
            It derives from the verb <em>proballein</em>, combining <strong>pro-</strong> ("forward") and <strong>ballein</strong> ("to throw")—literally meaning
            <strong>"something thrown out in front of you"</strong> as a challenge, hurdle, or barrier.
          </p>
          <p>
            Problems are not dead-ends or moral failings; they are what naturally emerges in front of you as you move toward a destination—an invitation to observe, engage, and transform.
          </p>
        </div>

        <div class="wp-ackoff-card">
          <h4>The Course-Correction Rule: Getting Better Beats Being Right</h4>
          <blockquote class="wp-inline-quote">
            "It is better to do the right thing wrong than the wrong thing right. If you do the wrong thing right, you become more wrong. If you do the right thing wrong, you can correct it and become more right."
            <cite>— Russell L. Ackoff, Systems Thinking Pioneer</cite>
          </blockquote>
          <p>Traditional management often fixates on executing flawed plans with flawless precision. BUMPS builds upon this systems-thinking insight: progress is an ongoing journey of deliberate course-correction.</p>
        </div>
      </div>
    </div>

    <!-- Chapter 02: The BUMPS Formula -->
    <div class="wp-chapter" :class="{ 'is-open': isOpen('formula') }">
      <div class="wp-chapter-header" @click="togglePanel('formula')">
        <div class="wp-chapter-number">02</div>
        <div class="wp-chapter-title-wrap">
          <h3 class="wp-chapter-title">The BUMPS Formula: Places, Participants & Problems</h3>
          <p class="wp-chapter-subtitle">Directional Momentum Governed by Concrete Variables</p>
        </div>
        <span class="wp-toggle-icon">{{ isOpen('formula') ? '−' : '+' }}</span>
      </div>
      <div v-show="isOpen('formula')" class="wp-chapter-body">
        <div class="wp-formula-display">
          <span class="formula-math">Progress (&plusmn;) = f( Places, Participants, Problems )</span>
          <span class="formula-caption">Directional momentum as an interactive function of boundaries, agency, and friction points</span>
        </div>

        <div class="wp-cards-grid mb-6">
          <div class="wp-subcard">
            <h4>1. Places (Spaces)</h4>
            <p><strong>The Contextual Boundaries:</strong> Every human interaction occurs within a defined space: physical (factory, hospital, ecosystem) or logical (project, mindset, domain). Tiers: <em>Personal &bull; Private &bull; Public</em>.</p>
          </div>
          <div class="wp-subcard">
            <h4>2. Participants</h4>
            <p><strong>The Conscious Actors:</strong> Entities with agency, subjective values, cultural backgrounds, and finite resources—employees, customers, leaders, family, and autonomous AI agents.</p>
          </div>
          <div class="wp-subcard">
            <h4>3. Problems (Bumps)</h4>
            <p><strong>The Dynamic Friction:</strong> Friction points that arise whenever participants interact across places. Bumps function either as positive catalysts for growth or negative bottlenecks driving decay.</p>
          </div>
        </div>

        <h4>Points of View (POVs): Multi-Perspective Triangulation</h4>
        <p>
          In complex systems, objective reality is inaccessible from a single vantage point. The engineer sees technical latency; the CFO sees cash burn; the user sees a broken promise. None are wrong, but none possess the whole truth.
          BUMPS enables participants to articulate distinct <strong>Points of View (POVs)</strong>. By overlaying and connecting these viewpoints in a shared graph, teams achieve <strong>multi-perspective triangulation</strong>—revealing the hidden root causes that no single stakeholder could diagnose alone.
        </p>
      </div>
    </div>

    <!-- Chapter 03: Life Cycles & Curve Jumps -->
    <div class="wp-chapter" :class="{ 'is-open': isOpen('lifecycles') }">
      <div class="wp-chapter-header" @click="togglePanel('lifecycles')">
        <div class="wp-chapter-number">03</div>
        <div class="wp-chapter-title-wrap">
          <h3 class="wp-chapter-title">Life Cycles & Curve Jumps: Surviving, Thriving & Renewing</h3>
          <p class="wp-chapter-subtitle">The S-Curve Dynamic and the Strategic Necessity of Metamorphosis</p>
        </div>
        <span class="wp-toggle-icon">{{ isOpen('lifecycles') ? '−' : '+' }}</span>
      </div>
      <div v-show="isOpen('lifecycles')" class="wp-chapter-body">
        <p>All living systems cycle through natural phases of birth, growth, maturity, and renewal. BUMPS models this rhythm as a continuous six-state lifecycle:</p>
        <SCurveDiagram />
        <p>
          The critical strategic insight of BUMPS is that <strong>waiting for demise before attempting change is fatal</strong>. When an organization or person reaches the peak of an S-curve, they must execute a <strong>Curve Jump</strong> (<em>Metamorphosing</em>)—a proactive transformation that leverages current strength to launch a fresh curve of renewal.
        </p>
      </div>
    </div>

    <!-- Chapter 04: Visualising Progress -->
    <div class="wp-chapter" :class="{ 'is-open': isOpen('visualising') }">
      <div class="wp-chapter-header" @click="togglePanel('visualising')">
        <div class="wp-chapter-number">04</div>
        <div class="wp-chapter-title-wrap">
          <h3 class="wp-chapter-title">Visualising Progress: Dynamic Fitness Landscapes & Opportunity Space</h3>
          <p class="wp-chapter-subtitle">Making Friction Visible, Accessible, and Actionable</p>
        </div>
        <span class="wp-toggle-icon">{{ isOpen('visualising') ? '−' : '+' }}</span>
      </div>
      <div v-show="isOpen('visualising')" class="wp-chapter-body">
        <div class="wp-highlight-card">
          <h4>BUMPS makes progress visible, accessible, and actionable.</h4>
          <p>Most human systems stall not from a lack of motivation, but from topological blindness. When conflicting perspectives and systemic bottlenecks remain trapped in flat text documents, the underlying terrain of cause and effect stays invisible.</p>
        </div>
        <div class="wp-cards-grid">
          <div class="wp-subcard">
            <h4>Dynamic 2D & 3D Maps</h4>
            <p>2D layouts reveal relational clustering; 3D elevations expose systemic hierarchies and multi-layered dependencies.</p>
          </div>
          <div class="wp-subcard">
            <h4>Fitness Landscape Contours</h4>
            <p>Problematic situations are contours, friction points, gradients, and energy barriers in an evolving multi-agent fitness landscape.</p>
          </div>
          <div class="wp-subcard">
            <h4>Escaping Progress Traps</h4>
            <p>A progress trap occurs when a team ascends a local peak that feels like success but isolates them from higher-order breakthroughs. Spatial mapping exposes dead ends before resources are depleted.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Chapter 05: Ways of Organising -->
    <div class="wp-chapter" :class="{ 'is-open': isOpen('organising') }">
      <div class="wp-chapter-header" @click="togglePanel('organising')">
        <div class="wp-chapter-number">05</div>
        <div class="wp-chapter-title-wrap">
          <h3 class="wp-chapter-title">Ways of Organising (WoO), Swarms & Game Theory</h3>
          <p class="wp-chapter-subtitle">The 5 Modes of Human Assembly around Shared Problems</p>
        </div>
        <span class="wp-toggle-icon">{{ isOpen('organising') ? '−' : '+' }}</span>
      </div>
      <div v-show="isOpen('organising')" class="wp-chapter-body">
        <p>Human assembly is not a simplistic binary between competition and cooperation. BUMPS models five distinct <strong>Ways of Organising (WoO)</strong>:</p>
        <div class="wp-cards-grid mb-6">
          <div class="wp-subcard">
            <h4>1. Cooperate</h4>
            <p>Shared goodwill and informal alignment to support common goals without formal structural merger.</p>
          </div>
          <div class="wp-subcard">
            <h4>2. Coordinate</h4>
            <p>Harmonizing independent schedules, activities, and resource flows to prevent collisions.</p>
          </div>
          <div class="wp-subcard">
            <h4>3. Collaborate</h4>
            <p>Deep joint creation and shared risk-taking, pooling distinct competencies to transform an obstacle.</p>
          </div>
          <div class="wp-subcard">
            <h4>4. Coopete</h4>
            <p>Simultaneous cooperation and competition—cooperating on shared baseline infrastructure while competing on services.</p>
          </div>
          <div class="wp-subcard">
            <h4>5. Compete</h4>
            <p>Rivalrous pursuit of finite outcomes or market leadership, driving high urgency and acute stress testing.</p>
          </div>
        </div>
        <p>
          <strong>All organizations are temporary by nature.</strong> An enterprise is merely a vehicle designed to transform a specific set of problematic situations. When the problem dissolves, the organization must adapt or perish. BUMPS enables the rise of <em>Problem-Transforming Swarms</em>: fluid, agile networks that assemble around a friction point and self-reconfigure when the transformation is achieved.
        </p>
      </div>
    </div>

    <!-- Chapter 06: Problem Transforming Networks -->
    <div class="wp-chapter" :class="{ 'is-open': isOpen('networks') }">
      <div class="wp-chapter-header" @click="togglePanel('networks')">
        <div class="wp-chapter-number">06</div>
        <div class="wp-chapter-title-wrap">
          <h3 class="wp-chapter-title">Problem Transforming Networks</h3>
          <p class="wp-chapter-subtitle">Purpose-Driven Connectivity Across Personal, Professional, and Societal Scales</p>
        </div>
        <span class="wp-toggle-icon">{{ isOpen('networks') ? '−' : '+' }}</span>
      </div>
      <div v-show="isOpen('networks')" class="wp-chapter-body">
        <blockquote class="wp-quote">
          "Every time you interact with BUMPS, you interact with purpose. Every interaction helps you progress. Your micro actions lead to macro movements!"
        </blockquote>
        <BumpscopeDiagram />
      </div>
    </div>

    <!-- Chapter 07: Transformation Toolkit -->
    <div class="wp-chapter" :class="{ 'is-open': isOpen('transformation') }">
      <div class="wp-chapter-header" @click="togglePanel('transformation')">
        <div class="wp-chapter-number">07</div>
        <div class="wp-chapter-title-wrap">
          <h3 class="wp-chapter-title">The Transformation Toolkit: 6 Strategies & The Triple Diamond</h3>
          <p class="wp-chapter-subtitle">Moving Beyond Static Solutions to Dynamic State Transformations (R-ARSED)</p>
        </div>
        <span class="wp-toggle-icon">{{ isOpen('transformation') ? '−' : '+' }}</span>
      </div>
      <div v-show="isOpen('transformation')" class="wp-chapter-body">
        <p>
          Linear engineering treats challenges as puzzles with single answers. But human and economic systems are <em>wicked systems</em>: intervening transforms the system into a new state. That is why BUMPS is built on the <strong>PTO Process: Problem &rarr; Transformation &rarr; Outcome</strong>.
        </p>
        <TripleDiamondDiagram />
        <h4>The Six Transformation Strategies (R-ARSED)</h4>
        <div class="wp-cards-grid mb-6">
          <div class="wp-subcard">
            <h4>1. Absolve</h4>
            <p>Bypass or ignore the problem by altering your course so that it no longer crosses your path.</p>
          </div>
          <div class="wp-subcard">
            <h4>2. Dissolve</h4>
            <p>Redesign the underlying architecture of the system so the friction point ceases to exist entirely.</p>
          </div>
          <div class="wp-subcard">
            <h4>3. Resolve</h4>
            <p>Find a pragmatic, satisfying compromise (satisficing) that works adequately under current constraints.</p>
          </div>
          <div class="wp-subcard">
            <h4>4. Solve</h4>
            <p>Apply analytical, mathematical, or clinical optimization to engineer an optimal answer.</p>
          </div>
          <div class="wp-subcard">
            <h4>5. Evolve</h4>
            <p>Adapt and grow capabilities so that what was once a debilitating obstacle transforms into a strategic advantage.</p>
          </div>
          <div class="wp-subcard">
            <h4>6. Revolve</h4>
            <p>Refract the situation through completely alternate stakeholder POVs to reveal unexpected transformation pathways.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Chapter 08: Human Intelligence First -->
    <div class="wp-chapter" :class="{ 'is-open': isOpen('intelligence') }">
      <div class="wp-chapter-header" @click="togglePanel('intelligence')">
        <div class="wp-chapter-number">08</div>
        <div class="wp-chapter-title-wrap">
          <h3 class="wp-chapter-title">Human Intelligence (HI) First: Moving from LLMs to LLNs</h3>
          <p class="wp-chapter-subtitle">Preserving Human Agency, Provenance, and Sovereignty in an AI Era</p>
        </div>
        <span class="wp-toggle-icon">{{ isOpen('intelligence') ? '−' : '+' }}</span>
      </div>
      <div v-show="isOpen('intelligence')" class="wp-chapter-body">
        <div class="wp-cards-grid mb-6">
          <div class="wp-subcard wp-danger-card">
            <span class="wp-subcard-tag">CONVENTIONAL PARADIGM</span>
            <h4>LLMs: Synthetic Flattening</h4>
            <p>Monolithic LLMs predict the statistically most probable next token. When confronted with disagreeing human viewpoints, an LLM averages them into a homogenized synthetic response, erasing nuance and manufacturing false consensus.</p>
          </div>
          <div class="wp-subcard wp-brand-card">
            <span class="wp-subcard-tag">THE BUMPS ADVANCEMENT</span>
            <h4>LLNs: Preserving Diversity</h4>
            <p>Large Language Networks (LLNs) map distinct Points of View (POVs) without erasing their boundaries. AI acts as an auxiliary reasoning lens to surface hidden relationships, while human agency and moral accountability remain intact.</p>
          </div>
        </div>
        <div class="wp-highlight-card">
          <h4>Model Neutrality & Bring-Your-Own-Key (BYOK)</h4>
          <p>To protect privacy and intellectual freedom, BUMPS enforces strict model neutrality: connect your own API credentials for any foundation model (Google Gemini, Anthropic Claude, OpenAI, or local open-weights). Your prompts and graphs are never pooled to train monolithic third-party models.</p>
        </div>
      </div>
    </div>

    <!-- Chapter 09: The Standing Challenge -->
    <div class="wp-chapter" :class="{ 'is-open': isOpen('popper') }">
      <div class="wp-chapter-header" @click="togglePanel('popper')">
        <div class="wp-chapter-number">09</div>
        <div class="wp-chapter-title-wrap">
          <h3 class="wp-chapter-title">The Standing Challenge: Testing Ideas & Popperian Falsifiability</h3>
          <p class="wp-chapter-subtitle">Our Open Invitation to Challenge the BUMPS Ontology</p>
        </div>
        <span class="wp-toggle-icon">{{ isOpen('popper') ? '−' : '+' }}</span>
      </div>
      <div v-show="isOpen('popper')" class="wp-chapter-body">
        <div class="wp-challenge-box">
          <div class="wp-challenge-header">⚔️ Our Standing Open Challenge</div>
          <blockquote class="wp-quote">
            "Can you identify any problem in nature, human history, commerce, governance, or technology that cannot be expressed as an interaction between Places, Participants, and Problems?"
          </blockquote>
          <p>
            If you can present a real-world friction point that breaks this ontology—that exists outside of conceptual or physical boundaries (Places), without conscious or systemic actors (Participants), and without path-dependent stress points (Problems)—we invite you to submit it. A framework grows stronger only when tested at its boundaries.
          </p>
        </div>
      </div>
    </div>

    <!-- Chapter 10: Use-Cases -->
    <div class="wp-chapter" :class="{ 'is-open': isOpen('use-cases') }">
      <div class="wp-chapter-header" @click="togglePanel('use-cases')">
        <div class="wp-chapter-number">10</div>
        <div class="wp-chapter-title-wrap">
          <h3 class="wp-chapter-title">Use-Cases: The Universal Scope</h3>
          <p class="wp-chapter-subtitle">Real-World Case Studies across Personal, Professional, and Societal Scales</p>
        </div>
        <span class="wp-toggle-icon">{{ isOpen('use-cases') ? '−' : '+' }}</span>
      </div>
      <div v-show="isOpen('use-cases')" class="wp-chapter-body">
        <p class="mb-4">
          All problematic situations—regardless of domain or scale—can be modeled and resolved using the BUMPS PTO cycle. Explore empirical applications:
        </p>
        <div class="wp-cases-grid">
          <div v-for="(item, idx) in cases" :key="idx" class="wp-case-card">
            <div class="wp-case-badge">{{ item.category }}</div>
            <h4 class="wp-case-title">{{ item.icon }} {{ item.title }}</h4>
            <p class="wp-case-summary">{{ item.summary }}</p>
            <div class="wp-case-formula"><strong>Formula:</strong> {{ item.formula }}</div>
            <div class="wp-case-cycle">
              <div><strong>Dynamic:</strong> {{ item.diverge }} &rarr; {{ item.converge }}</div>
              <div class="wp-case-emergent"><strong>Emergent:</strong> {{ item.emergent }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Chapter 11: BUMPONOMICS -->
    <div class="wp-chapter" :class="{ 'is-open': isOpen('bumponomics') }">
      <div class="wp-chapter-header" @click="togglePanel('bumponomics')">
        <div class="wp-chapter-number">11</div>
        <div class="wp-chapter-title-wrap">
          <h3 class="wp-chapter-title">BUMPONOMICS: A Viable Economic Model (VEM)</h3>
          <p class="wp-chapter-subtitle">From Extractive Economics to Environmental Enrichment</p>
        </div>
        <span class="wp-toggle-icon">{{ isOpen('bumponomics') ? '−' : '+' }}</span>
      </div>
      <div v-show="isOpen('bumponomics')" class="wp-chapter-body">
        <blockquote class="wp-quote">
          "A scalable, recursive framework exploring how individuals, organizations, and societies can transform systemic pressures into evolutionary enrichment."
        </blockquote>
        <p>Bumponomics proves that problems are not anomalies or errors to be avoided, but the raw kinetic fuel of systemic progress. It operates recursively across three scales:</p>
        <div class="wp-cards-grid mb-6">
          <div class="wp-subcard">
            <span class="wp-subcard-tag">THE MICRO LEVEL</span>
            <h4>Individuals</h4>
            <p>Harness environmental pressures as raw fuel to metabolize daily problems into personal breakthroughs and elevate your state of being.</p>
          </div>
          <div class="wp-subcard">
            <span class="wp-subcard-tag">THE MESO LEVEL</span>
            <h4>Organisations</h4>
            <p>Teams and enterprises align collective energy, overcome structural blockages, and navigate turbulence through unified problem-transforming playbooks.</p>
          </div>
          <div class="wp-subcard">
            <span class="wp-subcard-tag">THE MACRO LEVEL</span>
            <h4>Societies</h4>
            <p>Mastering the mechanics of progress at smaller scales yields a visionary architecture for resolving massive, systemic planetary challenges.</p>
          </div>
        </div>
        <h4>The Three Vectors of Progress</h4>
        <ol class="wp-vectors-list">
          <li><strong>Improved Thinking:</strong> Words shape thought and brain chemistry. Learning a precise, practical vocabulary cuts through drama to map underlying structural pressures.</li>
          <li><strong>Improved Behaviours:</strong> Deploying the PTO Process (Problems &rarr; Transformations &rarr; Outcomes) creates compounding positive progress across scales.</li>
          <li><strong>Improved Outcomes:</strong> Executing new structural plays leads to better decisions that elevate wellbeing and societal resilience.</li>
        </ol>
      </div>
    </div>

    <!-- Chapter 12: Scholarly Bibliography -->
    <div class="wp-chapter" :class="{ 'is-open': isOpen('references') }">
      <div class="wp-chapter-header" @click="togglePanel('references')">
        <div class="wp-chapter-number">12</div>
        <div class="wp-chapter-title-wrap">
          <h3 class="wp-chapter-title">References & Foundational Epistemology</h3>
          <p class="wp-chapter-subtitle">Scholarly Citations & Systems Science Cornerstones</p>
        </div>
        <span class="wp-toggle-icon">{{ isOpen('references') ? '−' : '+' }}</span>
      </div>
      <div v-show="isOpen('references')" class="wp-chapter-body">
        <div class="wp-ref-item">
          <strong>[1] Popper, K. R. (1999).</strong> <em>All Life is Problem Solving.</em> London: Routledge.
          <p>Foundational epistemological treatise establishing problem-solving as the fundamental evolutionary mechanic of living organisms.</p>
        </div>
        <div class="wp-ref-item">
          <strong>[2] Ackoff, R. L. (1974).</strong> <em>Redesigning the Future: A Systems Approach to Societal Problems.</em> New York: John Wiley & Sons.
          <p>Introduces the four treatments of problems (Absolution, Resolution, Solution, Dissolution) and the primacy of systemic course correction.</p>
        </div>
        <div class="wp-ref-item">
          <strong>[3] Simon, H. A. (1956).</strong> <em>Rational choice and the structure of the environment.</em> Psychological Review, 63(2), 129–138.
          <p>Pioneered the concept of "satisficing"—seeking pragmatic, satisfactory outcomes under bounded rationality rather than unreachable perfection.</p>
        </div>
        <div class="wp-ref-item">
          <strong>[4] Rittel, H. W. J., & Webber, M. M. (1973).</strong> <em>Dilemmas in a general theory of planning.</em> Policy Sciences, 4(2), 155–169.
          <p>Codified the theory of "wicked problems"—challenges that cannot be definitively solved, only transformed into secondary states.</p>
        </div>
        <div class="wp-ref-item">
          <strong>[5] Banathy, B. H. (1996).</strong> <em>Designing Social Systems in a Changing World.</em> New York: Plenum Press.
          <p>Explores multi-stakeholder participatory design, boundary definition, and evolutionary guidance in complex human systems.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.white-paper-container {
  margin: 2rem 0;
}

.wp-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1rem 1.25rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  margin-bottom: 2rem;
}

.wp-toolbar-left {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
}

.wp-toolbar-title {
  font-weight: 800;
  font-size: 1.1rem;
  color: var(--vp-c-text-1);
}

.wp-toolbar-counter {
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

.wp-toolbar-actions {
  display: flex;
  gap: 0.5rem;
}

.wp-btn {
  padding: 6px 14px;
  font-size: 0.85rem;
  font-weight: 700;
  border-radius: 9999px;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid transparent;
}

.wp-btn-primary {
  background: var(--vp-c-brand-1);
  color: #fff;
}
.wp-btn-primary:hover {
  background: var(--vp-c-brand-2);
}

.wp-btn-secondary {
  background: var(--vp-c-bg-mute);
  color: var(--vp-c-text-1);
  border-color: var(--vp-c-divider);
}
.wp-btn-secondary:hover {
  background: var(--vp-c-bg);
  border-color: var(--vp-c-brand-1);
}

.wp-chapter {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  margin-bottom: 1.25rem;
  overflow: hidden;
  transition: border-color 0.2s;
}

.wp-chapter.is-open {
  border-color: var(--vp-c-brand-1);
}

.wp-chapter-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem 1.5rem;
  cursor: pointer;
  user-select: none;
}

.wp-chapter-header:hover {
  background: var(--vp-c-bg-mute);
}

.wp-chapter-number {
  font-family: monospace;
  font-size: 1.25rem;
  font-weight: 900;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 4px 10px;
  border-radius: 8px;
}

.wp-chapter-title-wrap {
  flex: 1;
}

.wp-chapter-title {
  font-size: 1.2rem;
  font-weight: 800;
  margin: 0;
  color: var(--vp-c-text-1);
}

.wp-chapter-subtitle {
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
  margin: 2px 0 0;
}

.wp-toggle-icon {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
  width: 2rem;
  text-align: center;
}

.wp-chapter-body {
  padding: 1.5rem;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.wp-quote {
  border-left: 4px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 1rem 1.25rem;
  margin: 1rem 0;
  font-style: italic;
  color: var(--vp-c-text-1);
  border-radius: 0 8px 8px 0;
}

.wp-cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
  margin: 1rem 0;
}

.wp-subcard {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 1.25rem;
}

.wp-subcard h4 {
  margin: 0 0 0.5rem;
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--vp-c-text-1);
}

.wp-subcard p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.wp-subcard-tag {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: var(--vp-c-brand-1);
  margin-bottom: 0.25rem;
}

.wp-highlight-card {
  background: var(--vp-c-brand-soft);
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 1.25rem;
  margin: 1rem 0;
}

.wp-highlight-card h4 {
  margin: 0 0 0.5rem;
  color: var(--vp-c-brand-1);
  font-size: 1.1rem;
}

.wp-highlight-card p {
  margin: 0 0 0.5rem;
  font-size: 0.95rem;
  line-height: 1.6;
}

.wp-highlight-card p:last-child {
  margin-bottom: 0;
}

.wp-ackoff-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 1.25rem;
  margin: 1rem 0;
}

.wp-ackoff-card h4 {
  margin: 0 0 0.5rem;
  font-size: 1.05rem;
}

.wp-inline-quote {
  border-left: 3px solid #f59e0b;
  padding-left: 1rem;
  margin: 0.5rem 0;
  font-style: italic;
  font-size: 0.95rem;
  color: var(--vp-c-text-1);
}

.wp-inline-quote cite {
  display: block;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
  margin-top: 4px;
}

.wp-formula-display {
  text-align: center;
  background: var(--vp-c-brand-soft);
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 1.5rem;
  margin: 1.5rem 0;
}

.formula-math {
  display: block;
  font-size: 1.5rem;
  font-weight: 900;
  font-family: monospace;
  color: var(--vp-c-brand-1);
  margin-bottom: 0.5rem;
}

.formula-caption {
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

.wp-danger-card {
  border-color: rgba(239, 68, 68, 0.4);
}
.wp-brand-card {
  border-color: var(--vp-c-brand-1);
}

.wp-challenge-box {
  background: rgba(239, 68, 68, 0.05);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin: 1rem 0;
}

.wp-challenge-header {
  font-size: 1.15rem;
  font-weight: 900;
  color: #ef4444;
  margin-bottom: 0.75rem;
}

.wp-cases-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.25rem;
}

.wp-case-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 1.25rem;
}

.wp-case-badge {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 2px 8px;
  border-radius: 9999px;
  margin-bottom: 0.5rem;
}

.wp-case-title {
  margin: 0 0 0.5rem;
  font-size: 1.1rem;
  font-weight: 800;
}

.wp-case-summary {
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  margin-bottom: 0.75rem;
  line-height: 1.5;
}

.wp-case-formula {
  font-size: 0.8rem;
  font-family: monospace;
  background: var(--vp-c-bg-mute);
  padding: 6px 8px;
  border-radius: 6px;
  margin-bottom: 0.5rem;
  color: var(--vp-c-text-1);
}

.wp-case-cycle {
  font-size: 0.85rem;
  line-height: 1.45;
}

.wp-case-emergent {
  color: var(--vp-c-brand-1);
  margin-top: 4px;
}

.wp-vectors-list {
  padding-left: 1.5rem;
  line-height: 1.7;
}

.wp-ref-item {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 0.85rem 1rem;
  margin-bottom: 0.75rem;
  font-size: 0.9rem;
}

.wp-ref-item p {
  margin: 0.25rem 0 0;
  color: var(--vp-c-text-2);
  font-size: 0.85rem;
}

@media print {
  .wp-toolbar {
    display: none !important;
  }
  .wp-chapter-body {
    display: block !important;
  }
}
</style>
