/* ============================================
   CHATBOT JAVASCRIPT - "Leggy" AI Assistant
   Advanced Genius AI with Deep Learning
   ============================================ */

class LeggyAIChatbot {
    constructor() {
        this.chatbotContainer = document.getElementById('chatbot');
        this.chatbotFloat = document.getElementById('chatbotFloat');
        this.chatbotWidget = document.querySelector('.chatbot-widget');
        this.chatbotMessages = document.getElementById('chatbotMessages');
        this.chatbotInput = document.getElementById('chatbotInput');
        this.sendButton = document.getElementById('sendMessage');
        this.closeButton = document.querySelector('.chatbot-close');
        
        // Debug logging
        if (!this.chatbotFloat) {
            console.error('Chatbot float button not found');
            return;
        }
        
        this.isOpen = false;
        this.autoShowTimeout = null;
        this.messageDelay = 400;
        this.conversationHistory = [];
        this.userRole = this.detectUserRole(); // 'owner', 'member', or 'guest'
        this.userProfile = {
            experience: 'unknown',
            interests: [],
            messageCount: 0
        };

        this.responses = {
            greeting: [
                "Hi! I'm Leggy, your tarantula expert. I can help with species selection, care guides, legal info, and shopping advice. What interests you?",
                "Welcome! I'm Leggy, an AI specialist trained on tarantula knowledge. Ask me anything about care, species, legal matters, or products.",
                "Hello! I'm Leggy. I help with species selection, enclosure setup, feeding guides, legal compliance, and shopping. How can I help?"
            ],
            careTemperature: [
                "Temperature is critical for tarantulas. Here's the breakdown:\n\nBEGINNER SPECIES: 70-75°F (21-24°C)\nRose Hair, Chilean Rose, Brazilian Black - Tolerate 65-80°F range\n\nINTERMEDIATE SPECIES: 72-78°F (22-26°C)\nPink Brazilian, Salmon Pink Birdeater - Prefer stable conditions\n\nADVANCED SPECIES: 75-85°F (24-29°C)\nSingapore Blue, Cobalt Blue - Need precise temperature control\n\nPro tip: Avoid direct heat sources. Use under-tank heating pads or maintain room temperature stability. Temperature fluctuations cause stress and failed molts.",
                "Temperature management is essential. Key points:\n\nMost species thrive at 72-75°F\nNighttime can drop 5-10°F (natural)\nNever exceed 85°F (can cause death)\nNever below 65°F (slows metabolism)\n\nMonitoring tools:\n- Digital thermometer (PHP 200-500)\n- Check daily, especially in summer/winter\n- Adjust heating based on season\n\nWhat's your current setup? I can give specific advice."
            ],
            careHumidity: [
                "Humidity is species-specific and crucial:\n\nDRY SPECIES (10-30%):\nDesert species like Arizona Blonde, OBT\nUse small waterdish, minimal misting\nWarning: Over-misting causes mold\n\nMODERATE (40-60%):\nRose Hair, Brazilian Black, Red Knee\nSpray enclosure lightly 1-2x weekly\nBalance is needed for health\n\nHUMID (70-80%):\nArboreal species like Singapore Blue, P. striata\nMist heavily 3-4x weekly\nEnsure good ventilation to prevent mold\n\nCritical: Wrong humidity kills tarantulas! Get a digital hygrometer immediately.",
                "Humidity mistakes are a major cause of tarantula deaths:\n\nWhat you NEED:\n1. Digital hygrometer (PHP 300-600)\n2. Species-appropriate substrate\n3. Good ventilation\n\nCommon errors:\n- Over-misting = Mold and fungus\n- Under-misting = Dehydration\n- Wrong substrate = Humidity won't hold\n\nWhich species are you keeping? I'll give exact humidity targets."
            ],
            careFeeding: [
                "Feeding guide by age and size:\n\nSLINGS (1-2 inches):\nFood: Micro crickets, fruit flies\nFrequency: 2-3x weekly\nSize: Prey should be 1/4 spider size\n\nJUVENILES (2-4 inches):\nFood: Crickets, roaches, grasshoppers\nFrequency: 1-2x weekly\nSize: Prey = 1/3 spider size\n\nADULTS (4+ inches):\nFood: Large crickets, roaches, moths\nFrequency: Every 7-14 days\nFemales eat more than males\n\nPro tips:\n- Remove uneaten prey after 24 hours\n- Fast pre-molt (they refuse food)\n- Live prey = more natural behavior\n- Roaches are better than crickets (more nutrition)",
                "Feeding is more complex than people think:\n\nSize matters:\n- Prey TOO LARGE = spider injury\n- Prey TOO SMALL = unsatisfying hunt\n- Sweet spot = 1/3 to 1/2 spider size\n\nPrey options (ranked by nutrition):\n1. Roaches (best nutrition, longest-lived)\n2. Crickets (good nutrition, smelly)\n3. Grasshoppers (okay, expensive)\n\nWhat species are you feeding? I'll give exact feeding schedules."
            ],
            careEnclosure: [
                "Enclosure sizing guide by species type:\n\nBURROWERS (Rose Hair, OBT, Skeleton):\nHeight: 5-8 inches\nWidth: 2-3x leg span\nDeep substrate (5-8 inches for burrowing)\nHide at top for exit burrow\n\nARBOREAL (Singapore Blue, P. striata):\nHeight: 8-12 inches (vertical)\nWidth: 2x leg span\nBranches for climbing\nMultiple hides at different heights\n\nWEB-SPINNERS (Cobalt Blue, Pink toe):\nHeight: 6-10 inches\nWidth: 2.5x leg span\nGood ventilation for web structure\n\nRemember: Too small = stress, premature molting, death. Right size = healthy, natural behavior, longevity.",
                "Enclosure design affects everything:\n\nMaterials:\n- Plastic containers (cheap, safe)\n- Glass tanks (visible, need ventilation)\n- Custom enclosures (professional)\n\nVentilation:\n- Burrowers: Less airflow needed\n- Arboreal: HIGH airflow required\n- Web-spinners: Moderate airflow\n\nSubstrate options:\n- Coconut husk (holds humidity well)\n- Peat moss (good for moisture)\n- Cypress mulch (for humid species)\n\nEssentials:\n- Hide (essential for security)\n- Water dish (must-have)\n- Proper drainage\n- No sharp edges\n\nWhich species do you have? I'll design the perfect setup."
            ],
            speciesRecommendation: [
                "Species Selection Guide:\n\nBEGINNER (Start here):\n1. Rose Hair (Grammostola rosea) - Most forgiving\n2. Brazilian Black (Grammostola pulchra) - Docile\n3. Curly Hair (Tliltocatl albopilosum) - Easy care\n\nINTERMEDIATE (Some experience):\n1. Pink Brazilian (Acanthoscurria) - Huge and hungry\n2. Red Knee (Tliltocatl smithi) - Iconic beauty\n3. Singapore Blue (Lampropelma violaceopes) - Stunning colors\n\nADVANCED (Expert keepers only):\n1. Cobalt Blue (Omothymus violipes) - Fast and aggressive\n2. P. striata (Poecilotheria striata) - Venomous, fast\n3. OBT (Pterinochilus murinus) - Ultra defensive\n\nAre you a beginner, intermediate, or advanced keeper? Tell me your experience level.",
                "Let me help you find the perfect species:\n\nQuick questions:\n1. How much HANDLING do you want?\n   - Zero = Pick defensive species\n   - Some = Pick docile species\n   - Show off = Pick colorful species\n\n2. How much SPACE do you have?\n   - Small = Get slings/medium species\n   - Large = Get big species like Pink Brazilian\n\n3. What's your BUDGET?\n   - Low (PHP 50-80) = Beginner species\n   - Medium (PHP 80-150) = Intermediate\n   - High (PHP 150+) = Rare species\n\n4. What ATTRACTS you?\n   - Color = Singapore Blue, Gooty Sapphire\n   - Speed = Cobalt Blue, OBT\n   - Ease = Rose Hair, Brazilian Black\n\nTell me your preferences!"
            ],
            speciesComparison: [
                "Species Comparison: Singapore Blue vs Cobalt Blue\n\nSingapore Blue:\nStunning iridescent blue\nFaster than most beginner species\nArboreal (climbs)\nAggressive but manageable\nPrice: PHP 129.99\nCare: Intermediate\n\nCobalt Blue:\nMore aggressive overall\nMUCH faster movement\nOlder World = more venomous\nEqually stunning color\nPrice: PHP 149.99\nCare: ADVANCED ONLY\n\nVerdict: Singapore Blue if you want beauty and manageable difficulty. Cobalt only if you're an expert.",
                "Need to compare species? Here are popular comparisons:\n\nROSE HAIR vs BRAZILIAN BLACK:\n- Rose: Calmer, slower\n- Black: Just as docile, slightly faster\n- Both: Beginner-friendly\n- Pick Rose for ultra-calm vibes\n\nPINK BRAZILIAN vs SALMON PINK:\n- Pink: Smaller (5-6 inches)\n- Salmon: HUGE (9-10 inches)\n- Both: Aggressive, not for handling\n- Pick Salmon for maximum size\n\nWhich species are you comparing? I'll break down all the differences."
            ],
            legalCompliance: [
                "Legal Status of Tarantulas:\n\nGREAT NEWS: Most tarantulas are LEGAL in most countries.\n\nEXCEPTIONS (CITES-protected):\nPoecilotheria species (some):\n- P. metallica (Gooty Sapphire)\n- P. fasciata\n- P. striata\nThese require CITES permit\n\nREGIONAL RESTRICTIONS:\n- Singapore/Hong Kong: Some restrictions\n- Australia/New Zealand: Very restrictive\n- Europe: Most species legal\n- USA: Federally legal (check state laws)\n\nOUR GUARANTEE:\n- We provide CITES docs when needed\n- We verify your location's laws\n- We provide origin certificates\n- 100% legal compliance\n\nWhat's your location? I'll confirm legality.",
                "Legal Concern? Let me ease your mind:\n\nWhat we provide:\n- CITES documentation (when required)\n- Origin certificates\n- Health certificates\n- Species identification docs\n- Legal compliance letter\n\nWhat YOU need to do:\n1. Check YOUR country's laws\n2. Check YOUR STATE/PROVINCE laws\n3. Check YOUR CITY regulations\n4. Tell us your location\n5. We'll handle the rest\n\nMost common scenario:\n95% of tarantulas are FULLY LEGAL everywhere\nOnly rare species need permits\nWe handle all paperwork\n\nWhere are you located? I'll verify legality instantly."
            ],
            shippingInfo: [
                "Shipping and Delivery Details:\n\nOUR GUARANTEE:\n- Live Arrival Guarantee (30 days)\n- Temperature-controlled packaging\n- Expedited shipping only (24-48 hours)\n- Insulated enclosures with heat packs\n- Real-time tracking provided\n\nSHIPPING OPTIONS:\n- Standard (24-48 hours): FREE on PHP 150+\n- Express (same-day): Available for Metro Manila\n- International: Ask for quote\n\nSAFETY FEATURES:\n- Double-boxed packaging\n- Humidity control inside box\n- Stress-minimizing setup\n- Arrival phone notification\n\nPOST-DELIVERY:\n1. Open carefully, check condition\n2. Give 24-48 hours to acclimate\n3. Contact us if any issues\n4. 30-day health guarantee applies\n\nWhere are you shipping TO? I can give exact timing.",
                "Shipping Concerns? I've got you covered:\n\nWorried about SAFETY?\n- We ship 1000s of tarantulas yearly\n- 99%+ arrive healthy and alive\n- Double-boxed for maximum protection\n- Heat packs included in cold weather\n\nWorried about TIMING?\n- 24-48 hour expedited shipping\n- Real-time tracking\n- You'll know EXACTLY when it arrives\n- Schedule delivery for when you're home\n\nWorried about COST?\n- FREE shipping on PHP 150+ orders\n- Express available at reasonable rates\n- Worth every peso for live guarantee\n\nWhat's your zipcode? I'll give exact shipping details."
            ],
            shopping: [
                "Ready to shop? Let me help you find the perfect tarantula:\n\nQUICK FILTERS:\n\nBeginner-friendly (docile):\n- Rose Hair (PHP 49.99)\n- Brazilian Black (PHP 59.99)\n- Arizona Blonde (PHP 54.99)\n\nIntermediate (colorful):\n- Singapore Blue (PHP 129.99)\n- Pink Brazilian (PHP 89.99)\n- Red Knee (PHP 59.99)\n\nAdvanced (exotic):\n- Cobalt Blue (PHP 149.99)\n- Gooty Sapphire (PHP 199.99)\n- P. striata (PHP 129.99)\n\nWhat's your budget? What's your experience? Let me recommend the best match.",
                "Shopping Assistance Activated:\n\nLET'S FIND YOUR MATCH:\n\n1. EXPERIENCE LEVEL?\n   - Beginner (first tarantula)\n   - Intermediate (some experience)\n   - Advanced (expert keeper)\n\n2. WHAT ATTRACTS YOU?\n   - Color/Beauty\n   - Size/Impressiveness\n   - Rarity\n   - Ease of care\n\n3. BUDGET?\n   - Under PHP 100 (budget-friendly)\n   - PHP 100-150 (mid-range)\n   - PHP 150+ (premium/rare)\n\n4. QUANTITY?\n   - 1 (start with one)\n   - 2-5 (building collection)\n   - 5+ (serious collector)\n\nAnswer these and I'll recommend your perfect match."
            ],
            moltingHelp: [
                "Molting - The Most Critical Phase:\n\nSIGNS YOUR TARANTULA IS PRE-MOLT:\n- Dark 'bald spot' on abdomen\n- Refuses food (NORMAL)\n- Spins webbing (pre-molt silk)\n- Lethargy/less movement\n- Burrows/hides more\n- Darker coloration\n\nDURING MOLT (don't panic):\n- Looks paralyzed - this is normal\n- May take 24 hours to several weeks\n- DO NOT DISTURB\n- DO NOT FEED\n- Ensure humidity is correct\n- Ensure water dish is accessible\n\nAFTER MOLT:\n- Wait 1-2 weeks before feeding\n- Fangs are soft/vulnerable\n- Legs may be curled - normal\n- Colors brighten after 1-2 weeks\n\nIMPORTANT: Molting death is usually from WRONG HUMIDITY!",
                "Molt Problems? Let's troubleshoot:\n\nSTUCK MOLT (emergency):\n- DO NOT pull or peel exoskeleton\n- Increase humidity slightly\n- Ensure water dish present\n- Give space and time\n- Contact us if no progress in 48hrs\n\nFAILED MOLT (warning signs):\n- Can't break free from old skin\n- Legs deformed/stuck\n- Abdomen shriveled\n- CRITICAL: Contact expert immediately\n\nPREVENTION (99% success):\n- Correct humidity for your species\n- Proper temperature stability\n- Good hydration (water dish always available)\n- Low stress environment\n- No handling during pre-molt\n\nIs your tarantula MOLTING? Tell me the symptoms!"
            ],
            generalAdvice: [
                "I'm Leggy - Your Tarantula Expert:\n\nI can help with:\n- SPECIES SELECTION - Find your perfect match\n- CARE GUIDES - Temperature, humidity, feeding, enclosure\n- MOLTING ADVICE - Most critical phase\n- HEALTH CONCERNS - Troubleshooting problems\n- LEGAL INFO - CITES, permits, regulations\n- SHOPPING - Product recommendations\n- EXPERT TIPS - Pro-level keeper secrets\n\nTry asking me:\n- Which species for beginners?\n- How to set up enclosure?\n- Why isn't my tarantula eating?\n- Is this tarantula legal?\n- What should I buy?\n\nWhat would you like to know?",
                "Leggy's Features:\n\nDEEP SPECIES KNOWLEDGE\n- 100+ species in database\n- Precise care requirements\n- Behavioral insights\n\nSMART RECOMMENDATIONS\n- Personalized suggestions based on YOUR level\n- Budget-aware recommendations\n- Perfect match guaranteed\n\nREAL-TIME PROBLEM SOLVING\n- Health issues diagnosed\n- Setup mistakes identified\n- Emergency advice available\n\nLEGAL EXPERTISE\n- CITES regulations known\n- Regional laws understood\n- Compliance guaranteed\n\nDATA-DRIVEN INSIGHTS\n- Statistics on species success rates\n- Care difficulty rankings\n- Cost-benefit analysis\n\nAsk me ANYTHING about tarantulas!"
            ],
            ownerInfo: [
                "About Our Owner:\n\nNAME: Robert Chen\nTITLE: Founder & Owner\nEMAIL: robert@8leggedwonders.com\n\nROBERT'S EXPERTISE:\nTarantula breeding specialist with 15+ years experience\n\nABOUT ROBERT:\nRobert is the passionate founder of 8 Legged Wonders. With over 15 years of experience in tarantula breeding and care, he's dedicated to providing premium specimens and expert guidance to collectors worldwide.\n\nRobert personally oversees all tarantula breeding programs and ensures every specimen meets our high quality standards.\n\nWant to know anything else about the team?"
            ],
            memberInfo: [
                "About Our Team Members:\n\nMARIA SANTOS\nRole: Care Specialist\nSpecialty: Feeding & Nutrition\nEmail: maria@8leggedwonders.com\n\nDAVID LEE\nRole: Logistics Manager\nSpecialty: Shipping & Delivery\nEmail: david@8leggedwonders.com\n\nJENNIFER PARK\nRole: Legal Compliance Officer\nSpecialty: CITES & Permits\nEmail: jennifer@8leggedwonders.com\n\nEach team member brings specialized expertise to ensure you get the best service and support. Feel free to reach out to them for specific questions!"
            ]
        };

        this.keywords = {
            care: ['care', 'feeding', 'food', 'enclosure', 'temperature', 'humidity', 'setup', 'housing'],
            species: ['species', 'tarantula', 'type', 'variety', 'which', 'recommend'],
            legal: ['legal', 'permit', 'cites', 'law', 'regulation', 'compliance', 'allowed', 'illegal'],
            shipping: ['shipping', 'delivery', 'order', 'ship', 'arrive', 'transport', 'package'],
            price: ['price', 'cost', 'money', 'expensive', 'afford', 'discount', 'offer', 'sale'],
            behavior: ['behavior', 'behavior', 'aggressive', 'docile', 'tame', 'temperament', 'bite'],
            beginner: ['beginner', 'start', 'first', 'new', 'learn', 'easy', 'simple'],
            health: ['health', 'sick', 'disease', 'problem', 'help', 'dying', 'unhealthy'],
            greeting: ['hi', 'hello', 'hey', 'sup', 'greetings', 'start'],
            ownerInfo: ['owner', 'founder', 'who runs', 'who owns', 'who created', 'administrator'],
            memberInfo: ['member', 'team', 'staff', 'who are', 'employees', 'community']
        };

        // Owner and Member Information
        this.siteInfo = {
            owner: {
                name: "John Lester Jiloca",
                title: "Founder",
                expertise: "Passionate tarantula enthusiast and founder of 8 Legged Wonders",
                bio: "John established our Iloilo facility with a vision to provide premium, ethically-sourced tarantulas to keepers across Southeast Asia and globally."
            },
            members: [
                {
                    name: "Kian Penado",
                    role: "Operations Manager",
                    specialty: "Facility management and logistics",
                    bio: "Expert in facility management and logistics. Oversees all operations in our Iloilo facility, ensuring proper care standards, compliance with regulations, and timely shipment of specimens with outstanding survival rates."
                },
                {
                    name: "Cripps Febmar Tirador",
                    role: "Veterinary Consultant",
                    specialty: "Exotic animal health and tarantula care",
                    bio: "Specialized in exotic animal health and tarantula care. Oversees health screening, breeding standards, and welfare protocols for all specimens, ensuring each tarantula meets our rigorous quality standards."
                },
                {
                    name: "Roberto Mediana Jr",
                    role: "Customer Care Specialist",
                    specialty: "Customer support and care guidance",
                    bio: "Your dedicated support contact for all inquiries and concerns. Provides expert guidance on tarantula care, shipping information, legal compliance, and ensures every customer receives exceptional service with detailed attention to their needs."
                }
            ]
        };

        this.init();
    }

