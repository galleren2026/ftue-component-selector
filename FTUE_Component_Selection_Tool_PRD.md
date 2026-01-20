# Product Requirements: FTUE Component Selection Tool (FEAT-XXXX)

## Executive Summary

### Problem Statement
Audible Product Managers, UX Designers, and Product Marketing Partners currently lack a standardized framework for selecting appropriate promotional components from the Audible Design System (Mosaic) when launching new features. While the design system provides various components at https://mosaic.audible.amazon.dev/, there are no established guidelines that map feature priority levels (rock/pebble/sand) to specific component types based on expected customer impact.

This gap creates several critical risks:
- **Inconsistent user experience**: Features of varying importance may receive disproportionate visual prominence
- **Component overuse**: Without clear guardrails, teams may default to high-visibility components regardless of feature significance
- **Design system integrity**: The absence of usage rules undermines the design system's core objective of preventing user overwhelm and maintaining a cohesive app experience
- **Decision paralysis**: Teams lack clear criteria for component selection, leading to inefficient decision-making processes

### Solution Overview
An interactive web-based Component Selection Tool embedded within the Mosaic Design System site that uses a weighted decision matrix to recommend optimal FTUE (First-Time User Experience) components. The tool will guide users through a structured evaluation process, scoring features against 5 key criteria to generate data-driven component recommendations.

### Business Impact
- **Efficiency Gain**: Reduce component selection decision time from days to minutes (Target: 80% reduction)
- **UX Consistency**: Standardize promotional component usage across 100+ annual feature launches
- **Design System Adoption**: Increase appropriate component usage by 60% within first 6 months
- **User Experience**: Reduce customer complaints about promotional overload by 40%
- **Resource Optimization**: Prevent engineering rework from inappropriate component selection

---

## Objective

Build an interactive, web-based Component Selection Tool that enables Product Managers, Product Marketing Managers, and UX Designers to quickly identify appropriate FTUE components for their features through a weighted decision matrix approach that evaluates:
- Customer impact and retention potential
- Time-to-value acceleration
- Development complexity
- Cognitive load considerations
- Strategic priority alignment (Rock/Pebble/Sand framework)

---

## Hypotheses

**Hypothesis 1: Decision Time Reduction**
- **If** we provide a structured decision matrix tool with automated scoring
- **Then** teams will reduce component selection time by 80%
- **Which will result in** faster feature planning and more efficient cross-functional alignment
- **Because** teams currently spend 2-3 days debating component choices without clear criteria

**Hypothesis 2: UX Consistency**
- **If** we standardize component selection based on weighted criteria
- **Then** feature launches will have consistent promotional treatment relative to their priority
- **Which will result in** improved customer experience and reduced app clutter
- **Because** high-visibility components will be reserved for truly strategic (Rock) features

**Hypothesis 3: Design System Adoption**
- **If** we embed the tool within Mosaic and integrate with existing workflows
- **Then** 80% of PMs will use the tool for FTUE planning within 3 months
- **Which will result in** stronger design system adoption and governance
- **Because** the tool provides immediate value and reduces decision friction

---

## Audience

**Primary Users:**
- **Product Managers (PMT I-III)**: Feature owners responsible for GTM strategy and FTUE planning
- **Product Marketing Managers**: Campaign designers needing promotional component selection
- **UX Designers**: Interface designers implementing FTUE experiences

**Secondary Users:**
- **Design System Team**: Governance and framework maintenance
- **Engineering Leads**: Technical feasibility assessment
- **Product Leadership**: Strategic alignment verification

**Marketplace(s):** All Audible marketplaces (US, UK, DE, FR, IT, ES, AU, CA, IN, JP, BR)

**Platform(s):** Web-based tool accessible on desktop and tablet (minimum 768px width)

---

## Weighted Decision Matrix Framework

### Overview
The Component Selection Tool uses a weighted scoring algorithm that evaluates features across 5 criteria to recommend optimal FTUE components. Each criterion is weighted based on its importance to customer success and business objectives.

### Scoring Criteria

| # | Criterion | Weight | Description | Scoring Scale (1-5) |
|---|-----------|--------|-------------|---------------------|
| 1 | **Impact on User Retention** | 30% (High) | How much does this feature increase the likelihood of a user returning? | 1=No impact, 3=Moderate impact, 5=Critical to retention |
| 2 | **Time-to-Value (TTV) Acceleration** | 30% (High) | Does this component help the user experience core value faster? | 1=Delays value, 3=Neutral, 5=Dramatically accelerates |
| 3 | **Development Effort/Complexity** | 15% (Medium) | How much marketing and technical time is needed to build this? | 1=Minimal effort, 3=Moderate effort, 5=Significant effort |
| 4 | **Cognitive Load/Friction** | -10% (Negative) | Does this component overload the user with information or cause frustration? | 1=No friction, 3=Some friction, 5=High friction |
| 5 | **Rock/Pebble/Sand Priority** | 20% (Medium) | Strategic priority level per Audible's 2026 planning framework | Rock=5, Pebble=3, Sand=1 |

**Total Possible Score**: 100 points (before negative friction adjustment)

### Rock/Pebble/Sand Definitions

**Rock Features (Score: 5)**
- Critical to Audible's long-term growth
- Align directly with strategic vision and goals
- May not generate significant in-year revenue but represent most strategic projects
- Create new revenue streams, reach new customer cohorts, pave way for future offerings
- Enable "table stakes" functionality
- Require cross-functional alignment and corporate-level goal tracking

**Pebble Features (Score: 3)**
- Drive significant in-year or multi-year financial/efficiency impact
- Essential for serving existing customer cohorts and growing existing business
- Have functional goals with quarterly reporting
- Prioritized against other roadmap initiatives based on financial impact

**Sand Features (Score: 1)**
- Improve experience for current customers and optimize existing business
- "Gap closers" or short-term measures meeting financial targets
- Ad-hoc promos and feature improvements
- Prioritized at team level with remaining capacity after Rocks and Pebbles
- Continuously update and improve customer experience

