const toolsData = [
    {
        id: 1,
        name: "ChatGPT",
        category: "writing",
        description: "Advanced conversational AI by OpenAI for drafting emails, brainstorming, and editing text.",
        icon: "💬",
        url: "https://chatgpt.com"
    },
    {
        id: 2,
        name: "GitHub Copilot",
        category: "coding",
        description: "Your AI pair programmer. Suggests code snippets and entire functions in your editor.",
        icon: "💻",
        url: "#"
    },
    {
        id: 3,
        name: "Midjourney",
        category: "design",
        description: "Create stunning visuals and professional concept art from simple text descriptions.",
        icon: "🎨",
        url: "#"
    },
    {
        id: 4,
        name: "Notion AI",
        category: "productivity",
        description: "Integrated AI in your workspace to summarize notes, write drafts, and track action items.",
        icon: "📓",
        url: "#"
    },
    {
        id: 5,
        name: "Claude 3.5 Sonnet",
        category: "writing",
        description: "Exceptional language model by Anthropic, renowned for coding, analysis, and nuanced writing.",
        icon: "🧠",
        url: "#"
    },
    {
        id: 6,
        name: "Cursor",
        category: "coding",
        description: "The AI-first code editor. Built to heavily accelerate software development with deep codebase understanding.",
        icon: "⚡",
        url: "#"
    },
    {
        id: 7,
        name: "Figma AI",
        category: "design",
        description: "Embedded AI tools to generate designs, rename layers, and automate repetitive design tasks.",
        icon: "✨",
        url: "#"
    },
    {
        id: 8,
        name: "Perplexity",
        category: "productivity",
        description: "AI-powered search engine that provides deep, well-cited answers to complex professional research queries.",
        icon: "🔍",
        url: "#"
    }
];

const toolsGrid = document.getElementById('toolsGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilters = document.getElementById('categoryFilters');
const noResults = document.getElementById('noResults');

// Function to render cards
function renderTools(tools) {
    toolsGrid.innerHTML = '';
    
    if (tools.length === 0) {
        noResults.classList.remove('hidden');
        return;
    }
    
    noResults.classList.add('hidden');
    
    tools.forEach(tool => {
        const card = document.createElement('div');
        card.className = 'tool-card';
        card.innerHTML = `
            <div class="tool-header">
                <div class="tool-icon">${tool.icon}</div>
                <span class="tool-tag">${tool.category}</span>
            </div>
            <h3 class="tool-title">${tool.name}</h3>
            <p class="tool-desc">${tool.description}</p>
            <div class="tool-footer">
                <a href="${tool.url}" class="tool-link">
                    Try Tool 
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                </a>
            </div>
        `;
        toolsGrid.appendChild(card);
    });

    // Add glow effect logic to new cards
    attachGlowEffect();
}

// Initial Render
renderTools(toolsData);

// Search Functionality
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const activeCategory = document.querySelector('.filter-btn.active').dataset.filter;
    
    filterTools(searchTerm, activeCategory);
});

// Category Filtering
categoryFilters.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
        // Update active class
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        
        const activeCategory = e.target.dataset.filter;
        const searchTerm = searchInput.value.toLowerCase();
        
        filterTools(searchTerm, activeCategory);
    }
});

function filterTools(searchTerm, category) {
    const filtered = toolsData.filter(tool => {
        const matchesSearch = tool.name.toLowerCase().includes(searchTerm) || 
                              tool.description.toLowerCase().includes(searchTerm);
        // Correcting match for filter: maps exactly to dataset except "all"
        const toolCatMap = {
            'writing': ['writing'],
            'coding': ['coding'],
            'design': ['design'],
            'productivity': ['productivity']
        };
        const matchesCategory = category === 'all' || tool.category === category;
        
        return matchesSearch && matchesCategory;
    });
    
    renderTools(filtered);
}

// Mouse glow effect for cards
function attachGlowEffect() {
    const cards = document.querySelectorAll('.tool-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}
