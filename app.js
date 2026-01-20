// Application State
const appState = {
    featureInfo: {},
    criteriaScores: {},
    currentCriteriaIndex: 0,
    finalScore: 0,
    recommendations: []
};

// Criteria Definitions
const criteria = [
    {
        id: 'retention',
        name: 'Impact on User Retention',
        weight: 0.30,
        weightLabel: 'High Weight: 30%',
        description: 'How much does this feature increase the likelihood of a user returning to the app?',
        info: 'This criterion evaluates whether the feature provides compelling value that encourages users to return. Features that solve pain points or create habitual use patterns score higher.',
        options: [
            { value: 5, label: 'Critical to Retention', desc: 'This feature is essential for keeping users engaged and returning regularly' },
            { value: 4, label: 'High Impact', desc: 'Significantly increases user engagement and return frequency' },
            { value: 3, label: 'Moderate Impact', desc: 'Provides value but not a primary retention driver' },
            { value: 2, label: 'Low Impact', desc: 'Minimal effect on whether users return' },
            { value: 1, label: 'No Impact', desc: 'Does not influence user return behavior' }
        ]
    },
    {
        id: 'ttv',
        name: 'Time-to-Value (TTV) Acceleration',
        weight: 0.30,
        weightLabel: 'High Weight: 30%',
        description: 'Does this component help the user experience the core value proposition faster?',
        info: 'This measures how quickly users can derive value from the feature. Features that reduce friction and provide immediate benefit score higher.',
        options: [
            { value: 5, label: 'Dramatically Accelerates', desc: 'Users experience immediate, obvious value' },
            { value: 4, label: 'Significantly Accelerates', desc: 'Noticeably faster path to value' },
            { value: 3, label: 'Neutral', desc: 'No significant change in time-to-value' },
            { value: 2, label: 'Slightly Delays', desc: 'Adds minor friction to value realization' },
            { value: 1, label: 'Delays Value', desc: 'Creates barriers to experiencing core value' }
        ]
    },
    {
        id: 'development',
        name: 'Development Effort/Complexity',
        weight: 0.15,
        weightLabel: 'Medium Weight: 15%',
        description: 'How much marketing and technical time is needed to build this?',
        info: 'This considers the engineering resources, cross-team coordination, and timeline required. More complex features may justify higher-visibility promotion.',
        options: [
            { value: 5, label: 'Significant Effort', desc: 'Multiple teams, quarters of work, complex integration' },
            { value: 4, label: 'High Effort', desc: 'Dedicated team for several sprints' },
            { value: 3, label: 'Moderate Effort', desc: '2-4 weeks of development time' },
            { value: 2, label: 'Low Effort', desc: '1-2 weeks, single team' },
            { value: 1, label: 'Minimal Effort', desc: 'Quick win, days to implement' }
        ]
    },
    {
        id: 'cognitive',
        name: 'Cognitive Load/Friction',
        weight: -0.10,
        weightLabel: 'Negative Weight: -10%',
        description: 'Does this component overload the user with information or cause frustration?',
        info: 'This is a NEGATIVE factor - higher scores reduce your final recommendation. Features that add complexity or confusion should use less intrusive components.',
        options: [
            { value: 5, label: 'High Friction', desc: 'Significantly disrupts user flow, steep learning curve' },
            { value: 4, label: 'Moderate-High Friction', desc: 'Requires mental effort to understand' },
            { value: 3, label: 'Some Friction', desc: 'Minor learning curve or workflow change' },
            { value: 2, label: 'Low Friction', desc: 'Intuitive, minimal disruption' },
            { value: 1, label: 'No Friction', desc: 'Seamless, reduces existing complexity' }
        ]
    },
    {
        id: 'priority',
        name: 'Rock/Pebble/Sand Priority',
        weight: 0.20,
        weightLabel: 'Medium Weight: 20%',
        description: 'Strategic priority level per Audible\'s 2026 planning framework',
        info: 'Rock features are critical to long-term growth. Pebble features drive significant financial impact. Sand features optimize existing business.',
        options: [
            { 
                value: 5, 
                label: 'Rock Feature', 
                desc: 'Critical to Audible\'s long-term growth, aligns with strategic vision, enables table stakes functionality'
            },
            { 
                value: 3, 
                label: 'Pebble Feature', 
                desc: 'Drives significant in-year/multi-year financial impact, essential for existing customer cohorts'
            },
            { 
                value: 1, 
                label: 'Sand Feature', 
                desc: 'Improves current customer experience, gap closers, ad-hoc promos, feature improvements'
            }
        ]
    }
];