### Component Recommendation Thresholds

| Final Score Range | Recommended Components | Typical Use Cases |
|-------------------|------------------------|-------------------|
| **80-100 points** | Bottom Sheet, Coachmark | Rock features: Strategic launches, table stakes functionality, major product pivots |
| **60-79 points** | Feature Education Tile, Bottom Sheet | Pebble features: Significant enhancements, revenue-driving features |
| **40-59 points** | Promotional Tile, Toast | Pebble/Sand features: Meaningful updates, workflow improvements |
| **20-39 points** | Toast, Tooltip | Sand features: Incremental optimizations, minor feature additions |
| **0-19 points** | Tooltip, Passive UI | Sand features: Very minor updates, optional enhancements |

### Calculation Algorithm

```
Final Score = 
  (Retention Score × 0.30) + 
  (TTV Score × 0.30) + 
  (Development Score × 0.15) + 
  (Cognitive Load Score × -0.10) + 
  (Priority Score × 0.20)
```

**Example Calculation:**
- Feature: Immersion Reading (Rock priority)
- Retention: 5 (Critical feature for engagement)
- TTV: 4 (Accelerates reading/listening value)
- Development: 4 (Significant effort, multiple teams)
- Cognitive Load: 3 (Some initial friction learning new interface)
- Priority: 5 (Rock - strategic launch)

**Score**: (5×0.30) + (4×0.30) + (4×0.15) + (3×-0.10) + (5×0.20) = 1.5 + 1.2 + 0.6 - 0.3 + 1.0 = **4.0 / 5.0 = 80 points**

**Recommendation**: Bottom Sheet or Coachmark for comprehensive feature education

---

## FTUE Component Library

### Available Components

| Component | Elevation | Interruptiveness | Best Use Cases | Mosaic Link |
|-----------|-----------|------------------|----------------|-------------|
| **Bottom Sheet** | +3 | High | Strategic feature launches, detailed education, multi-step onboarding | [Link to Mosaic] |
| **Feature Education Tile** | +1 | Medium-High | In-context feature discovery, persistent education, value proposition highlighting | [Link to Mosaic] |
| **Promotional Tile** | +1 | Medium | Feature announcements, campaign promotions, secondary feature highlights | [Link to Mosaic] |
| **Toast** | +3 | Medium-Low | Success confirmations, feature unlocks, brief announcements | [Link to Mosaic] |
| **Tooltip** | Hover | Low | Contextual help, minor feature indicators, inline guidance | [Link to Mosaic] |
| **Coachmark** | +3 | High | Critical workflow changes, table stakes functionality, step-by-step guidance | [Link to Mosaic] |

### Component Selection Guidelines

**Bottom Sheet**
- **When to Use**: Rock features requiring detailed explanation, multi-benefit communication, or user opt-in
- **Approval Required**: Design System + PM Leadership
- **Max Usage**: 1 per major release (quarterly)
- **User Can Dismiss**: Yes, but may retrigger based on behavior
- **Example Use**: Immersion Reading launch, new subscription tier introduction

**Feature Education Tile**
- **When to Use**: Pebble features needing persistent visibility, in-context discovery moments
- **Approval Required**: Design System review
- **Max Usage**: 2-3 per release cycle
- **Placement**: Home, Library, or contextual surfaces
- **Example Use**: Read & Listen catalog expansion, new player controls

**Promotional Tile**
- **When to Use**: Marketing campaigns, feature bundles, secondary feature highlights
- **Approval Required**: Team-level (with Design System guidelines adherence)
- **Max Usage**: Multiple per release (coordinated with marketing calendar)
- **Placement**: Home, category pages, PDPs
- **Example Use**: Seasonal listening challenges, content collection promos

**Toast**
- **When to Use**: Success states, feature unlocks, brief announcements that don't require action
- **Approval Required**: Self-service (following guidelines)
- **Max Usage**: As needed (non-intrusive)
- **Duration**: 3-5 seconds, user-dismissible
- **Example Use**: "You've unlocked badges!", "New chapter available"

**Tooltip**
- **When to Use**: Sand features, contextual help, minor UI improvements
- **Approval Required**: Self-service
- **Max Usage**: As needed for clarity
- **Trigger**: Hover, first use, or question mark icon
- **Example Use**: Playback speed explanation, new icon introduction

**Coachmark**
- **When to Use**: Rock features with critical workflow changes, table stakes functionality requiring step-by-step guidance
- **Approval Required**: Design System + PM Leadership
- **Max Usage**: 1 per major release (use sparingly)
- **Steps**: Maximum 3-4 sequential steps
- **Example Use**: Major player UI redesign, new navigation structure

---

## High-Level Behavior

### Tool Interaction Flow

**Step 1: Landing Page**
- User accesses tool from Mosaic site navigation
- Brief explanation of weighted decision matrix approach
- "Start New Evaluation" CTA button
- Option to view past evaluations (if logged in)

**Step 2: Feature Information**
- User enters basic feature details:
  - Feature name
  - JIRA epic ID (optional, for tracking)
  - Target marketplace(s)
  - Target platform(s): iOS, Android, Web, Fire OS
  - Launch timeline (quarter/year)

**Step 3: Criteria Evaluation (Progressive Disclosure)**
- 5 questions presented sequentially (one per screen)
- Each question displays:
  - Criterion name and weight
  - Detailed explanation with examples
  - 1-5 scoring scale with label descriptions
  - "Why this matters" educational tooltip
  - Progress indicator (3 of 5)

**Step 4: Results Page**
- **Calculated Score**: Large display of final weighted score (0-100)
- **Score Breakdown**: Visual chart showing contribution of each criterion
- **Recommended Components**: Top 2-3 components with rationale
- **Component Previews**: Visual examples of each recommended component
- **Implementation Guidance**: 
  - Figma template links
  - Storybook code examples
  - Approval requirements
  - Best practice tips