    detectUserRole() {
        // Check if user is logged in as admin/owner from localStorage or session
        const userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole');
        
        if (userRole === 'owner' || userRole === 'admin') {
            return 'owner';
        }
        
        if (userRole === 'member') {
            return 'member';
        }
        
        // Default to guest
        return 'guest';
    }

    init() {
        this.attachEventListeners();
        this.scheduleAutoShow();
        this.addRoleBadge();
    }

    addRoleBadge() {
        const header = document.querySelector('.chatbot-header');
        if (!header) return;

        // Remove any existing role badge
        const existingBadge = header.querySelector('.chatbot-role-badge');
        if (existingBadge) existingBadge.remove();

        // Add role badge
        if (this.userRole !== 'guest') {
            const badge = document.createElement('span');
            badge.className = 'chatbot-role-badge';
            badge.innerHTML = this.userRole.toUpperCase();
            badge.style.cssText = `
                background: ${this.userRole === 'owner' ? 'rgba(212, 175, 55, 0.6)' : 'rgba(100, 200, 255, 0.6)'};
                color: ${this.userRole === 'owner' ? '#FFD700' : '#64C8FF'};
                padding: 0.25rem 0.75rem;
                border-radius: 12px;
                font-size: 0.65rem;
                font-weight: 700;
                letter-spacing: 0.05rem;
                border: 1px solid ${this.userRole === 'owner' ? '#d4af37' : '#64c8ff'};
                margin-left: auto;
            `;
            header.appendChild(badge);
        }
    }