// Component Definitions
const components = {
    'Bottom Sheet': {
        emoji: '📋',
        elevation: '+3',
        interruptiveness: 'High',
        description: 'A modal that slides up from the bottom with detailed content. Best for strategic launches requiring comprehensive education and user opt-in.',
        useCases: [
            'Rock features with multiple benefits to communicate',
            'New subscription tiers or major product launches',
            'Features requiring user opt-in or consent',
            'Multi-step onboarding flows'
        ],
        approval: 'Design System + PM Leadership',
        maxUsage: '1 per major release (quarterly)'
    },
    'Coachmark': {
        emoji: '🎯',
        elevation: '+3',
        interruptiveness: 'High',
        description: 'Step-by-step overlay guide that highlights specific UI elements. Perfect for critical workflow changes requiring guided education.',
        useCases: [
            'Table stakes functionality needing explanation',
            'Major UI redesigns affecting core workflows',
            'Sequential feature discovery (max 3-4 steps)',
            'Complex features requiring guided tour'
        ],
        approval: 'Design System + PM Leadership',
        maxUsage: '1 per major release (use sparingly)'
    },
    'Feature Education Tile': {
        emoji: '🎓',
        elevation: '+1',
        interruptiveness: 'Medium-High',
        description: 'Persistent tile placed in-context that educates users about feature value. Ideal for Pebble features needing ongoing visibility.',
        useCases: [
            'New features requiring discovery',
            'Value proposition highlighting',
            'Catalog expansions or content updates',
            'Features with ongoing education needs'
        ],
        approval: 'Design System review',
        maxUsage: '2-3 per release cycle'
    },
    'Promotional Tile': {
        emoji: '📢',
        elevation: '+1',
        interruptiveness: 'Medium',
        description: 'Standard promotional component for campaigns and feature announcements. Flexible for various marketing uses.',
        useCases: [
            'Marketing campaigns and seasonal content',
            'Feature bundles and cross-promotions',
            'Secondary feature highlights',
            'Time-limited offers or events'
        ],
        approval: 'Team-level (with guidelines)',
        maxUsage: 'Multiple per release (coordinated)'
    },
    'Toast': {
        emoji: '💬',
        elevation: '+3',
        interruptiveness: 'Medium-Low',
        description: 'Brief notification that appears temporarily and auto-dismisses. Perfect for success states and non-blocking announcements.',
        useCases: [
            'Success confirmations',
            'Feature unlocks and achievements',
            'Brief announcements (no action required)',
            'Status updates'
        ],
        approval: 'Self-service',
        maxUsage: 'As needed (non-intrusive)'
    },
    'Tooltip': {
        emoji: 'ℹ️',
        elevation: 'Hover',
        interruptiveness: 'Low',
        description: 'Contextual help that appears on hover or tap. Best for Sand features and minor UI improvements.',
        useCases: [
            'Contextual help and explanations',
            'Minor feature indicators',
            'Inline guidance',
            'Optional enhancements'
        ],
        approval: 'Self-service',
        maxUsage: 'As needed for clarity'
    }
};

// Navigation Functions
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
}

function startEvaluation() {
    appState.currentCriteriaIndex = 0;
    appState.criteriaScores = {};
    appState.featureInfo = {};
    appState.finalScore = 0;
    appState.recommendations = [];
    localStorage.removeItem('ftue_evaluation');
    showPage('feature-info');
}

function showInfoDialog() {
    document.getElementById('infoModal').classList.add('active');
}

function closeInfoDialog() {
    document.getElementById('infoModal').classList.remove('active');
}

// Close modal when clicking outside
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('infoModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeInfoDialog();
            }
        });
    }
});