- **Action Buttons**:
  - "Export to PDF" (for stakeholder alignment)
  - "Save Evaluation" (if logged in)
  - "Start Over"
  - "Refine Scores" (go back to criteria)

### Offline Behavior
Not applicable - web-based tool requires internet connection to access Mosaic site.

### Failure Handling

**Scenario 1: User Abandons Mid-Evaluation**
- Auto-save progress to browser localStorage
- On return, offer to "Resume Evaluation" or "Start Fresh"

**Scenario 2: Tie Scores (Multiple Components Same Score)**
- Display all tied components
- Provide differentiation criteria:
  - "Bottom Sheet is better for detailed multi-benefit education"
  - "Toast is better for brief, celebratory announcements"

**Scenario 3: Very Low Score (<20 points)**
- Display message: "Consider if FTUE component is necessary"
- Suggest alternatives: "Passive UI discovery may be sufficient"
- Link to guidelines on when NOT to use promotional components

**Scenario 4: Backend Service Error**
- Gracefully degrade to static recommendations based on Rock/Pebble/Sand only
- Display banner: "Advanced scoring temporarily unavailable"

### Loading States
- **Initial Load**: Skeleton screen with component placeholders (< 1 second)
- **Score Calculation**: Loading spinner with "Calculating recommendations..." (< 500ms)
- **Component Previews**: Progressive image loading with blur-up effect

### Authentication & Permissions
- **Anonymous Users**: Full tool access, no save/history features
- **Logged-In Users (Midway SSO)**: Access to evaluation history, export features
- **Design System Team**: Admin panel access for framework updates

---

## Go to Market

### Experimentation Plan

**Phase 1: Beta Testing (4 weeks)**
- **Trigger Criteria**: Internal Audible PM/UX teams only
- **Allocation**: 100% beta users, not customer-facing
- **Location**: Staging environment of Mosaic site
- **Sample Size**: 20-30 active PMs/UX designers
- **Success Metrics**: 
  - Tool completion rate > 80%
  - Decision time reduction measurement (survey)
  - Component recommendation satisfaction score > 4.0/5.0

