/* ============================================
   GENO-GAME — Application Logic
   ============================================ */

class GenoGame {
    constructor() {
        // Application State
        this.state = {
            currentStep: 0,
            language: 'ru',
            lessonConfig: {
                subject: '',
                topic: '',
                goal: '',
                level: 'B1',
                students: 20,
                format: 'groups',
                prepTime: '2-5',
                playTime: '30-45'
            },
            selectedGameType: null,
            gameSettings: {
                mandatoryField: '',
                roles: '',
                conflict: '',
                constraints: '',
                resources: '',
                resultFormat: ''
            },
            generatedPrompts: {
                full: '',
                chain: []
            }
        };
        
        // Initialize
        this.init();
    }
    
    init() {
        // Load saved state from localStorage
        this.loadState();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Apply localization
        this.applyLocalization();
        
        // Update UI based on state
        this.updateUI();
    }
    
    // ============================================
    // State Management
    // ============================================
    
    loadState() {
        const saved = localStorage.getItem('genoGameState');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                // Merge with default state to handle new properties
                this.state = { ...this.state, ...parsed };
            } catch (e) {
                console.warn('Could not load saved state:', e);
            }
        }
        
        // Load language preference
        const savedLang = localStorage.getItem('genoGameLang');
        if (savedLang) {
            this.state.language = savedLang;
        }
    }
    
    saveState() {
        localStorage.setItem('genoGameState', JSON.stringify(this.state));
        localStorage.setItem('genoGameLang', this.state.language);
    }
    
    // ============================================
    // Event Listeners
    // ============================================
    
    setupEventListeners() {
        // Language switcher
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.setLanguage(btn.dataset.lang);
            });
        });
        
        // Lesson form submission (Step 1)
        const lessonForm = document.getElementById('lessonForm');
        if (lessonForm) {
            lessonForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLessonFormSubmit();
            });
        }
        
        // Goal select - show hints
        const goalSelect = document.getElementById('goal');
        if (goalSelect) {
            goalSelect.addEventListener('change', (e) => {
                this.showGoalHint(e.target.value);
            });
        }
        
        // Level type switch
        document.querySelectorAll('.level-type-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.switchLevelType(btn.dataset.type);
            });
        });
        
        // Game settings form (Step 3)
        const settingsForm = document.getElementById('gameSettingsForm');
        if (settingsForm) {
            settingsForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleGameSettingsSubmit();
            });
        }
        
        // Prompt tabs (Step 4)
        document.querySelectorAll('.prompt-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                this.switchPromptTab(tab.dataset.tab);
            });
        });
        
        // Students input change
        const studentsInput = document.getElementById('students');
        if (studentsInput) {
            studentsInput.addEventListener('change', () => {
                this.state.lessonConfig.students = parseInt(studentsInput.value) || 20;
            });
        }
    }
    
    // ============================================
    // Navigation
    // ============================================
    
    goToStep(step) {
        // Hide current screen
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show target screen
        const targetId = step === 0 ? 'landing' : `step${step}`;
        const targetScreen = document.getElementById(targetId);
        if (targetScreen) {
            targetScreen.classList.add('active');
        }
        
        this.state.currentStep = step;
        this.saveState();
        
        // Update screen-specific content
        if (step === 2) {
            this.updateLessonSummary();
        } else if (step === 3) {
            this.updateGameSettingsScreen();
        } else if (step === 4) {
            this.generatePrompts();
            this.displayPrompts();
        }
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // ============================================
    // Localization
    // ============================================
    
    setLanguage(lang) {
        this.state.language = lang;
        this.saveState();
        
        // Update language buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
        
        this.applyLocalization();
    }
    
    applyLocalization() {
        const lang = this.state.language;
        const strings = window.i18n[lang];
        
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            if (strings[key]) {
                el.textContent = strings[key];
            }
        });
        
        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.dataset.i18nPlaceholder;
            if (strings[key]) {
                el.placeholder = strings[key];
            }
        });
        
        // Update select options
        this.updateSelectOptions();
    }
    
    updateSelectOptions() {
        const lang = this.state.language;
        const goalSelect = document.getElementById('goal');
        
        if (goalSelect) {
            const options = goalSelect.querySelectorAll('option[data-i18n]');
            options.forEach(opt => {
                const key = opt.dataset.i18n;
                if (window.i18n[lang][key]) {
                    opt.textContent = window.i18n[lang][key];
                }
            });
        }
    }
    
    t(key, replacements = {}) {
        const lang = this.state.language;
        let text = window.i18n[lang][key] || key;
        
        // Replace placeholders
        Object.keys(replacements).forEach(k => {
            text = text.replace(new RegExp(`{${k}}`, 'g'), replacements[k]);
        });
        
        return text;
    }
    
    // ============================================
    // Step 1: Lesson Parameters
    // ============================================
    
    showGoalHint(goalValue) {
        document.querySelectorAll('.goal-hint').forEach(hint => {
            hint.classList.toggle('active', hint.dataset.goal === goalValue);
        });
    }
    
    switchLevelType(type) {
        // Update buttons
        document.querySelectorAll('.level-type-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.type === type);
        });
        
        // Show/hide level options
        document.querySelector('.language-levels').classList.toggle('active', type === 'language');
        document.querySelector('.general-levels').classList.toggle('active', type === 'general');
        
        // Reset selection to first option in new type
        const levelOptions = document.querySelector(`.${type === 'language' ? 'language' : 'general'}-levels`);
        const firstRadio = levelOptions.querySelector('input[type="radio"]');
        if (firstRadio) {
            firstRadio.checked = true;
            this.state.lessonConfig.level = firstRadio.value;
        }
    }
    
    adjustStudents(delta) {
        const input = document.getElementById('students');
        let value = parseInt(input.value) || 20;
        value = Math.max(2, Math.min(100, value + delta));
        input.value = value;
        this.state.lessonConfig.students = value;
    }
    
    handleLessonFormSubmit() {
        // Gather form data
        const form = document.getElementById('lessonForm');
        const formData = new FormData(form);
        
        this.state.lessonConfig = {
            subject: formData.get('subject') || '',
            topic: formData.get('topic') || '',
            goal: document.getElementById('goal').value,
            level: formData.get('level') || 'B1',
            students: parseInt(formData.get('students')) || 20,
            format: formData.get('format') || 'groups',
            prepTime: formData.get('prepTime') || '2-5',
            playTime: formData.get('playTime') || '30-45'
        };
        
        this.saveState();
        this.goToStep(2);
    }
    
    // ============================================
    // Step 2: Game Format Selection
    // ============================================
    
    updateLessonSummary() {
        const { students, format, playTime, goal } = this.state.lessonConfig;
        const lang = this.state.language;
        
        // Update summary items
        document.getElementById('summaryStudents').textContent = 
            `${students} ${lang === 'ru' ? 'учеников' : 'students'}`;
        
        document.getElementById('summaryFormat').textContent = 
            window.WORK_FORMATS[format]?.[lang] || format;
        
        document.getElementById('summaryTime').textContent = `${playTime} ${lang === 'ru' ? 'мин' : 'min'}`;
        
        document.getElementById('summaryGoal').textContent = 
            window.EDUCATIONAL_GOALS[goal]?.[lang] || goal;
    }
    
    selectGameType(gameType) {
        this.state.selectedGameType = gameType;
        this.saveState();
        this.goToStep(3);
    }
    
    // ============================================
    // Step 3: Game Settings
    // ============================================
    
    updateGameSettingsScreen() {
        const gameType = this.state.selectedGameType;
        const lang = this.state.language;
        
        if (!gameType || !window.GAME_TYPES[gameType]) return;
        
        const gameData = window.GAME_TYPES[gameType];
        
        // Update game name
        const gameName = this.t(`gameTypes.${gameType}.name`);
        document.getElementById('selectedGameName').textContent = gameName;
        
        // Update mandatory field label and placeholder
        const fieldData = gameData.mandatoryField[lang];
        document.getElementById('mandatoryFieldLabel').textContent = fieldData.label;
        const mandatoryInput = document.getElementById('mandatoryField');
        mandatoryInput.placeholder = fieldData.placeholder;
        mandatoryInput.value = this.state.gameSettings.mandatoryField || '';
        
        // Update recommendations
        this.updateRecommendations();
        
        // Hide suggestions panel
        document.getElementById('suggestions').classList.add('hidden');
    }
    
    updateRecommendations() {
        const { students, format } = this.state.lessonConfig;
        const gameType = this.state.selectedGameType;
        const lang = this.state.language;
        
        let recommendations = [];
        
        if (format === 'groups') {
            // Calculate optimal group size (4-6 people per group)
            const groupSize = students <= 15 ? 3 : students <= 25 ? 5 : 6;
            const groups = Math.ceil(students / groupSize);
            const perGroup = Math.ceil(students / groups);
            
            recommendations.push(
                this.t('recommendations.groups', { count: students, groups, perGroup })
            );
        } else if (format === 'pairs') {
            const pairs = Math.floor(students / 2);
            recommendations.push(
                this.t('recommendations.pairs', { count: students, pairs })
            );
            if (students % 2 !== 0) {
                recommendations.push(lang === 'ru' ? 
                    '1 ученик может быть наблюдателем или присоединиться к паре' :
                    '1 student can be an observer or join a pair');
            }
        } else {
            recommendations.push(this.t('recommendations.individual'));
        }
        
        // Game-specific recommendations
        if (gameType === 'debates') {
            const speakers = Math.min(10, Math.floor(students * 0.4));
            const analysts = students - speakers;
            recommendations.push(
                this.t('recommendations.debates', { speakers, analysts })
            );
        }
        
        // Display recommendations
        const content = document.getElementById('recommendationsContent');
        content.innerHTML = `<ul>${recommendations.map(r => `<li>${r}</li>`).join('')}</ul>`;
    }
    
    suggestVariants() {
        const gameType = this.state.selectedGameType;
        const lang = this.state.language;
        
        if (!gameType || !window.GAME_TYPES[gameType]) return;
        
        const suggestions = window.GAME_TYPES[gameType].suggestions[lang];
        const panel = document.getElementById('suggestions');
        const list = panel.querySelector('.suggestions-list');
        
        list.innerHTML = suggestions.map(s => 
            `<button type="button" class="suggestion-btn" onclick="app.selectSuggestion('${s.replace(/'/g, "\\'")}')">${s}</button>`
        ).join('');
        
        panel.classList.remove('hidden');
    }
    
    selectSuggestion(value) {
        document.getElementById('mandatoryField').value = value;
        document.getElementById('suggestions').classList.add('hidden');
    }
    
    handleGameSettingsSubmit() {
        // Gather settings
        this.state.gameSettings = {
            mandatoryField: document.getElementById('mandatoryField').value,
            roles: document.getElementById('roles')?.value || '',
            conflict: document.getElementById('conflict')?.value || '',
            constraints: document.getElementById('constraints')?.value || '',
            resources: document.getElementById('resources')?.value || '',
            resultFormat: document.getElementById('resultFormat')?.value || ''
        };
        
        this.saveState();
        this.goToStep(4);
    }
    
    // ============================================
    // Step 4: Prompt Generation
    // ============================================
    
    generatePrompts() {
        const { lessonConfig, selectedGameType, gameSettings } = this.state;
        const lang = this.state.language;
        
        if (!selectedGameType || !window.PROMPT_TEMPLATES[selectedGameType]) {
            console.error('No template for game type:', selectedGameType);
            return;
        }
        
        const template = window.PROMPT_TEMPLATES[selectedGameType];
        
        // Prepare replacement data
        const goalText = window.EDUCATIONAL_GOALS[lessonConfig.goal]?.[lang] || lessonConfig.goal;
        const formatText = window.WORK_FORMATS[lessonConfig.format]?.[lang] || lessonConfig.format;
        const levelText = window.LEVELS[lessonConfig.level]?.[lang] || lessonConfig.level;
        
        // Build extended settings string
        let extendedSettings = '';
        if (gameSettings.roles) {
            extendedSettings += `\n${lang === 'ru' ? 'Роли' : 'Roles'}: ${gameSettings.roles}`;
        }
        if (gameSettings.conflict) {
            extendedSettings += `\n${lang === 'ru' ? 'Конфликт' : 'Conflict'}: ${gameSettings.conflict}`;
        }
        if (gameSettings.constraints) {
            extendedSettings += `\n${lang === 'ru' ? 'Ограничения' : 'Constraints'}: ${gameSettings.constraints}`;
        }
        if (gameSettings.resources) {
            extendedSettings += `\n${lang === 'ru' ? 'Ресурсы' : 'Resources'}: ${gameSettings.resources}`;
        }
        if (gameSettings.resultFormat) {
            extendedSettings += `\n${lang === 'ru' ? 'Формат результата' : 'Result format'}: ${gameSettings.resultFormat}`;
        }
        
        if (extendedSettings) {
            extendedSettings = `\n${lang === 'ru' ? 'ДОПОЛНИТЕЛЬНЫЕ ПАРАМЕТРЫ' : 'ADDITIONAL PARAMETERS'}:${extendedSettings}`;
        }
        
        const replacements = {
            subject: lessonConfig.subject,
            topic: lessonConfig.topic,
            goal: goalText,
            level: levelText,
            students: lessonConfig.students,
            format: formatText,
            prepTime: lessonConfig.prepTime,
            playTime: lessonConfig.playTime,
            mandatoryField: gameSettings.mandatoryField,
            extendedSettings: extendedSettings
        };
        
        // Generate full prompt
        let fullPrompt = template.full[lang];
        Object.keys(replacements).forEach(key => {
            fullPrompt = fullPrompt.replace(new RegExp(`{${key}}`, 'g'), replacements[key]);
        });
        this.state.generatedPrompts.full = fullPrompt;
        
        // Generate chain prompts
        const chainPrompts = template.chain[lang].map(item => {
            let prompt = item.prompt;
            Object.keys(replacements).forEach(key => {
                prompt = prompt.replace(new RegExp(`{${key}}`, 'g'), replacements[key]);
            });
            return {
                title: item.title,
                prompt: prompt
            };
        });
        this.state.generatedPrompts.chain = chainPrompts;
        
        this.saveState();
    }
    
    displayPrompts() {
        const { lessonConfig, generatedPrompts } = this.state;
        const lang = this.state.language;
        
        // Update final summary
        const goalText = window.EDUCATIONAL_GOALS[lessonConfig.goal]?.[lang] || lessonConfig.goal;
        const formatText = window.WORK_FORMATS[lessonConfig.format]?.[lang] || lessonConfig.format;
        
        document.getElementById('finalSummary').textContent = 
            `${lessonConfig.students} ${lang === 'ru' ? 'учеников' : 'students'} • ${lang === 'ru' ? 'формат' : 'format'}: ${formatText} • ${lang === 'ru' ? 'цель' : 'goal'}: ${goalText}`;
        
        // Display full prompt
        document.getElementById('fullPromptContent').textContent = generatedPrompts.full;
        
        // Display chain prompts
        const chainContainer = document.getElementById('chainPromptContent');
        chainContainer.innerHTML = generatedPrompts.chain.map((item, index) => `
            <div class="chain-item">
                <div class="chain-item-header">
                    <div class="chain-step">
                        <span class="chain-number">${index + 1}</span>
                        <span class="chain-title">${item.title}</span>
                    </div>
                    <button class="btn-copy-chain" onclick="app.copyChainItem(${index})">
                        <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                            <rect x="6" y="6" width="10" height="10" rx="2" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M4 12V4C4 2.89543 4.89543 2 6 2H12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                        <span>${lang === 'ru' ? 'Копировать' : 'Copy'}</span>
                    </button>
                </div>
                <div class="chain-item-content">${item.prompt}</div>
            </div>
        `).join('');
    }
    
    switchPromptTab(tab) {
        // Update tabs
        document.querySelectorAll('.prompt-tab').forEach(t => {
            t.classList.toggle('active', t.dataset.tab === tab);
        });
        
        // Show/hide panels
        document.getElementById('fullPromptPanel').classList.toggle('active', tab === 'full');
        document.getElementById('chainPromptPanel').classList.toggle('active', tab === 'chain');
    }
    
    // ============================================
    // Copy Functionality
    // ============================================
    
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            this.showToast();
            return true;
        } catch (err) {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.left = '-9999px';
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
                this.showToast();
                return true;
            } catch (e) {
                console.error('Copy failed:', e);
                return false;
            } finally {
                document.body.removeChild(textarea);
            }
        }
    }
    
    copyPrompt(type) {
        if (type === 'full') {
            this.copyToClipboard(this.state.generatedPrompts.full);
        } else if (type === 'chain') {
            const allChain = this.state.generatedPrompts.chain
                .map((item, i) => `--- ${this.state.language === 'ru' ? 'ПРОМПТ' : 'PROMPT'} ${i + 1}: ${item.title} ---\n\n${item.prompt}`)
                .join('\n\n\n');
            this.copyToClipboard(allChain);
        }
    }
    
    copyChainItem(index) {
        const item = this.state.generatedPrompts.chain[index];
        if (item) {
            this.copyToClipboard(item.prompt);
        }
    }
    
    showToast() {
        const toast = document.getElementById('toast');
        toast.classList.add('visible');
        
        setTimeout(() => {
            toast.classList.remove('visible');
        }, 2000);
    }
    
    // ============================================
    // UI Updates
    // ============================================
    
    updateUI() {
        // Set language buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === this.state.language);
        });
        
        // Restore form values if returning to step 1
        const { lessonConfig } = this.state;
        
        const subjectInput = document.getElementById('subject');
        if (subjectInput && lessonConfig.subject) {
            subjectInput.value = lessonConfig.subject;
        }
        
        const topicInput = document.getElementById('topic');
        if (topicInput && lessonConfig.topic) {
            topicInput.value = lessonConfig.topic;
        }
        
        const goalSelect = document.getElementById('goal');
        if (goalSelect && lessonConfig.goal) {
            goalSelect.value = lessonConfig.goal;
            this.showGoalHint(lessonConfig.goal);
        }
        
        const studentsInput = document.getElementById('students');
        if (studentsInput) {
            studentsInput.value = lessonConfig.students;
        }
        
        // Set format
        const formatRadio = document.querySelector(`input[name="format"][value="${lessonConfig.format}"]`);
        if (formatRadio) {
            formatRadio.checked = true;
        }
        
        // Set times
        const prepTimeRadio = document.querySelector(`input[name="prepTime"][value="${lessonConfig.prepTime}"]`);
        if (prepTimeRadio) {
            prepTimeRadio.checked = true;
        }
        
        const playTimeRadio = document.querySelector(`input[name="playTime"][value="${lessonConfig.playTime}"]`);
        if (playTimeRadio) {
            playTimeRadio.checked = true;
        }
        
        // Set level
        const levelRadio = document.querySelector(`input[name="level"][value="${lessonConfig.level}"]`);
        if (levelRadio) {
            levelRadio.checked = true;
            
            // Switch level type if needed
            const isLanguageLevel = ['A1', 'A2', 'B1', 'B2', 'C1'].includes(lessonConfig.level);
            const levelType = isLanguageLevel ? 'language' : 'general';
            
            document.querySelectorAll('.level-type-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.type === levelType);
            });
            
            document.querySelector('.language-levels').classList.toggle('active', isLanguageLevel);
            document.querySelector('.general-levels').classList.toggle('active', !isLanguageLevel);
        }
    }
}

// Initialize the application
const app = new GenoGame();

// Make app globally accessible for onclick handlers
window.app = app;