// Feature Information Form
document.getElementById('featureForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validate platforms
    const platforms = Array.from(document.querySelectorAll('input[name="platform"]:checked'))
        .map(cb => cb.value);
    
    if (platforms.length === 0) {
        alert('Please select at least one platform');
        return;
    }
    
    // Validate marketplaces
    const marketplaces = Array.from(document.getElementById('marketplaces').selectedOptions)
        .map(opt => opt.value);
    
    if (marketplaces.length === 0) {
        alert('Please select at least one marketplace');
        return;
    }
    
    // Save feature info
    appState.featureInfo = {
        name: document.getElementById('featureName').value,
        jiraEpic: document.getElementById('jiraEpic').value,
        marketplaces: marketplaces,
        platforms: platforms,
        launchQuarter: document.getElementById('launchQuarter').value
    };
    
    // Reset and show first criteria
    appState.currentCriteriaIndex = 0;
    renderCriteria();
    showPage('criteria');
});

// Criteria Rendering
function renderCriteria() {
    const criterion = criteria[appState.currentCriteriaIndex];
    const container = document.getElementById('criteriaContainer');
    
    document.getElementById('criteriaCounter').textContent = 
        `Question ${appState.currentCriteriaIndex + 1} of ${criteria.length}`;
    
    container.innerHTML = `
        <div class="criteria-card">
            <h2>${criterion.name}</h2>
            <span class="criteria-weight">${criterion.weightLabel}</span>
            <p class="criteria-description">${criterion.description}</p>
            <div class="criteria-info">
                <strong>Why this matters:</strong> ${criterion.info}
            </div>
            <div class="scale-options">
                ${criterion.options.map(option => `
                    <div class="scale-option" onclick="selectOption('${criterion.id}', ${option.value})">
                        <input type="radio" name="${criterion.id}" value="${option.value}" 
                               ${appState.criteriaScores[criterion.id] === option.value ? 'checked' : ''}>
                        <div class="scale-label">
                            <div class="scale-text">${option.label}</div>
                            <div class="scale-desc">${option.desc}</div>
                        </div>
                        <div class="scale-value">${option.value}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function selectOption(criteriaId, value) {
    appState.criteriaScores[criteriaId] = value;
    
    // Update UI
    const options = document.querySelectorAll('.scale-option');
    options.forEach(opt => opt.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    
    // Check the radio button
    document.querySelector(`input[value="${value}"]`).checked = true;
}

function previousCriteria() {
    if (appState.currentCriteriaIndex > 0) {
        appState.currentCriteriaIndex--;
        renderCriteria();
    } else {
        showPage('feature-info');
    }
}

function nextCriteria() {
    const currentCriterion = criteria[appState.currentCriteriaIndex];
    
    // Validate selection
    if (!appState.criteriaScores[currentCriterion.id]) {
        alert('Please select an option before proceeding');
        return;
    }
    
    if (appState.currentCriteriaIndex < criteria.length - 1) {
        appState.currentCriteriaIndex++;
        renderCriteria();
    } else {
        calculateResults();
        showPage('results');
    }
}

// Results Calculation
function calculateResults() {
    let totalScore = 0;
    const breakdown = [];
    
    criteria.forEach(criterion => {
        const score = appState.criteriaScores[criterion.id] || 0;
        const weightedScore = score * criterion.weight * 20; // Scale to 100
        totalScore += weightedScore;
        
        breakdown.push({
            name: criterion.name,
            score: score,
            weight: criterion.weight,
            weightedScore: weightedScore.toFixed(1)
        });
    });
    
    appState.finalScore = Math.round(totalScore);
    appState.recommendations = getRecommendations(appState.finalScore);
    
    renderResults(breakdown);
}

function getRecommendations(score) {
    if (score >= 80) {
        return ['Bottom Sheet', 'Coachmark'];
    } else if (score >= 60) {
        return ['Feature Education Tile', 'Bottom Sheet'];
    } else if (score >= 40) {
        return ['Promotional Tile', 'Toast'];
    } else if (score >= 20) {
        return ['Toast', 'Tooltip'];
    } else {
        return ['Tooltip'];
    }
}

function renderResults(breakdown) {
    // Animate score circle
    const circle = document.getElementById('scoreCircle');
    const circumference = 2 * Math.PI * 90;
    const offset = circumference - (appState.finalScore / 100) * circumference;
    
    setTimeout(() => {
        circle.style.strokeDashoffset = offset;
        circle.style.transition = 'stroke-dashoffset 1s ease-in-out';
    }, 100);
    
    // Display final score
    document.getElementById('finalScore').textContent = appState.finalScore;
    
    // Render breakdown
    const breakdownContainer = document.getElementById('scoreBreakdown');
    breakdownContainer.innerHTML = breakdown.map(item => `
        <div class="breakdown-item">
            <span class="breakdown-name">${item.name} (×${Math.abs(item.weight * 100)}%)</span>
            <span class="breakdown-score">${item.weightedScore} pts</span>
        </div>
    `).join('');
    
    // Render recommendations
    const recsContainer = document.getElementById('recommendedComponents');
    recsContainer.innerHTML = `
        <div class="recommendation-badges">
            ${appState.recommendations.map((comp, idx) => `
                <div class="recommendation-badge ${idx === 0 ? 'primary' : ''}">
                    ${components[comp].emoji} ${comp}
                </div>
            `).join('')}
        </div>
        <p style="margin-top: 1rem; color: var(--text-secondary);">
            ${getRationale(appState.finalScore)}
        </p>
    `;
    
    // Render component cards
    const cardsContainer = document.getElementById('componentCards');
    cardsContainer.innerHTML = `
        <div class="component-grid">
            ${appState.recommendations.map(compName => {
                const comp = components[compName];
                return `
                    <div class="component-card">
                        <div class="component-preview">${comp.emoji}</div>
                        <div class="component-info">
                            <div class="component-name">${compName}</div>
                            <div class="component-meta">
                                <span class="meta-badge">Elevation: ${comp.elevation}</span>
                                <span class="meta-badge">${comp.interruptiveness} Impact</span>
                            </div>
                            <p class="component-description">${comp.description}</p>
                            <div class="component-use-cases">
                                <strong>Best for:</strong>
                                <ul>
                                    ${comp.useCases.map(uc => `<li>${uc}</li>`).join('')}
                                </ul>
                            </div>
                            <div class="approval-badge">
                                <strong>Approval:</strong> ${comp.approval}<br>
                                <strong>Max Usage:</strong> ${comp.maxUsage}
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

function getRationale(score) {
    if (score >= 80) {
        return 'Your feature scored in the Rock tier (80-100 points). This strategic launch justifies high-visibility components like Bottom Sheets or Coachmarks for comprehensive user education.';
    } else if (score >= 60) {
        return 'Your feature scored in the upper Pebble tier (60-79 points). Use Feature Education Tiles for persistent in-context discovery, or Bottom Sheets for more impactful launches.';
    } else if (score >= 40) {
        return 'Your feature scored in the mid-tier (40-59 points). Promotional Tiles or Toasts provide appropriate visibility without overwhelming users.';
    } else if (score >= 20) {
        return 'Your feature scored in the Sand tier (20-39 points). Subtle components like Toasts or Tooltips are sufficient for incremental improvements.';
    } else {
        return 'Your feature scored below 20 points. Consider if an FTUE component is necessary - passive UI discovery may be more appropriate for very minor updates.';
    }
}

function refineScores() {
    appState.currentCriteriaIndex = 0;
    renderCriteria();
    showPage('criteria');
}

function exportPDF() {
    alert('PDF Export Feature\n\nIn production, this would generate a PDF containing:\n' +
        '• Feature information\n' +
        '• All criteria scores and breakdown\n' +
        '• Final score: ' + appState.finalScore + '/100\n' +
        '• Recommended components: ' + appState.recommendations.join(', ') + '\n' +
        '• Component guidelines\n' +
        '• Audible branding\n\n' +
        'Filename: FTUE_Evaluation_' + appState.featureInfo.name.replace(/\s+/g, '_') + '_' + 
        new Date().toISOString().split('T')[0] + '.pdf');
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Check for saved state in localStorage
    const saved = localStorage.getItem('ftue_evaluation');
    if (saved) {
        const shouldResume = confirm('Resume your previous evaluation?');
        if (shouldResume) {
            Object.assign(appState, JSON.parse(saved));
            if (appState.finalScore > 0) {
                calculateResults();
                showPage('results');
            } else if (Object.keys(appState.criteriaScores).length > 0) {
                renderCriteria();
                showPage('criteria');
            }
        } else {
            localStorage.removeItem('ftue_evaluation');
        }
    }
});

// Auto-save to localStorage
setInterval(() => {
    if (appState.featureInfo.name) {
        localStorage.setItem('ftue_evaluation', JSON.stringify(appState));
    }
}, 5000);