**Phase 2: Soft Launch (6 weeks)**
- **Trigger Criteria**: All Audible employees with Mosaic access
- **Allocation**: 100% employees
- **Location**: Production Mosaic site (https://mosaic.audible.amazon.dev/tools/component-selector)
- **Promotion**: Email announcement, Wiki documentation, team training sessions
- **Success Metrics**:
  - Monthly active users > 50
  - Repeat usage rate > 40%
  - Time-on-tool median < 5 minutes

**Phase 3: Full Rollout (Ongoing)**
- **Trigger Criteria**: Required step in feature launch checklist
- **Integration**: Link from JIRA epic templates, PRD templates
- **Governance**: Component selection decisions must reference tool evaluation
- **Success Metrics**:
  - 80% of feature launches use tool for component selection
  - Design System governance escalations decrease by 50%

### Content Symphony Needs
**Not applicable** - This is an internal tool for employee use, not customer-facing campaigns.

### Training & Enablement

**Launch Week Activities:**
1. **All-Hands Demo** (30 min): Live walkthrough of tool with example feature evaluation
2. **Office Hours** (3 sessions): Q&A with Design System team
3. **Wiki Documentation**: Comprehensive guide with video tutorials
4. **Email Campaign**: Step-by-step introduction sent to all PMs, UX, PMMs

**Ongoing Support:**
- Bi-weekly office hours (first 3 months)
- Slack channel: #mosaic-component-selector
- FAQ page on Mosaic site
- Integration into new hire onboarding (PM/UX/PMM)

---

## Partners

### Internal Partners

**Design System Team**
- **Role**: Tool ownership, framework maintenance, governance
- **Contacts**: [Design System Lead], #adbl-help-design-system-ux
- **Deliverables**: Algorithm updates, component guideline refinements

**Product Management Leadership**
- **Role**: Framework approval, governance escalations
- **Contacts**: [PM Leadership]
- **Deliverables**: Approval workflows, exception handling

**UX Leadership**
- **Role**: Design review, Figma integration
- **Contacts**: [UX Leadership]
- **Deliverables**: Component preview assets, template integration

**Engineering - Web Platform Team**
- **Role**: Tool development, Mosaic site integration
- **Contacts**: [Web Platform Team]
- **Deliverables**: React app development, analytics implementation

**Data Science / Analytics**
- **Role**: Usage tracking, recommendation optimization
- **Contacts**: [Data Science Team]
- **Deliverables**: Metrics dashboard, algorithm improvements

### External Dependencies
None - fully internal tool

---

## Open Questions

### Framework & Governance
- [ ] **Q1**: Should we allow users to override tool recommendations? If yes, what approval process is required?
- [ ] **Q2**: How do we handle edge cases where a feature scores high but shouldn't have prominent FTUE (e.g., behind feature flag for limited rollout)?
- [ ] **Q3**: Should Rock/Pebble/Sand classification be automatically pulled from JIRA epic labels, or manually entered?
- [ ] **Q4**: What is the exception/escalation process when a team disagrees with the tool's recommendation?

### Technical Implementation
- [ ] **Q5**: Should we integrate with Figma API to automatically insert recommended components into design files?
- [ ] **Q6**: Should we track which teams are using the tool and send reminder notifications for features without FTUE evaluations?
- [ ] **Q7**: Do we need A/B testing capability to validate recommendation accuracy against actual customer engagement data?

### Product Management
- [ ] **Q8**: Should the tool become a required gate in the feature launch checklist (blocking deployment without completion)?
- [ ] **Q9**: How frequently should we update criteria weights based on historical performance data?
- [ ] **Q10**: Should we expand beyond FTUE to general promotional component selection (e.g., campaigns, experiments)?

---

## Functional Requirements

### User Stories

**As a Product Manager:**
1. I want to quickly evaluate my feature against standard criteria, so that I can select appropriate FTUE components without lengthy debate
2. I want to see data-driven recommendations with clear rationale, so that I can confidently present my FTUE strategy to stakeholders
3. I want to export my evaluation results to PDF, so that I can include them in PRDs and stakeholder presentations
4. I want to access my previous evaluations, so that I can reference past decisions and maintain consistency

**As a UX Designer:**
5. I want to see visual previews of recommended components, so that I can immediately understand the design implications
6. I want direct links to Figma templates and Storybook, so that I can quickly start implementation
7. I want to understand the "why" behind each recommendation, so that I can confidently defend design choices in reviews

**As a Product Marketing Manager:**
8. I want to evaluate campaign features, so that I can select promotional components that match campaign priority
9. I want to compare multiple feature evaluations side-by-side, so that I can coordinate FTUE across a multi-feature release

**As a Design System Team Member:**
10. I want to update criteria weights and thresholds, so that the framework evolves based on usage data and customer feedback
11. I want to view aggregate usage data, so that I can understand which components are over/under-utilized
12. I want to enforce governance rules, so that high-visibility components are reserved for truly strategic features

---

## In Scope Requirements

### Requirement 1: Weighted Decision Matrix Evaluation

| # | Requirement | JIRA Stories | Figma Link |
|---|-------------|--------------|------------|
| 1.1 | **Requirement**: Implement 5-criteria weighted scoring algorithm <br><br> **Acceptance Criteria**: <br> Given a user has answered all 5 criteria questions <br> When they click "Calculate Recommendation" <br> Then the tool calculates a weighted score using the formula: (Retention × 0.30) + (TTV × 0.30) + (Development × 0.15) + (Cognitive Load × -0.10) + (Priority × 0.20) <br> And displays the final score (0-100 range) <br> And shows a breakdown of each criterion's contribution | [JIRA-001] | [Figma-001] |
| 1.2 | **Requirement**: Rock/Pebble/Sand priority auto-scoring <br><br> **Acceptance Criteria**: <br> Given a user selects their feature priority level <br> When they choose "Rock" <br> Then the system automatically assigns a score of 5 for the Priority criterion <br> And when they choose "Pebble", assigns score of 3 <br> And when they choose "Sand", assigns score of 1 <br> And displays the priority definition tooltip explaining the classification | [JIRA-002] | [Figma-002] |
| 1.3 | **Requirement**: Contextual criterion explanations <br><br> **Acceptance Criteria**: <br> Given a user is answering a criterion question <br> When they click the "Why this matters" tooltip <br> Then a popover displays explaining the criterion, its weight, and example scenarios <br> And includes a visual scale showing what scores 1-5 represent <br> And remains visible until user clicks outside or closes | [JIRA-003] | [Figma-003] |

### Requirement 2: Component Recommendations

| # | Requirement | JIRA Stories | Figma Link |
|---|-------------|--------------|------------|
| 2.1 | **Requirement**: Threshold-based component recommendations <br><br> **Acceptance Criteria**: <br> Given a user's final score has been calculated <br> When the score is 80-100 <br> Then recommend "Bottom Sheet" and "Coachmark" as primary options <br> And when score is 60-79, recommend "Feature Education Tile" and "Bottom Sheet" <br> And when score is 40-59, recommend "Promotional Tile" and "Toast" <br> And when score is 20-39, recommend "Toast" and "Tooltip" <br> And when score is 0-19, recommend "Tooltip" and suggest passive UI alternatives | [JIRA-004] | [Figma-004] |
| 2.2 | **Requirement**: Component preview cards with implementation details <br><br> **Acceptance Criteria**: <br> Given a component has been recommended <br> When the results page loads <br> Then each component displays: a visual preview image, elevation level, interruptiveness rating, best use cases list, approval requirements, max usage guidelines, and links to Figma templates and Storybook <br> And preview images load progressively with blur-up effect | [JIRA-005] | [Figma-005] |
| 2.3 | **Requirement**: Rationale explanation for recommendations <br><br> **Acceptance Criteria**: <br> Given a component has been recommended <br> When a user views the results page <br> Then a "Why this component?" section displays explaining: which criteria scores influenced this recommendation, what makes this component appropriate for this score range, and when NOT to use this component <br> And rationale text is dynamic based on user's specific scores | [JIRA-006] | [Figma-006] |

### Requirement 3: Interactive User Flow

| # | Requirement | JIRA Stories | Figma Link |
|---|-------------|--------------|------------|
| 3.1 | **Requirement**: Progressive disclosure wizard interface <br><br> **Acceptance Criteria**: <br> Given a user has started a new evaluation <br> When they complete the feature information screen <br> Then they are presented with one criterion question at a time <br> And see a progress indicator showing "Step 2 of 6" <br> And can navigate back to edit previous answers <br> And cannot proceed until current question is answered <br> And see their previous answer pre-populated when navigating back | [JIRA-007] | [Figma-007] |
| 3.2 | **Requirement**: Feature information capture <br><br> **Acceptance Criteria**: <br> Given a user starts a new evaluation <br> When they reach the feature information screen <br> Then they must enter: feature name (required), optional JIRA epic ID with validation (FEAT-XXXX format), marketplace selection (multi-select), platform selection (multi-select: iOS, Android, Web, Fire OS), and target launch quarter <br> And form validation prevents proceeding with incomplete required fields <br> And JIRA epic ID is validated against epic format pattern | [JIRA-008] | [Figma-008] |
| 3.3 | **Requirement**: Score adjustment and refinement <br><br> **Acceptance Criteria**: <br> Given a user is viewing their results <br> When they click "Refine Scores" <br> Then they return to the criteria evaluation flow with their previous answers pre-populated <br> And can edit any answer <br> And upon recalculation, see an updated recommendation <br> And see a "Previously: [Component]" indicator if recommendation changed | [JIRA-009] | [Figma-009] |

### Requirement 4: Export and Persistence

| # | Requirement | JIRA Stories | Figma Link |
|---|-------------|--------------|------------|
| 4.1 | **Requirement**: PDF export of evaluation results <br><br> **Acceptance Criteria**: <br> Given a user has completed an evaluation <br> When they click "Export to PDF" <br> Then a PDF generates containing: feature information, all 5 criteria scores with breakdown, final weighted score, recommended components with preview images, rationale explanations, Audible branding and footer <br> And PDF downloads automatically to user's device <br> And filename format is "FTUE_Evaluation_[FeatureName]_[Date].pdf" | [JIRA-010] | [Figma-010] |
| 4.2 | **Requirement**: Evaluation history for logged-in users <br><br> **Acceptance Criteria**: <br> Given a user is logged in via Midway SSO <br> When they complete an evaluation <br> Then the evaluation is automatically saved to their history <br> And they can access "My Evaluations" from the navigation <br> And see a list of all previous evaluations with: feature name, date completed, final score, recommended component, status (Implemented / In Progress / Planned) <br> And can click any evaluation to view full details | [JIRA-011] | [Figma-011] |
| 4.3 | **Requirement**: Browser localStorage auto-save for anonymous users <br><br> **Acceptance Criteria**: <br> Given an anonymous user has partially completed an evaluation <br> When they close the browser or navigate away <br> Then their progress is saved to localStorage <br> And upon returning to the tool within 7 days <br> Then they see a modal: "Resume your previous evaluation for [Feature Name]?" with options "Resume" or "Start Fresh" <br> And after 7 days, localStorage data expires and is cleared | [JIRA-012] | [Figma-012] |

### Requirement 5: Admin Panel (Design System Team)

| # | Requirement | JIRA Stories | Figma Link |
|---|-------------|--------------|------------|
| 5.1 | **Requirement**: Criteria weight adjustment interface <br><br> **Acceptance Criteria**: <br> Given a Design System admin is logged in <br> When they access the admin panel <br> Then they can view current weight values for all 5 criteria <br> And adjust weights using sliders (total must equal 100%) <br> And preview how weight changes affect sample evaluations <br> And save new weights with effective date <br> And weights apply to all new evaluations after effective date (historical evaluations retain original weights) | [JIRA-013] | [Figma-013] |
| 5.2 | **Requirement**: Usage analytics dashboard <br><br> **Acceptance Criteria**: <br> Given a Design System admin is logged in <br> When they access the analytics dashboard <br> Then they see: total evaluations completed (last 30/90 days), most recommended components (bar chart), average score by feature priority (Rock/Pebble/Sand), completion rate (started vs. finished evaluations), time-to-completion metrics, component usage trends over time <br> And can export data to CSV for further analysis | [JIRA-014] | [Figma-014] |
| 5.3 | **Requirement**: Recommendation threshold configuration <br><br> **Acceptance Criteria**: <br> Given a Design System admin is logged in <br> When they access threshold settings <br> Then they can adjust the score ranges for each component tier (e.g., change "80-100 = Bottom Sheet" to "85-100") <br> And add/remove components from recommendation pools <br> And set max usage limits per component <br> And changes take effect immediately for new evaluations <br> And system logs all configuration changes with timestamp and admin user ID | [JIRA-015] | [Figma-015] |

### Requirement 6: Integration & Accessibility

| # | Requirement | JIRA Stories | Figma Link |
|---|-------------|--------------|------------|
| 6.1 | **Requirement**: Mosaic site navigation integration <br><br> **Acceptance Criteria**: <br> Given a user is browsing the Mosaic Design System site <br> When they view the main navigation <br> Then they see a "Tools" dropdown menu <br> And "Component Selector" is listed as a primary tool option <br> And clicking navigates to /tools/component-selector <br> And breadcrumb displays "Mosaic > Tools > Component Selector" | [JIRA-016] | [Figma-016] |
| 6.2 | **Requirement**: WCAG 2.1 AA accessibility compliance <br><br> **Acceptance Criteria**: <br> Given the Component Selector tool is loaded <br> When a user navigates using keyboard only <br> Then all interactive elements are reachable via Tab key <br> And focus indicators are clearly visible (2px outline) <br> And form inputs have associated labels (aria-label) <br> And color contrast ratio meets 4.5:1 minimum <br> And screen readers announce all content correctly (tested with VoiceOver and JAWS) <br> And passes automated accessibility scan (0 errors, <5 warnings) | [JIRA-017] | [Figma-017] |
| 6.3 | **Requirement**: Analytics and event tracking <br><br> **Acceptance Criteria**: <br> Given a user interacts with the tool <br> When they perform key actions <br> Then the following events are tracked via Adobe Analytics: tool_started (with feature_priority parameter), criterion_answered (with criterion_name and score), calculation_completed (with final_score), component_recommended (with component_name), pdf_exported, evaluation_saved, refinement_started <br> And events include user_id (if logged in), timestamp, session_id | [JIRA-018] | [Figma-018] |

---

## Out of Scope Requirements

### Phase 1 - Not Included in Initial Launch

| # | Category | Requirement | Future Consideration |
|---|----------|-------------|----------------------|
| 1 | AI/ML | Machine learning recommendations based on historical component performance data | Phase 2 (Q3 2026) - after 6 months of usage data |
| 2 | Integration | Automatic JIRA epic field population with component selection results | Phase 2 - requires JIRA API integration approval |
| 3 | Integration | Figma plugin to auto-insert recommended components into design files | Phase 3 - requires Figma plugin development resources |
| 4 | Functionality | Side-by-side comparison of multiple feature evaluations | Phase 2 - for PMMs coordinating multi-feature releases |
| 5 | Functionality | Team-wide dashboard showing all ongoing evaluations and component usage | Phase 2 - requires team hierarchy data integration |
| 6 | Functionality | A/B testing recommendations (validate component effectiveness) | Phase 3 - requires experiment framework integration |
| 7 | Localization | Multi-language support for non-English marketplaces | Phase 2 - initially English-only for US/UK teams |
| 8 | Mobile | Responsive mobile interface (< 768px) | Phase 2 - initially desktop/tablet only |
| 9 | Collaboration | Real-time collaborative evaluation (multiple users editing) | Phase 3 - nice-to-have for team workshops |
| 10 | Notifications | Email reminders for incomplete evaluations | Phase 2 - post-adoption phase |

---

## Technical Specifications

### Architecture

**Frontend Stack:**
- **Framework**: React 18+ with TypeScript
- **State Management**: React Context API (lightweight, no Redux needed for MVP)
- **Styling**: CSS Modules with Audible Mosaic design tokens
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: React Router v6 for multi-page navigation
- **Charts**: Recharts or D3.js for score breakdown visualization

**Backend/Services:**
- **Hosting**: AWS S3 + CloudFront (static site deployment)
- **API Layer**: AWS Lambda + API Gateway for:
  - Evaluation persistence (DynamoDB)
  - PDF generation (Puppeteer or PDFKit)
  - Analytics event streaming
  - Admin panel operations
- **Authentication**: Midway SSO integration (OAuth 2.0)
- **Database**: DynamoDB for evaluation storage (schema below)

**Analytics:**
- **Event Tracking**: Adobe Analytics (existing Audible implementation)
- **Custom Metrics**: Lambda function to aggregate usage data for admin dashboard
- **Storage**: S3 data lake for historical analysis

### Data Models

**Evaluation Schema (DynamoDB)**
```json
{
  "evaluation_id": "uuid-v4",
  "user_id": "midway-user-id (if logged in)",
  "created_at": "2026-01-19T17:24:00Z",
  "updated_at": "2026-01-19T17:30:00Z",
  "feature_info": {
    "name": "Immersion Reading",
    "jira_epic": "FEAT-9772",
    "marketplaces": ["US", "UK", "DE"],
    "platforms": ["iOS", "Android"],
    "launch_quarter": "Q1 2026"
  },
  "criteria_scores": {
    "retention_impact": 5,
    "ttv_acceleration": 4,
    "development_effort": 4,
    "cognitive_load": 3,
    "priority_level": "Rock"
  },
  "calculated_score": 80,
  "recommended_components": ["Bottom Sheet", "Coachmark"],
  "status": "In Progress",
  "version": "1.0"
}
```

**Admin Configuration Schema**
```json
{
  "config_id": "weights-v2",
  "effective_date": "2026-02-01",
  "criteria_weights": {
    "retention_impact": 0.30,
    "ttv_acceleration": 0.30,
    "development_effort": 0.15,
    "cognitive_load": -0.10,
    "priority_level": 0.20
  },
  "score_thresholds": {
    "tier_1": {"min": 80, "max": 100, "components": ["Bottom Sheet", "Coachmark"]},
    "tier_2": {"min": 60, "max": 79, "components": ["Feature Education Tile", "Bottom Sheet"]},
    "tier_3": {"min": 40, "max": 59, "components": ["Promotional Tile", "Toast"]},
    "tier_4": {"min": 20, "max": 39, "components": ["Toast", "Tooltip"]},
    "tier_5": {"min": 0, "max": 19, "components": ["Tooltip", "Passive UI"]}
  },
  "updated_by": "admin-user-id",
  "updated_at": "2026-02-01T10:00:00Z"
}
```

### API Endpoints

**Public Endpoints (No Auth Required)**
- `GET /api/v1/config/current` - Fetch current criteria weights and thresholds
- `POST /api/v1/evaluate` - Calculate recommendation (stateless, no persistence)

**Authenticated Endpoints (Midway SSO Required)**
- `POST /api/v1/evaluations` - Save evaluation to user's history
- `GET /api/v1/evaluations` - Fetch user's evaluation history
- `GET /api/v1/evaluations/{id}` - Fetch specific evaluation details
- `PUT /api/v1/evaluations/{id}` - Update evaluation (status, notes)
- `POST /api/v1/evaluations/{id}/export` - Generate PDF export

**Admin Endpoints (Design System Team Only)**
- `GET /api/v1/admin/analytics` - Fetch usage analytics data
- `PUT /api/v1/admin/config` - Update criteria weights/thresholds
- `GET /api/v1/admin/evaluations` - Fetch all evaluations (for analysis)
- `POST /api/v1/admin/config/rollback` - Rollback to previous configuration

### Performance Requirements

| Metric | Target | Critical Threshold |
|--------|--------|-------------------|
| Initial Page Load | < 1.5s | < 3s |
| Score Calculation | < 500ms | < 1s |
| PDF Generation | < 3s | < 5s |
| API Response Time (p95) | < 200ms | < 500ms |
| Lighthouse Performance Score | > 90 | > 80 |
| Time to Interactive (TTI) | < 2s | < 4s |

### Security Considerations

1. **Authentication**: Midway SSO for logged-in features, graceful degradation for anonymous users
2. **Data Privacy**: No PII stored, user_id hashed in analytics events
3. **Input Validation**: 
   - JIRA epic format validation (FEAT-XXXXX pattern)
   - Score range validation (1-5)
   - XSS prevention on text inputs
4. **Rate Limiting**: 
   - Anonymous users: 10 evaluations per IP per hour
   - Logged-in users: 100 evaluations per day
5. **Access Control**: Admin endpoints restricted to Design System team role in Midway

---

## Success Metrics

### Primary Success Metrics (P0)

| Metric | Baseline | Target (3 months) | Target (6 months) | Measurement Method |
|--------|----------|-------------------|-------------------|-------------------|
| **Tool Adoption Rate** | 0% | 60% | 80% | % of feature launches (JIRA epics) with tool evaluation completed |
| **Decision Time Reduction** | 2-3 days | 1 day | < 4 hours | Survey: "How long did component selection take?" |
| **Completion Rate** | N/A | 75% | 85% | % of tool sessions that reach Results page |
| **User Satisfaction** | N/A | 4.0/5.0 | 4.3/5.0 | Post-evaluation survey: "How satisfied are you with the recommendation?" |

### Secondary Success Metrics (P1)

| Metric | Baseline | Target (6 months) | Measurement Method |
|--------|----------|-------------------|-------------------|
| **Component Usage Consistency** | TBD | +40% alignment | Design System audit: % of features using tier-appropriate components |
| **Design System Escalations** | ~15/quarter | < 8/quarter | Slack #adbl-help-design-system-ux ticket volume |
| **Repeat Usage Rate** | N/A | 50% | % of users completing 2+ evaluations |
| **Time-on-Tool** | N/A | Median < 5 min | Analytics: Session duration from start to PDF export |
| **PDF Export Rate** | N/A | 60% | % of completed evaluations that generate PDF |

### Guardrail Metrics (Monitor for Negative Impact)

| Metric | Threshold (Red Flag) | Mitigation |
|--------|---------------------|------------|
| **Tool Abandonment Rate** | > 40% | Simplify questions, reduce steps, add progress saving |
| **Low Score Frequency** | > 30% scoring < 20 | Review if framework is too strict, adjust thresholds |
| **Override Requests** | > 25% | Indicates framework misalignment, review criteria weights |
| **Customer Complaint Rate (CX)** | Increase > 10% | May indicate over-promotion, audit component usage |

### Analytics Events to Track

**Tool Usage Events:**
1. `tool_started` (feature_priority, user_id, session_id)
2. `step_completed` (step_name, time_spent)
3. `criterion_answered` (criterion_name, score_value)
4. `calculation_completed` (final_score, recommendations)
5. `component_previewed` (component_name)
6. `pdf_exported` (evaluation_id)
7. `evaluation_saved` (evaluation_id)
8. `refinement_started` (previous_score, changes_made)
9. `tool_abandoned` (last_step_reached)

**Admin Events:**
10. `config_updated` (admin_id, changes_summary)
11. `analytics_viewed` (admin_id, date_range)

---

## Implementation Phases

### Phase 1: MVP (Q2 2026 - 12 weeks)

**Goals**: Launch functional tool with core weighted decision matrix

**Sprint 1-2 (Weeks 1-4): Foundation**
- React app scaffolding with TypeScript
- Mosaic design token integration
- Landing page + feature information form
- Basic routing and state management

**Sprint 3-4 (Weeks 5-8): Core Logic**
- Progressive disclosure wizard (5 criteria questions)
- Weighted scoring algorithm implementation
- Results page with score breakdown
- Component recommendation engine
- Basic component preview cards

**Sprint 5-6 (Weeks 9-12): Polish & Launch**
- PDF export functionality
- Browser localStorage auto-save
- Analytics event tracking
- Beta testing with 20-30 PMs/UX
- Bug fixes and refinements
- Soft launch to all Audible employees

**Deliverables:**
- ✅ Functional component selector tool
- ✅ Embedded in Mosaic site at /tools/component-selector
- ✅ PDF export capability
- ✅ Analytics tracking implemented
- ✅ User documentation and training materials

### Phase 2: Enhanced Features (Q3 2026 - 8 weeks)

**Goals**: Add persistence, admin panel, and usage analytics

**Sprint 7-8 (Weeks 13-16): Authentication & Persistence**
- Midway SSO integration
- Evaluation history (save/load)
- DynamoDB backend setup
- API endpoints for CRUD operations

**Sprint 9-10 (Weeks 17-20): Admin Panel**
- Criteria weight adjustment interface
- Usage analytics dashboard
- Threshold configuration tool
- Config version management and rollback

**Deliverables:**
- ✅ User evaluation history
- ✅ Admin panel for Design System team
- ✅ Usage analytics dashboard
- ✅ A/B testing framework for validating recommendations

### Phase 3: Advanced Capabilities (Q4 2026 - 6 weeks)

**Goals**: Optimize and expand tool capabilities

**Sprint 11-12 (Weeks 21-24): Integrations**
- Figma plugin exploration (auto-insert components)
- JIRA integration (auto-populate epic fields)
- Side-by-side comparison feature
- Team dashboard view

**Sprint 13 (Weeks 25-26): Optimization**
- ML-based recommendation refinement (if data supports)
- Mobile responsive design (< 768px)
- Multi-language support (UK, DE, FR)
- Performance optimizations

**Deliverables:**
- ✅ Figma/JIRA integrations
- ✅ Collaborative features
- ✅ ML-enhanced recommendations
- ✅ Mobile support

---

## Dependencies & Risks

### Technical Dependencies

| Dependency | Owner | Risk Level | Mitigation |
|------------|-------|------------|------------|
| Mosaic site hosting infrastructure | Web Platform Team | Low | Early alignment, use existing CI/CD pipelines |
| Midway SSO integration | Authentication Team | Medium | Plan for anonymous user fallback |
| Adobe Analytics implementation | Analytics Team | Low | Use existing Audible implementation, add custom events |
| DynamoDB provisioning | AWS Operations | Low | Request provisioning in Sprint 1 |
| PDF generation library performance | Engineering | Medium | Test early, consider cloud-based alternatives (e.g., Puppeteer on Lambda) |

### Business/Process Dependencies

| Dependency | Owner | Risk Level | Mitigation |
|------------|-------|------------|------------|
| Design System team capacity for governance | Design System Lead | Medium | Define clear ownership, allocate 20% capacity for tool maintenance |
| PM adoption and training | PM Leadership | High | Executive sponsorship, integrate into onboarding, make required in checklist |
| Component guideline documentation completeness | UX Team | Medium | Audit existing docs, create missing content in parallel with tool dev |
| JIRA epic labeling consistency (Rock/Pebble/Sand) | PM Operations | Medium | Standardize epic templates, add validation rules |

### Key Risks

| Risk | Probability | Impact | Mitigation Strategy |
|------|------------|--------|---------------------|
| **Low adoption by PMs** | Medium | High | Executive sponsorship, integrate into PRD templates, showcase success stories |
| **Framework doesn't match real-world needs** | Medium | High | Beta testing with diverse feature types, iterative refinement based on feedback |
| **Tool recommendations override PM judgment** | Low | Medium | Allow manual override with justification, emphasize tool as guide not mandate |
| **Performance issues with PDF generation** | Medium | Medium | Load testing, optimize early, use cloud-based rendering if needed |
| **Criteria weights become stale** | Medium | Medium | Quarterly review process, admin panel for easy updates, version control |
| **Design System team overwhelmed with exceptions** | Medium | High | Clear escalation criteria, empower teams for Tier 3/4 self-service, automate approvals where possible |

---

## Launch Readiness Checklist

### Pre-Launch (Must Complete Before Beta)
- [ ] React app deployed to staging environment
- [ ] All 6 functional requirement categories implemented and tested
- [ ] Weighted scoring algorithm validated with 10+ sample features
- [ ] PDF export generates correctly formatted documents
- [ ] Analytics events firing and captured in Adobe Analytics
- [ ] Browser localStorage auto-save tested across Chrome, Safari, Firefox
- [ ] Accessibility audit completed (WCAG 2.1 AA compliance)
- [ ] User documentation written (Wiki page + video tutorial)
- [ ] Training materials prepared (demo deck, FAQ)
- [ ] Beta tester list confirmed (20-30 PMs/UX/PMMs)

### Beta Testing (4 weeks)
- [ ] Beta invitation sent to pilot group
- [ ] Office hours scheduled (2 sessions per week)
- [ ] Feedback collection process established (survey + Slack channel)
- [ ] Bug tracking in JIRA (MOSAIC-TOOL-XXX nomenclature)
- [ ] Weekly beta metrics review (completion rate, satisfaction scores)
- [ ] At least 50 evaluations completed during beta

### Soft Launch (Week of Rollout)
- [ ] Production deployment to mosaic.audible.amazon.dev/tools/component-selector
- [ ] Mosaic site navigation updated with "Tools" menu
- [ ] All-hands demo presentation delivered (30 min)
- [ ] Email announcement sent to all PMs/UX/PMMs
- [ ] Wiki documentation published and linked
- [ ] Slack support channel created: #mosaic-component-selector
- [ ] Metrics dashboard live for Design System team

### Post-Launch (First 30 Days)
- [ ] Weekly usage metrics reviewed (adoption, completion rate, satisfaction)
- [ ] Bug triage and fixes (target: 0 high-priority bugs)
- [ ] User feedback incorporated into backlog
- [ ] Office hours attendance tracked (target: 10+ participants per session)
- [ ] First recommendation accuracy review (survey: did tool recommendation work well?)

---

## Version History

| Version | Date | Author | Notes |
|---------|------|--------|-------|
| v1.0 | 2026-01-19 | Gabriela Llerena | Initial PRD draft with comprehensive requirements |
| v1.1 | TBD | [Author] | Post-stakeholder review updates |
| v2.0 | TBD | [Author] | Post-beta feedback incorporation |

---

## Appendix

### Example Feature Evaluations

**Example 1: Immersion Reading (Rock Feature)**
- **Retention Impact**: 5 (Critical for engagement)
- **TTV Acceleration**: 4 (Immediate value once activated)
- **Development Effort**: 4 (Multi-team, quarters of work)
- **Cognitive Load**: 3 (New interface to learn)
- **Priority**: Rock (5)
- **Final Score**: 80 points
- **Recommendation**: Bottom Sheet or Coachmark
- **Rationale**: Strategic launch requiring comprehensive education

**Example 2: Read & Listen Catalog Expansion (Pebble Feature)**
- **Retention Impact**: 3 (Meaningful but incremental)
- **TTV Acceleration**: 3 (Existing feature, more content)
- **Development Effort**: 2 (Mostly content operations)
- **Cognitive Load**: 1 (No new UX to learn)
- **Priority**: Pebble (3)
- **Final Score**: 62 points
- **Recommendation**: Feature Education Tile
- **Rationale**: In-context promotion of expanded catalog

**Example 3: Playback Speed Tooltip Improvement (Sand Feature)**
- **Retention Impact**: 1 (Nice to have, low impact)
- **TTV Acceleration**: 2 (Slight improvement)
- **Development Effort**: 1 (Minimal eng effort)
- **Cognitive Load**: 1 (Reduces friction)
- **Priority**: Sand (1)
- **Final Score**: 32 points
- **Recommendation**: Tooltip
- **Rationale**: Minor UX improvement, contextual help sufficient

### Glossary

- **FTUE**: First-Time User Experience (also known as onboarding)
- **Mosaic**: Audible's Design System
- **Rock/Pebble/Sand**: Audible's 2026 strategic prioritization framework
- **TTV**: Time-to-Value (how quickly a user experiences benefit)
- **Cognitive Load**: Mental effort required to understand and use a feature
- **Weighted Decision Matrix**: Scoring methodology that applies different importance levels to evaluation criteria
- **Elevation**: Design system concept indicating visual depth/hierarchy (measured in levels +4 to -3)
- **Bottom Sheet**: High-elevation modal component that slides up from bottom of screen
- **Coachmark**: Step-by-step overlay guide highlighting UI elements
- **Toast**: Brief notification that appears temporarily and auto-dismisses

### References

- **Mosaic Design System**: https://mosaic.audible.amazon.dev/
- **Rock/Pebble/Sand Framework**: https://wiki.audible.com/spaces/PicASO/pages/1242115290/Strategic+Planning+-+2026
- **Audible PRD Template**: Cline/Templates/product-requirements-doc.md
- **WCAG 2.1 Guidelines**: https://www.w3.org/WAI/WCAG21/quickref/
- **Adobe Analytics Implementation**: [Internal Audible docs]

---

**Document Status**: ✅ Ready for Stakeholder Review

**Next Steps**:
1. Review with Design System team (confirm framework and component mappings)
2. Review with PM Leadership (confirm governance model and approval workflows)
3. Review with UX Leadership (confirm component guidelines and Figma integration plans)
4. Review with Web Platform Engineering (confirm technical feasibility and timeline)
5. Socialize with pilot PM group for feedback
6. Finalize and create JIRA epic with stories mapped to functional requirements
7. Kick off Phase 1 Sprint Planning