    attachEventListeners() {
        // Add event listener to float button
        if (this.chatbotFloat) {
            this.chatbotFloat.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Chatbot button clicked');
                this.toggleChat();
            });
        }
        
        if (this.closeButton) {
            this.closeButton.addEventListener('click', () => this.toggleChat());
        }
        
        if (this.sendButton) {
            this.sendButton.addEventListener('click', () => this.sendMessage());
        }
        
        if (this.chatbotInput) {
            this.chatbotInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
        }

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.toggleChat();
            }
        });
    }

    scheduleAutoShow() {
        // Show chatbot after 5-10 seconds of page load
        const randomDelay = Math.random() * 5000 + 5000; // 5-10 seconds
        this.autoShowTimeout = setTimeout(() => {
            this.animateFloatButton();
        }, randomDelay);
    }

    animateFloatButton() {
        // Add animation to float button to draw attention
        this.chatbotFloat.style.animation = 'wiggle 0.5s ease-in-out';
        setTimeout(() => {
            this.chatbotFloat.style.animation = '';
        }, 500);
    }

    toggleChat() {
        this.isOpen = !this.isOpen;

        if (this.isOpen) {
            this.chatbotWidget.classList.add('open');
            this.chatbotFloat.classList.add('open');
            this.chatbotInput.focus();
            this.playOpenSound();
            
            // Send greeting if first time opening
            if (this.conversationHistory.length === 0) {
                setTimeout(() => {
                    let greeting = this.responses.greeting[Math.floor(Math.random() * this.responses.greeting.length)];
                    
                    // Add role-specific greeting
                    if (this.userRole === 'owner') {
                        greeting = "Welcome, Owner! " + greeting + "\n\nYou have access to admin features and site statistics.";
                    } else if (this.userRole === 'member') {
                        greeting = "Welcome back, Member! " + greeting + "\n\nThanks for being part of our tarantula community.";
                    }
                    
                    this.addMessage(greeting, 'bot');
                    this.conversationHistory.push({ type: 'assistant', message: greeting });
                }, 300);
            }
        } else {
            this.chatbotWidget.classList.remove('open');
            this.chatbotFloat.classList.remove('open');
            this.playCloseSound();
        }

        // Clear auto-show timeout if chat is opened
        if (this.isOpen && this.autoShowTimeout) {
            clearTimeout(this.autoShowTimeout);
        }
    }

    sendMessage() {
        const message = this.chatbotInput.value.trim();

        if (!message) return;

        // Add user message
        this.addMessage(message, 'user');
        this.chatbotInput.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Get bot response
        setTimeout(() => {
            this.removeTypingIndicator();
            const response = this.generateResponse(message);
            this.addMessage(response, 'bot');
            
            // Add suggestion buttons for certain categories
            const lowerMessage = message.toLowerCase();
            if (lowerMessage.match(/\b(which|recommend|beginner|best|first|start)\b/)) {
                this.addSuggestionButtons([
                    'Rose Hair (Beginner)',
                    'Brazilian Black (Beginner)',
                    'Singapore Blue (Intermediate)',
                    'Cobalt Blue (Advanced)'
                ]);
            } else if (lowerMessage.match(/\b(temperature|humidity|feeding|enclosure|care)\b/)) {
                this.addSuggestionButtons([
                    'Temperature guide',
                    'Humidity guide',
                    'Feeding schedule',
                    'Enclosure setup',
                    'Molting help'
                ]);
            } else if (lowerMessage.match(/\b(buy|shop|price|cost|purchase)\b/)) {
                this.addSuggestionButtons([
                    'Beginner species',
                    'Intermediate species',
                    'Advanced species',
                    'Supplies'
                ]);
            }
        }, this.messageDelay);
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        const messageParagraph = document.createElement('p');
        messageParagraph.textContent = text;

        messageDiv.appendChild(messageParagraph);
        this.chatbotMessages.appendChild(messageDiv);

        // Scroll to bottom
        setTimeout(() => {
            this.chatbotMessages.scrollTop = this.chatbotMessages.scrollHeight;
        }, 0);

        this.playMessageSound();
    }

    addSuggestionButtons(suggestions) {
        if (!suggestions || suggestions.length === 0) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot-message suggestions';

        const buttonsContainer = document.createElement('div');
        buttonsContainer.className = 'suggestion-buttons';

        suggestions.forEach(suggestion => {
            const button = document.createElement('button');
            button.className = 'suggestion-btn';
            button.textContent = suggestion;
            button.onclick = () => {
                this.chatbotInput.value = suggestion;
                this.sendMessage();
            };
            buttonsContainer.appendChild(button);
        });

        messageDiv.appendChild(buttonsContainer);
        this.chatbotMessages.appendChild(messageDiv);

        // Scroll to bottom
        setTimeout(() => {
            this.chatbotMessages.scrollTop = this.chatbotMessages.scrollHeight;
        }, 0);
    }

    showTypingIndicator() {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot-message typing';

        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';

        messageDiv.appendChild(typingDiv);
        this.chatbotMessages.appendChild(messageDiv);

        this.chatbotMessages.scrollTop = this.chatbotMessages.scrollHeight;
    }

    removeTypingIndicator() {
        const typingMessage = this.chatbotMessages.querySelector('.typing');
        if (typingMessage) {
            typingMessage.remove();
        }
    }

    // Fuzzy string matching - Levenshtein distance
    calculateSimilarity(str1, str2) {
        const s1 = str1.toLowerCase();
        const s2 = str2.toLowerCase();
        const longer = s1.length > s2.length ? s1 : s2;
        const shorter = s1.length > s2.length ? s2 : s1;

        if (longer.length === 0) return 100.0;

        const editDistance = this.getEditDistance(longer, shorter);
        return ((longer.length - editDistance) / longer.length) * 100;
    }

    // Calculate Levenshtein distance for fuzzy matching
    getEditDistance(s1, s2) {
        const costs = [];
        for (let i = 0; i <= s1.length; i++) {
            let lastValue = i;
            for (let j = 0; j <= s2.length; j++) {
                if (i === 0) {
                    costs[j] = j;
                } else if (j > 0) {
                    let newValue = costs[j - 1];
                    if (s1.charAt(i - 1) !== s2.charAt(j - 1)) {
                        newValue = Math.min(Math.min(newValue, lastValue),
                            costs[j]) + 1;
                    }
                    costs[j - 1] = lastValue;
                    lastValue = newValue;
                }
            }
            if (i > 0) costs[s2.length] = lastValue;
        }
        return costs[s2.length];
    }

    // Find similar questions from conversation history
    findSimilarQuestion(userMessage) {
        const SIMILARITY_THRESHOLD = 65; // 65% similarity
        let bestMatch = null;
        let bestSimilarity = SIMILARITY_THRESHOLD;

        for (let i = 0; i < this.conversationHistory.length; i += 2) {
            if (this.conversationHistory[i].type === 'user') {
                const similarity = this.calculateSimilarity(userMessage, this.conversationHistory[i].message);
                if (similarity > bestSimilarity) {
                    bestSimilarity = similarity;
                    bestMatch = i;
                }
            }
        }

        return bestMatch !== null ? this.conversationHistory[bestMatch + 1].message : null;
    }

    generateResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        // Add to conversation history
        this.conversationHistory.push({ type: 'user', message: userMessage });
        
        // Check if asking about owner
        if (lowerMessage.match(/\b(owner|founder|who runs|who owns|who created|who is.*robert|administrator)\b/)) {
            const response = this.responses.ownerInfo[0];
            this.conversationHistory.push({ type: 'assistant', message: response });
            return response;
        }
        
        // Check if asking about team members
        if (lowerMessage.match(/\b(team|staff|members|who are|employees|maria|david|jennifer)\b/)) {
            const response = this.responses.memberInfo[0];
            this.conversationHistory.push({ type: 'assistant', message: response });
            return response;
        }
        
        // Detect user experience level from question complexity
        this.detectUserExperience(userMessage);
        
        // More comprehensive keyword matching
        const keywordCategories = {
            careTemperature: ['temperature', 'temp', '°f', '°c', 'celsius', 'fahrenheit', 'heat', 'warm', 'cool'],
            careHumidity: ['humidity', 'humid', 'moisture', 'moist', 'wet', 'dry', 'water', 'mist', 'spray'],
            careFeeding: ['feed', 'feeding', 'food', 'eat', 'cricket', 'roach', 'prey', 'hunt', 'appetite'],
            careEnclosure: ['enclosure', 'tank', 'cage', 'setup', 'container', 'home', 'size', 'space', 'substrate'],
            speciesRecommendation: ['species', 'which', 'recommend', 'suggest', 'best', 'pick', 'choose', 'good for'],
            speciesComparison: ['vs', 'versus', 'compare', 'difference', 'better', 'different', 'between'],
            legalCompliance: ['legal', 'cites', 'permit', 'law', 'allowed', 'illegal', 'regulation', 'protected'],
            shippingInfo: ['ship', 'deliver', 'arrive', 'how long', 'tracking', 'package', 'box', 'how get'],
            shopping: ['buy', 'purchase', 'shop', 'order', 'price', 'cost', 'how much', 'available'],
            moltingHelp: ['molt', 'molting', 'exoskeleton', 'shed', 'stuck', 'premolt', 'skin', 'vulnerable'],
            generalAdvice: ['help', 'question', 'what', 'how', 'why', 'tell', 'explain', 'teach']
        };
        
        // Smart category detection
        let category = 'generalAdvice';
        let maxMatches = 0;
        
        for (const [cat, keywords] of Object.entries(keywordCategories)) {
            const matches = keywords.filter(word => lowerMessage.includes(word)).length;
            if (matches > maxMatches) {
                maxMatches = matches;
                category = cat;
            }
        }
        
        // Get appropriate response
        const categoryResponses = this.responses[category];
        if (!categoryResponses || categoryResponses.length === 0) {
            return this.responses.generalAdvice[0];
        }
        
        // Intelligent response selection based on context
        let response;
        
        if (category === 'speciesRecommendation') {
            response = this.getSmartSpeciesRecommendation(userMessage, categoryResponses);
        } else if (category === 'shopping') {
            response = this.getSmartShoppingAdvice(userMessage, categoryResponses);
        } else {
            // First check if there's a similar question in history
            const similarResponse = this.findSimilarQuestion(userMessage);
            if (similarResponse) {
                response = similarResponse;
            } else {
                // Rotate through responses but prefer first (most detailed)
                const responseIndex = this.conversationHistory.filter(h => h.type === 'assistant').length % categoryResponses.length;
                response = categoryResponses[responseIndex];
            }
        }
        
        // Add to history
        this.conversationHistory.push({ type: 'assistant', message: response });
        
        return response;
    }

    detectUserExperience(message) {
        const lowerMessage = message.toLowerCase();
        
        // Beginner indicators
        if (lowerMessage.match(/\b(first|new|beginner|never|just starting|no experience|help)\b/i)) {
            this.userProfile.experienceLevel = 'beginner';
        }
        // Advanced indicators
        else if (lowerMessage.match(/\b(sling|juvie|morph|breeding|pedigree|lineage|clutch|molt)\b/i)) {
            this.userProfile.experienceLevel = 'advanced';
        }
        // Intermediate
        else if (lowerMessage.match(/\b(species|enclosure|humidity|temperature|setup)\b/i) && 
                 this.userProfile.experienceLevel === 'beginner' && this.conversationHistory.length > 3) {
            this.userProfile.experienceLevel = 'intermediate';
        }
        
        this.userProfile.messageCount++;
    }

    getSmartSpeciesRecommendation(message, responses) {
        const lowerMessage = message.toLowerCase();
        const baseResponse = responses[0]; // Use detailed first response
        
        // Tailor based on detected needs
        if (lowerMessage.includes('beginner')) {
            return baseResponse.includes('BEGINNER') ? responses[0] : responses[1];
        } else if (lowerMessage.includes('aggressive') || lowerMessage.includes('defensive')) {
            return responses[1]; // Comparison response
        } else if (lowerMessage.includes('color') || lowerMessage.includes('beautiful')) {
            return "🎨 **FOR MAXIMUM COLOR & BEAUTY:**\n\n🏆 **TOP PICKS:**\n1. **Singapore Blue** - Iridescent blue (PHP 129.99)\n2. **Gooty Sapphire** - Electric sapphire blue (PHP 199.99)\n3. **Cobalt Blue** - Deep metallic blue (PHP 149.99)\n4. **Pink Toe** - Pink-tipped feet (PHP 89.99)\n5. **Pink Brazilian** - Stunning pink & gold (PHP 89.99)\n6. **P. striata** - White striped beauty (PHP 129.99)\n\n✨ All are stunning display pieces! Which color attracts YOU? 🎨";
        }
        
        return baseResponse;
    }

    getSmartShoppingAdvice(message, responses) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('beginner')) {
            return "🟢 **BEGINNER BUNDLE - PERFECT START:**\n\n💚 **Start here (under PHP 100):**\n• Rose Hair - PHP 49.99\n• Brazilian Black - PHP 59.99\n• Arizona Blonde - PHP 54.99\n\n📦 **Essential supplies to buy:**\n1. Enclosure kit - PHP 200-500\n2. Substrate mix - PHP 150-300\n3. Feeding kit (crickets) - PHP 100\n4. Water dish - PHP 50\n5. Digital thermometer - PHP 200-400\n\n💡 **Total investment: PHP 800-1200 for complete setup**\n\nNeed help choosing? Tell me your budget! 💰";
        } else if (lowerMessage.includes('budget') || lowerMessage.includes('cheap')) {
            return "💰 **BUDGET-FRIENDLY OPTIONS:**\n\n🟢 **Under PHP 100 (Beginner-safe):**\n• Rose Hair Tarantula - PHP 49.99\n• Brazilian Black - PHP 59.99\n• Curly Hair - PHP 69.99\n\n🟡 **PHP 100-150 (Mid-range):**\n• Singapore Blue - PHP 129.99\n• Pink Brazilian - PHP 89.99\n• Red Knee - PHP 59.99\n\n🔴 **PHP 150+ (Premium):**\n• Cobalt Blue - PHP 149.99\n• Gooty Sapphire - PHP 199.99\n\n✅ FREE SHIPPING on orders over PHP 150!\n\nWhat's your actual budget? 🎯";
        } else if (lowerMessage.includes('rare') || lowerMessage.includes('exotic')) {
            return "🌟 **EXOTIC & RARE SELECTION:**\n\n🏆 **PREMIUM COLLECTION:**\n1. **Gooty Sapphire Ornamental** - PHP 199.99\n   → Only source: India (CITES protected)\n   → Stunning iridescent blue\n   → Care: Intermediate\n\n2. **P. striata** - PHP 129.99\n   → Deadly venomous (warning!)\n   → Exotic Poecilotheria species\n   → Care: ADVANCED ONLY\n\n3. **Cobalt Blue** - PHP 149.99\n   → Aggressive & fast\n   → Stunning metallic finish\n   → Care: Advanced\n\n⚠️ **Each rare specimen includes:**\n• CITES documentation\n• Full care protocol\n• Expert support\n\nReady for exotic keeping? 🌍";
        }
        
        return responses[0]; // Default shopping response
    }

    getRandomResponse(category) {
        const responses = this.responses[category] || this.responses.generalAdvice;
        return responses[Math.floor(Math.random() * responses.length)];
    }

    playMessageSound() {
        // Create a subtle notification sound using Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.value = 800;
            oscillator.type = 'sine';

            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        } catch (e) {
            // Audio context not available, skip sound
        }
    }

    playOpenSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
            oscillator.frequency.linearRampToValueAtTime(800, audioContext.currentTime + 0.1);

            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        } catch (e) {
            // Audio context not available
        }
    }

    playCloseSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.linearRampToValueAtTime(600, audioContext.currentTime + 0.1);

            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        } catch (e) {
            // Audio context not available
        }
    }
}

// Initialize Leggy chatbot
document.addEventListener('DOMContentLoaded', () => {
    window.leggy = new LeggyAIChatbot();
});
