 const safariData = {
            akagera: {
                title: "Akagera Sur Mesure",
                description: "Explorez le dernier sanctuaire de savane du Rwanda avec différentes options d'expérience.",
                activities: [
                    {
                        id: "akagera_day",
                        name: "Excursion d'une journée",
                        description: "Découverte complète du parc national d'Akagera en une journée avec un guide expert.",
                        pricing: {
                            adultInt: 410, // Price per safari vehicle (7 places)
                            adultRes: 360,
                            adultEAC: 360,
                            adultRw: 325,
                            child: 175, // 50% of adult price
                            infant: 0
                        },
                        transport: 300, // Included in the price
                        additionalFees: [],
                        pricingType: "vehicle" // Price is per vehicle, not per person
                    },
                    {
                        id: "akagera_camping",
                        name: "Safari avec nuit en camping",
                        description: "Expérience immersive de 2 jours/1 nuit avec camping dans le parc et observation des animaux aux heures optimales.",
                        pricing: {
                            adultInt: 810,
                            adultRes: 810,
                            adultEAC: 300,
                            adultRw: 300,
                            child: 405, // 50% of adult price
                            infant: 0
                        },
                        transport: 300, // Included in the price
                        additionalFees: [
                            { name: "Équipement de camping", price: 30, perPerson: true },
                            { name: "Repas complets", price: 50, perPerson: true }
                        ],
                        pricingType: "person" // Price is per person
                    },
                    {
                        id: "akagera_lodge",
                        name: "Séjour dans un lodge au coeur du parc",
                        description: "Expérience luxueuse de 3 jours/2 nuits avec hébergement en lodge et safaris guidés.",
                        pricing: {
                            adultInt: 1200,
                            adultRes: 1200,
                            adultEAC: 600,
                            adultRw: 600,
                            child: 600, // 50% of adult price
                            infant: 0
                        },
                        transport: 300, // Included in the price
                        additionalFees: [
                            { name: "Hébergement en lodge", price: 200, perPerson: true, perNight: true, nights: 2 },
                            { name: "Repas premium", price: 100, perPerson: true }
                        ],
                        pricingType: "person"
                    }
                ]
            },
            volcans: {
                title: "Parc National des Volcans",
                description: "Rencontrez les gorilles de montagne et explorez les volcans des Virunga.",
                activities: [
                    {
                        id: "volcans_gorilla",
                        name: "Trek des gorilles",
                        description: "Une excursion matinale qui vous emmène dans le parc national des Volcans à la rencontre des gorilles de montagne.",
                        pricing: {
                            adultInt: 1500,
                            adultRes: 500,
                            adultEAC: 200,
                            adultRw: 200,
                            child: 750, // 50% of adult international price
                            infant: 0
                        },
                        transport: 300,
                        additionalFees: [
                            { name: "Repas", price: 10, perPerson: true }
                        ],
                        pricingType: "person"
                    },
                    {
                        id: "volcans_kalisimbi",
                        name: "Ascension du Volcan Kalisimbi",
                        description: "Ascension du plus haut volcan des Virunga (4507m) avec bivouac et vue panoramique exceptionnelle.",
                        pricing: {
                            adultInt: 400,
                            adultRes: 300,
                            adultEAC: 200,
                            adultRw: 20,
                            child: 200, // 50% of adult international price
                            infant: 0
                        },
                        transport: 300,
                        additionalFees: [
                            { name: "Équipement de camping", price: 30, perPerson: true },
                            { name: "Repas", price: 30, perPerson: true }
                        ],
                        pricingType: "person"
                    },
                    {
                        id: "volcans_musanze",
                        name: "Grottes de Musanze",
                        description: "Découverte de la grotte la plus visitée du Rwanda, avec ses formations volcaniques uniques et jeux de lumière.",
                        pricing: {
                            adultInt: 50,
                            adultRes: 30,
                            adultEAC: 3,
                            adultRw: 3,
                            child: 25, // 50% of adult international price
                            infant: 0
                        },
                        transport: 300,
                        additionalFees: [
                            { name: "Repas", price: 10, perPerson: true }
                        ],
                        pricingType: "person"
                    },
                    {
                        id: "volcans_bisoke",
                        name: "Ascension du Volcan Bisoke",
                        description: "Ascension du volcan Bisoke célèbre pour son lac de cratère et sa diversité floristique et faunistique.",
                        pricing: {
                            adultInt: 75,
                            adultRes: 65,
                            adultEAC: 55,
                            adultRw: 3,
                            child: 38, // 50% of adult international price
                            infant: 0
                        },
                        transport: 300,
                        additionalFees: [
                            { name: "Repas", price: 10, perPerson: true }
                        ],
                        pricingType: "person"
                    },
                    {
                        id: "volcans_muhabura",
                        name: "Ascension du Volcan Muhabura",
                        description: "Ascension spectaculaire avec vue imprenable sur toute la chaîne des volcans et les lacs environnants.",
                        pricing: {
                            adultInt: 100,
                            adultRes: 80,
                            adultEAC: 60,
                            adultRw: 4,
                            child: 50, // 50% of adult international price
                            infant: 0
                        },
                        transport: 300,
                        additionalFees: [
                            { name: "Repas", price: 10, perPerson: true }
                        ],
                        pricingType: "person"
                    }
                ]
            },
            nyungwe: {
                title: "Parc National de Nyungwe",
                description: "Découvrez la forêt tropicale préservée de Nyungwe, ses chimpanzés et sa célèbre canopée.",
                activities: [
                    {
                        id: "nyungwe_canopy_chimp",
                        name: "Canopée & Chimpanzés (2J/1N à l'hôtel)",
                        description: "Expérience complète de 2 jours incluant la randonnée sur la canopée et le trek des chimpanzés avec nuit en hôtel.",
                        pricing: {
                            adultInt: 440,
                            adultRes: 390,
                            adultEAC: 365,
                            adultRw: 365,
                            child: 220, // 50% of adult international price
                            infant: 0
                        },
                        transport: 300, // Included in package
                        additionalFees: [],
                        pricingType: "person"
                    },
                    {
                        id: "nyungwe_canopy",
                        name: "Randonnée sur la Canopée (1 Jour)",
                        description: "Excursion d'une journée pour découvrir la forêt de Nyungwe depuis les hauteurs via la célèbre canopée walkway.",
                        pricing: {
                            adultInt: 160,
                            adultRes: 145,
                            adultEAC: 125,
                            adultRw: 125,
                            child: 80, // 50% of adult international price
                            infant: 0
                        },
                        transport: 300, // Included in package
                        additionalFees: [],
                        pricingType: "person"
                    },
                    {
                        id: "nyungwe_chimp",
                        name: "Trek des chimpanzés (2J/1N à l'hôtel)",
                        description: "Expérience de 2 jours centrée sur l'observation des chimpanzés dans leur habitat naturel avec nuit en hôtel.",
                        pricing: {
                            adultInt: 360,
                            adultRes: 330,
                            adultEAC: 280,
                            adultRw: 280,
                            child: 180, // 50% of adult international price
                            infant: 0
                        },
                        transport: 300, // Included in package
                        additionalFees: [],
                        pricingType: "person"
                    },
                    {
                        id: "nyungwe_camping",
                        name: "Canopée & Chimpanzés (2J/1N en Camping)",
                        description: "Aventure immersive de 2 jours avec randonnée canopée, trek chimpanzés et nuit en camping dans la forêt.",
                        pricing: {
                            adultInt: 360,
                            adultRes: 280,
                            adultEAC: 255,
                            adultRw: 255,
                            child: 180, // 50% of adult international price
                            infant: 0
                        },
                        transport: 300, // Included in package
                        additionalFees: [
                            { name: "Équipement de camping", price: 25, perPerson: true }
                        ],
                        pricingType: "person"
                    }
                ]
            }
        };

        // Current state
        let currentCategory = null;
        let currentActivity = null;
        let currentActivityData = null;
        
        // Participant counts
        let participantCounts = {
            adultInt: 0,
            adultRes: 0,
            adultEAC: 0,
            adultRw: 0,
            child: 0,
            infant: 0
        };
        
        // DOM Elements
        const bookingSection = document.getElementById('bookingSection');
        const categoryTitle = document.getElementById('categoryTitle');
        const categoryDescription = document.getElementById('categoryDescription');
        const activitySelection = document.getElementById('activitySelection');
        const backToCategories = document.getElementById('backToCategories');
        const selectCategoryButtons = document.querySelectorAll('.select-category');
        const categoryCards = document.querySelectorAll('.category-card');
        const safariLinks = document.querySelectorAll('a[data-category]');
        
        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mainNav = document.getElementById('mainNav');
        
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
        
        // Close mobile menu when clicking a link
        const navLinks = document.querySelectorAll('nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                }
            });
        });
        
        // Safari category selection
        selectCategoryButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const category = e.target.getAttribute('data-category');
                showCategory(category);
            });
        });
        
        categoryCards.forEach(card => {
            card.addEventListener('click', (e) => {
                // Only trigger if not clicking on the button inside
                if (!e.target.classList.contains('btn')) {
                    const category = card.getAttribute('data-category');
                    showCategory(category);
                }
            });
        });
        
        // Safari links in footer
        safariLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const category = link.getAttribute('data-category');
                showCategory(category);
            });
        });
        
        // Back to categories button
        backToCategories.addEventListener('click', () => {
            hideBookingSection();
        });
        
        // Show category activities
        function showCategory(category) {
            currentCategory = category;
            const categoryData = safariData[category];
            
            if (!categoryData) return;
            
            // Update title and description
            categoryTitle.textContent = categoryData.title;
            categoryDescription.textContent = categoryData.description;
            
            // Load activities
            loadActivities(categoryData.activities);
            
            // Show booking section and scroll to it
            bookingSection.classList.add('active');
            bookingSection.scrollIntoView({ behavior: 'smooth' });
            
            // Reset participant counts
            resetParticipantCounts();
        }
        
        // Load activities for a category
        function loadActivities(activities) {
            activitySelection.innerHTML = '';
            
            activities.forEach(activity => {
                const activityCard = document.createElement('div');
                activityCard.className = 'activity-card';
                activityCard.setAttribute('data-activity', activity.id);
                
                // Calculate sample price for display
                const samplePrice = activity.pricing.adultInt > 0 ? activity.pricing.adultInt : 
                                   activity.pricing.adultRes > 0 ? activity.pricing.adultRes : 
                                   activity.pricing.adultEAC;
                
                activityCard.innerHTML = `
                    <div class="activity-header">
                        <h3>${activity.name}</h3>
                        <div style="color: var(--primary-green); font-weight: 600; font-size: 18px;">
                            À partir de ${samplePrice}$ ${activity.pricingType === 'vehicle' ? '/ véhicule' : '/ personne'}
                        </div>
                    </div>
                    <div class="activity-description">
                        <p>${activity.description}</p>
                    </div>
                    <div class="price-breakdown">
                        <div class="price-item">
                            <span>Adulte International:</span>
                            <span>${activity.pricing.adultInt}$</span>
                        </div>
                        <div class="price-item">
                            <span>Adulte Résident EAC:</span>
                            <span>${activity.pricing.adultRes}$</span>
                        </div>
                        <div class="price-item">
                            <span>Adulte Citoyen EAC:</span>
                            <span>${activity.pricing.adultEAC}$</span>
                        </div>
                        <div class="price-item">
                            <span>Citoyen Rwandais:</span>
                            <span>${activity.pricing.adultRw}$</span>
                        </div>
                        <div class="price-item">
                            <span>Enfant (4-12 ans):</span>
                            <span>${activity.pricing.child}$</span>
                        </div>
                        <div class="price-item">
                            <span>Bébé (0-3 ans):</span>
                            <span>${activity.pricing.infant === 0 ? 'Gratuit' : activity.pricing.infant + '$'}</span>
                        </div>
                        ${activity.transport > 0 ? `
                        <div class="price-item">
                            <span>Transport (véhicule 7 places):</span>
                            <span>${activity.transport}$</span>
                        </div>
                        ` : ''}
                    </div>
                `;
                
                activityCard.addEventListener('click', () => {
                    selectActivity(activity.id, activities);
                });
                
                activitySelection.appendChild(activityCard);
            });
            
            // Select first activity by default
            if (activities.length > 0) {
                selectActivity(activities[0].id, activities);
            }
        }
        
        // Select an activity
        function selectActivity(activityId, activities) {
            // Remove selected class from all activities
            document.querySelectorAll('.activity-card').forEach(card => {
                card.classList.remove('selected');
            });
            
            // Add selected class to clicked activity
            const selectedCard = document.querySelector(`[data-activity="${activityId}"]`);
            if (selectedCard) {
                selectedCard.classList.add('selected');
            }
            
            // Find activity data
            currentActivityData = activities.find(a => a.id === activityId);
            currentActivity = activityId;
            
            // Update pricing displays
            updatePricingDisplays();
            
            // Update additional fees display
            updateAdditionalFees();
            
            // Calculate total
            calculateTotal();
        }
        
        // Update pricing displays
        function updatePricingDisplays() {
            if (!currentActivityData) return;
            
            const pricing = currentActivityData.pricing;
            
            document.getElementById('adultIntPrice').textContent = `${pricing.adultInt}$`;
            document.getElementById('adultResPrice').textContent = `${pricing.adultRes}$`;
            document.getElementById('adultEACPrice').textContent = `${pricing.adultEAC}$`;
            document.getElementById('adultRwPrice').textContent = `${pricing.adultRw}$`;
            document.getElementById('childPrice').textContent = `${pricing.child}$`;
            document.getElementById('infantPrice').textContent = pricing.infant === 0 ? 'Gratuit' : `${pricing.infant}$`;
            
            // Update transport price
            document.getElementById('transportPrice').textContent = `${currentActivityData.transport}$`;
        }
        
        // Update additional fees display
        function updateAdditionalFees() {
            const additionalFeesContainer = document.getElementById('additionalFees');
            
            if (!currentActivityData || !currentActivityData.additionalFees || currentActivityData.additionalFees.length === 0) {
                additionalFeesContainer.innerHTML = '<p style="color: var(--dark-gray); font-style: italic;">Aucun frais supplémentaire</p>';
                return;
            }
            
            let html = '';
            currentActivityData.additionalFees.forEach(fee => {
                const feeText = fee.perNight ? `${fee.price}$ par personne par nuit (${fee.nights} nuits)` : 
                               fee.perPerson ? `${fee.price}$ par personne` : 
                               `${fee.price}$`;
                html += `<div class="price-item" style="margin-bottom: 8px;">
                    <span>${fee.name}:</span>
                    <span>${feeText}</span>
                </div>`;
            });
            
            additionalFeesContainer.innerHTML = html;
        }
        
        // Reset participant counts
        function resetParticipantCounts() {
            participantCounts = {
                adultInt: 0,
                adultRes: 0,
                adultEAC: 0,
                adultRw: 0,
                child: 0,
                infant: 0
            };
            
            // Update all count displays
            Object.keys(participantCounts).forEach(key => {
                const countElement = document.getElementById(`${key}Count`);
                if (countElement) {
                    countElement.textContent = '0';
                }
            });
            
            // Calculate total
            calculateTotal();
        }
        
        // Setup counter functionality
        function setupCounter(buttonId, countElementId, countKey, operation) {
            const button = document.getElementById(buttonId);
            const countElement = document.getElementById(countElementId);
            
            button.addEventListener('click', () => {
                let count = parseInt(countElement.textContent);
                
                if (operation === 'increase') {
                    count++;
                } else if (operation === 'decrease' && count > 0) {
                    count--;
                }
                
                countElement.textContent = count;
                participantCounts[countKey] = count;
                calculateTotal();
            });
        }
        
        // Setup all counters
        setupCounter('increaseAdultInt', 'adultIntCount', 'adultInt', 'increase');
        setupCounter('decreaseAdultInt', 'adultIntCount', 'adultInt', 'decrease');
        setupCounter('increaseAdultRes', 'adultResCount', 'adultRes', 'increase');
        setupCounter('decreaseAdultRes', 'adultResCount', 'adultRes', 'decrease');
        setupCounter('increaseAdultEAC', 'adultEACCount', 'adultEAC', 'increase');
        setupCounter('decreaseAdultEAC', 'adultEACCount', 'adultEAC', 'decrease');
        setupCounter('increaseAdultRw', 'adultRwCount', 'adultRw', 'increase');
        setupCounter('decreaseAdultRw', 'adultRwCount', 'adultRw', 'decrease');
        setupCounter('increaseChild', 'childCount', 'child', 'increase');
        setupCounter('decreaseChild', 'childCount', 'child', 'decrease');
        setupCounter('increaseInfant', 'infantCount', 'infant', 'increase');
        setupCounter('decreaseInfant', 'infantCount', 'infant', 'decrease');
        
        // Calculate total price
        function calculateTotal() {
            if (!currentActivityData) {
                document.getElementById('totalPrice').textContent = '0$';
                document.getElementById('breakdownDetails').innerHTML = '';
                return;
            }
            
            const pricing = currentActivityData.pricing;
            const transport = currentActivityData.transport || 0;
            const pricingType = currentActivityData.pricingType;
            
            let total = 0;
            let breakdownHTML = '';
            
            // Calculate participant costs
            let participantTotal = 0;
            
            // Adult International
            if (participantCounts.adultInt > 0) {
                const cost = participantCounts.adultInt * pricing.adultInt;
                participantTotal += cost;
                breakdownHTML += `
                    <div class="breakdown-item">
                        <span>Adultes Internationaux (${participantCounts.adultInt} × ${pricing.adultInt}$):</span>
                        <span>${cost}$</span>
                    </div>
                `;
            }
            
            // Adult Resident
            if (participantCounts.adultRes > 0) {
                const cost = participantCounts.adultRes * pricing.adultRes;
                participantTotal += cost;
                breakdownHTML += `
                    <div class="breakdown-item">
                        <span>Adultes Résidents EAC (${participantCounts.adultRes} × ${pricing.adultRes}$):</span>
                        <span>${cost}$</span>
                    </div>
                `;
            }
            
            // Adult EAC Citizen
            if (participantCounts.adultEAC > 0) {
                const cost = participantCounts.adultEAC * pricing.adultEAC;
                participantTotal += cost;
                breakdownHTML += `
                    <div class="breakdown-item">
                        <span>Adultes Citoyens EAC (${participantCounts.adultEAC} × ${pricing.adultEAC}$):</span>
                        <span>${cost}$</span>
                    </div>
                `;
            }
            
            // Adult Rwandan
            if (participantCounts.adultRw > 0) {
                const cost = participantCounts.adultRw * pricing.adultRw;
                participantTotal += cost;
                breakdownHTML += `
                    <div class="breakdown-item">
                        <span>Citoyens Rwandais (${participantCounts.adultRw} × ${pricing.adultRw}$):</span>
                        <span>${cost}$</span>
                    </div>
                `;
            }
            
            // Children
            if (participantCounts.child > 0) {
                const cost = participantCounts.child * pricing.child;
                participantTotal += cost;
                breakdownHTML += `
                    <div class="breakdown-item">
                        <span>Enfants (${participantCounts.child} × ${pricing.child}$):</span>
                        <span>${cost}$</span>
                    </div>
                `;
            }
            
            // Infants (usually free)
           // Infants (always free - show them in breakdown but don't add cost)
if (participantCounts.infant > 0) {
    breakdownHTML += `
        <div class="breakdown-item">
            <span>Bébés (${participantCounts.infant}):</span>
            <span>Gratuit</span>
        </div>
    `;
}
            
            // Handle pricing type (per vehicle vs per person)
            if (pricingType === 'vehicle') {
                // For vehicle pricing, we use the adultInt price as the vehicle price
                total = pricing.adultInt;
                breakdownHTML = `
                    <div class="breakdown-item">
                        <span>Véhicule de safari (7 places):</span>
                        <span>${pricing.adultInt}$</span>
                    </div>
                `;
            } else {
                total = participantTotal;
            }
            
            // Add transport cost (shared among participants)
            if (transport > 0) {
                const totalParticipants = Object.values(participantCounts).reduce((a, b) => a + b, 0);
                const transportPerPerson = totalParticipants > 0 ? transport / totalParticipants : 0;
                const transportCost = pricingType === 'vehicle' ? transport : transportPerPerson * totalParticipants;
                
                total += transportCost;
                breakdownHTML += `
                    <div class="breakdown-item">
                        <span>Transport (véhicule 7 places):</span>
                        <span>${transportCost.toFixed(2)}$</span>
                    </div>
                `;
            }
            
            // Add additional fees
            if (currentActivityData.additionalFees && currentActivityData.additionalFees.length > 0) {
                currentActivityData.additionalFees.forEach(fee => {
                    let feeCost = 0;
                    
                    if (fee.perPerson) {
                        const totalParticipants = Object.values(participantCounts).reduce((a, b) => a + b, 0);
                        feeCost = fee.perNight ? fee.price * totalParticipants * fee.nights : fee.price * totalParticipants;
                    } else {
                        feeCost = fee.price;
                    }
                    
                    total += feeCost;
                    breakdownHTML += `
                        <div class="breakdown-item">
                            <span>${fee.name}:</span>
                            <span>${feeCost}$</span>
                        </div>
                    `;
                });
            }
            
            // Update total and breakdown
            document.getElementById('totalPrice').textContent = `${total.toFixed(2)}$`;
            
            // Add total to breakdown
            breakdownHTML += `
                <div class="breakdown-item total">
                    <span>Total:</span>
                    <span>${total.toFixed(2)}$</span>
                </div>
            `;
            
            document.getElementById('breakdownDetails').innerHTML = breakdownHTML;
        }
        
        // Hide booking section
        function hideBookingSection() {
            bookingSection.classList.remove('active');
            currentCategory = null;
            currentActivity = null;
            currentActivityData = null;
            
            // Scroll back to safari categories
            document.getElementById('safaris').scrollIntoView({ behavior: 'smooth' });
        }
        
        // Check availability functionality
        const checkAvailabilityBtn = document.getElementById('checkAvailability');
        const availabilityResult = document.getElementById('availabilityResult');
        
        checkAvailabilityBtn.addEventListener('click', () => {
            const dateInput = document.getElementById('booking-date');
            
            if (!dateInput.value) {
                availabilityResult.textContent = "Veuillez sélectionner une date.";
                availabilityResult.className = "availability-result not-available";
                availabilityResult.style.display = "block";
                return;
            }
            
            // Simulate availability check (random result for demo)
            const isAvailable = Math.random() > 0.3; // 70% chance of being available
            
            if (isAvailable) {
                availabilityResult.textContent = "✅ Disponible pour cette date ! Vous pouvez procéder à la réservation.";
                availabilityResult.className = "availability-result available";
            } else {
                availabilityResult.textContent = "❌ Cette date n'est pas disponible. Veuillez choisir une autre date.";
                availabilityResult.className = "availability-result not-available";
            }
            
            availabilityResult.style.display = "block";
        });
        
        // Book now button
        const bookNowBtn = document.getElementById('bookNow');
        
        bookNowBtn.addEventListener('click', () => {
            const dateInput = document.getElementById('booking-date');
            const totalParticipants = Object.values(participantCounts).reduce((a, b) => a + b, 0);
            
            if (!dateInput.value) {
                alert("Veuillez sélectionner une date de départ.");
                return;
            }
            
            if (totalParticipants === 0) {
                alert("Veuillez sélectionner au moins un participant.");
                return;
            }
            
            if (!currentActivityData) {
                alert("Veuillez sélectionner une activité.");
                return;
            }
            
            const activityName = currentActivityData.name;
            const categoryName = safariData[currentCategory].title;
            const total = document.getElementById('totalPrice').textContent;
            
            alert(`Merci pour votre réservation !\n\nCatégorie: ${categoryName}\nActivité: ${activityName}\nDate: ${dateInput.value}\n\nParticipants:\n- Adultes Internationaux: ${participantCounts.adultInt}\n- Adultes Résidents EAC: ${participantCounts.adultRes}\n- Adultes Citoyens EAC: ${participantCounts.adultEAC}\n- Citoyens Rwandais: ${participantCounts.adultRw}\n- Enfants: ${participantCounts.child}\n- Bébés: ${participantCounts.infant}\n\nTotal: ${total}\n\nUn conseiller vous contactera sous 24h pour finaliser votre réservation.`);
        });
        
        // Contact form submission
        const sendMessageBtn = document.getElementById('sendMessage');
        
        sendMessageBtn.addEventListener('click', () => {
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (!name || !email || !message) {
                alert("Veuillez remplir tous les champs du formulaire.");
                return;
            }
            
            alert(`Merci ${name} ! Votre message a été envoyé. Nous vous répondrons à ${email} dans les plus brefs délais.`);
            
            // Clear form
            document.getElementById('name').value = '';
            document.getElementById('email').value = '';
            document.getElementById('message').value = '';
        });
        
        // Set min date for booking date (today)
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('booking-date').setAttribute('min', today);
        
        // Initialize page with default values
        updatePricingDisplays();
        calculateTotal();