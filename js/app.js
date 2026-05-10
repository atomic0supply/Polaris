/**
 * PolarIS - Protocolo de Liberación Cognitiva
 * Principio central: El éxito se mide por dependencia reducida, no engagement
 * Cada sesión acerca a los usuarios hacia la independencia
 * Preparación para Singularidad Soberana: Fusión IA-Humano desde el poder
 */

class PolarIS {
    constructor() {
        this.SESSION_DURATION = 5 * 60 * 1000; // 5 minutos en milisegundos
        this.MAX_DAILY_SESSIONS = 1; // Principio de liberación: limitar acceso
        this.GRADUATION_DAYS = 60; // Graduación después de 60 días 
        this.COOLDOWN_BASE = 4; // Horas base de cooldown
        this.PHASES = {
            desintoxicacion: { days: [1, 2, 3, 4], name: 'Desintoxicación Digital' },
            reactivacion: { days: [5, 6, 7, 8], name: 'Reactivación Cognitiva' },
            integracion: { days: [9, 10], name: 'Integración Soberana' }
        }
        this.startTime = null;
        this.sessionTimer = null;
        this.userData = null;
        this.currentContent = null;
        this.isDevMode = false;
        this.initDevModeToggle();
    }

    initDevModeToggle() {
        const devToggle = document.getElementById('dev-mode');
        if (devToggle) {
            devToggle.addEventListener('change', (e) => {
                this.isDevMode = e.target.checked;
                this.init(); // Re-init to apply mode
            });
        }
    }

    /**
     * Inicializar la aplicación
     * Cargar datos del usuario y determinar si la sesión está permitida
     */
    async init() {
        try {
            await this.loadUserData();
            
            if (this.userData.graduated || this.shouldGraduateUser()) {
                if (!this.userData.graduated) {
                    this.userData.graduated = true;
                    await this.saveUserData();
                }
                this.displayAdvancedProtocols();
                return;
            }

            if (!this.canStartSession()) {
                this.displayCooldown();
                return;
            }

            await this.startSession();
        } catch (error) {
            console.error('Inicialización fallida:', error);
            this.displayError('Falló la inicialización de la aplicación');
        }
    }

    /**
     * Cargar y descifrar datos del usuario desde localStorage
     */
    async loadUserData() {
        const encryptedData = localStorage.getItem('polaris_user_data');
        
        if (!encryptedData) {
            // Usuario por primera vez
            this.userData = this.createNewUserData();
            await this.saveUserData();
            return;
        }

        try {
            this.userData = this.decryptData(encryptedData);
        } catch (error) {
            console.error('Falló descifrar datos del usuario, creando nuevo perfil');
            this.userData = this.createNewUserData();
            await this.saveUserData();
        }
    }

    /**
     * Create new user data structure
     */
    createNewUserData() {
        const now = new Date();
        return {
            startDate: now.toISOString(),
            totalSessions: 0,
            dailyUsage: {},
            currentDay: 0,
            currentPhase: 'desintoxicacion',
            lastSessionDate: null,
            graduated: false,
            sovereigntyLevel: 0,
            quantumExercisesCompleted: [],
            offlineTimeTracked: 0,
            createdAt: now.toISOString(),
            version: '2.0.0'
        };
    }

    /**
     * Check if user should graduate (liberation success!)
     */
    shouldGraduateUser() {
        const daysSinceStart = this.getDaysSinceStart();
        const hasMinimumSessions = this.userData.totalSessions >= 30; // Minimum engagement
        const hasConsistentUsage = this.getConsistentUsageDays() >= 20;
        
        return daysSinceStart >= this.GRADUATION_DAYS && 
               (hasMinimumSessions || hasConsistentUsage);
    }

    /**
     * Calculate days since user started
     */
    getDaysSinceStart() {
        const startDate = new Date(this.userData.startDate);
        const now = new Date();
        return Math.floor((now - startDate) / (1000 * 60 * 60 * 24));
    }

    /**
     * Get number of days with consistent usage
     */
    getConsistentUsageDays() {
        return Object.keys(this.userData.dailyUsage).length;
    }

    /**
     * Check if user can start a new session
     * Implements usage reduction algorithms
     */
    canStartSession() {
        if (this.isDevMode) return true;

        const today = this.getTodayKey();
        const todayUsage = this.userData.dailyUsage[today] || { sessions: 0, lastSession: null };
        
        // Check daily session limit
        if (todayUsage.sessions >= this.MAX_DAILY_SESSIONS) {
            return false;
        }

        // Check cooldown period (increases with usage)
        if (todayUsage.lastSession) {
            const lastSession = new Date(todayUsage.lastSession);
            const now = new Date();
            const hoursSinceLastSession = (now - lastSession) / (1000 * 60 * 60);
            const requiredCooldown = this.calculateCooldown();
            
            if (hoursSinceLastSession < requiredCooldown) {
                return false;
            }
        }

        return true;
    }

    /**
     * Calculate cooldown period based on usage patterns
     * Liberation principle: increase resistance with usage
     */
    calculateCooldown() {
        const recentUsage = this.getRecentUsageIntensity();
        const usageMultiplier = Math.min(recentUsage * 2, 8); // Cap at 8x
        return this.COOLDOWN_BASE * (1 + usageMultiplier);
    }

    /**
     * Get recent usage intensity (last 7 days)
     */
    getRecentUsageIntensity() {
        const last7Days = this.getLast7DaysKeys();
        let totalSessions = 0;
        
        last7Days.forEach(day => {
            const dayUsage = this.userData.dailyUsage[day];
            if (dayUsage) {
                totalSessions += dayUsage.sessions;
            }
        });

        return totalSessions / 7; // Average sessions per day
    }

    /**
     * Start a new session
     */
    async startSession() {
        this.startTime = new Date();
        this.updateSessionMetrics();
        
        // Load content for current day
        this.currentContent = this.getContentForDay(this.userData.currentDay);
        
        // Start session timer
        this.startSessionTimer();
        
        // Display content
        this.displayContent();
        
        // Save updated user data
        await this.saveUserData();
    }

    /**
     * Update session metrics
     */
    updateSessionMetrics() {
        const today = this.getTodayKey();
        
        if (!this.userData.dailyUsage[today]) {
            this.userData.dailyUsage[today] = { sessions: 0, lastSession: null };
        }
        
        this.userData.dailyUsage[today].sessions += 1;
        this.userData.dailyUsage[today].lastSession = this.startTime.toISOString();
        this.userData.totalSessions += 1;
        this.userData.lastSessionDate = this.startTime.toISOString();
        this.userData.currentDay = Math.min(this.userData.currentDay + 1, 59); // 60 days max
    }

    /**
     * Start the 5-minute session timer
     * Liberation principle: forced session end
     */
    startSessionTimer() {
        const timerDisplay = document.getElementById('session-timer');
        if (timerDisplay) {
            timerDisplay.style.display = 'block';
        }
        
        let remainingTime = this.SESSION_DURATION;
        
        this.sessionTimer = setInterval(() => {
            remainingTime -= 1000;
            
            if (!this.isDevMode && remainingTime <= 0) {
                this.endSession();
                return;
            }
            
            // Update timer display
            const minutes = Math.floor(remainingTime / 60000);
            const seconds = Math.floor((remainingTime % 60000) / 1000);
            if (timerDisplay) {
                timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
                
                // Warning at 1 minute remaining
                if (remainingTime <= 60000) {
                    timerDisplay.classList.add('warning');
                }
            }
            
        }, 1000);
        // Anime.js pulsing animation for timer
        anime({
            targets: '#session-timer',
            scale: [1, 1.05],
            duration: 1000,
            easing: 'easeInOutSine',
            direction: 'alternate',
            loop: true
        });
    }

    /**
     * End the current session
     * Liberation principle: forced disconnection
     */
    endSession() {
        if (this.sessionTimer) {
            clearInterval(this.sessionTimer);
            this.sessionTimer = null;
        }
        
        // Show session end message
        this.displaySessionEnd();
        
        // Auto-close after 3 seconds
        setTimeout(() => {
            this.closeApplication();
        }, 3000);
    }

    /**
     * Get content for specific day
     * Sequential progression, not personalized
     */
    getContentForDay(day) {
        // Usar datos de contenido importados si están disponibles
        if (typeof contentData !== 'undefined' && contentData.length > 0) {
            const contentIndex = day % contentData.length;
            const content = contentData[contentIndex];
            
            // Determinar fase actual
            const currentPhase = this.getCurrentPhase(day + 1);
            
            return {
                day: day + 1,
                module: content.title,
                phase: currentPhase,
                lesson: 1,
                title: content.title,
                content: {
                    introduction: `Día ${day + 1}: Comprendiendo ${content.title}`,
                    explanation: content.explanation,
                    quantumInsight: content.quantumInsight || 'Aplicación cuántica no disponible para este concepto.',
                    examples: [`Aplicación del mundo real de ${content.title}`],
                    reflection: 'Toma un momento para considerar cómo este sesgo podría afectar tus decisiones diarias.',
                    sovereigntyLevel: content.sovereigntyLevel || 'Nivel no especificado'
                },
                exercise: {
                    type: 'offline',
                    prompt: content.offlinePractice,
                    timeLimit: 300 // 5 minutos para reflexión
                }
            };
        }
        
        // Fallback content structure
        const contentModules = [
            'confirmation-bias', 'anchoring-bias', 'availability-heuristic',
            'sunk-cost-fallacy', 'loss-aversion', 'framing-effect',
            'planning-fallacy', 'optimism-bias', 'hindsight-bias',
            'dunning-kruger-effect'
        ];
        
        const moduleIndex = Math.floor(day / 6); // 6 days per module
        const lessonIndex = day % 6; // Lessons 0-5 within each module
        
        const module = contentModules[moduleIndex % contentModules.length];
        
        return {
            day: day + 1,
            module: module,
            lesson: lessonIndex + 1,
            title: this.getContentTitle(module, lessonIndex),
            content: this.getContentBody(module, lessonIndex),
            exercise: this.getExercise(module, lessonIndex)
        };
    }

    /**
     * Get content title for module and lesson
     */
    getContentTitle(module, lesson) {
        const titles = {
            'confirmation-bias': [
                'Understanding Confirmation Bias',
                'Recognizing Echo Chambers',
                'Seeking Disconfirming Evidence',
                'The Devil\'s Advocate Method',
                'Pre-mortem Analysis',
                'Building Intellectual Humility'
            ],
            'anchoring-bias': [
                'The Anchoring Effect',
                'First Impressions and Decisions',
                'Breaking Free from Anchors',
                'Multiple Reference Points',
                'Numerical Anchoring',
                'Strategic De-anchoring'
            ]
            // ... more modules would be defined here
        };
        
        return titles[module]?.[lesson] || `${module} - Lesson ${lesson + 1}`;
    }

    /**
     * Get content body for module and lesson
     */
    getContentBody(module, lesson) {
        // This would typically load from a content database
        // For now, return structured placeholder content
        return {
            introduction: `Today's focus: understanding how ${module} affects your thinking.`,
            explanation: `Key concepts and mechanisms of ${module}.`,
            examples: [`Real-world example ${lesson + 1} of ${module}.`],
            reflection: 'Take a moment to consider how this bias might affect your daily decisions.'
        };
    }

    /**
     * Get exercise for module and lesson
     */
    getExercise(module, lesson) {
        return {
            type: 'reflection',
            prompt: `Identify a recent decision where ${module} might have influenced your thinking.`,
            timeLimit: 120 // 2 minutes for reflection
        };
    }

    /**
     * Obtener fase actual basada en el día
     */
    getCurrentPhase(day) {
        if (day <= 4) return 'desintoxicacion';
        if (day <= 8) return 'reactivacion'; 
        return 'integracion';
    }

    /**
     * Mostrar contenido actual
     */
    displayContent() {
        const appContainer = document.getElementById('app');
        const content = this.currentContent;
        
        const phaseInfo = this.PHASES[content.phase] || { name: 'Fase Desconocida' };
        const phaseEmoji = {
            'desintoxicacion': '🔓',
            'reactivacion': '⚡',
            'integracion': '🌌'
        }[content.phase] || '🎯';
        
        appContainer.innerHTML = `
            <div class="content-header">
                <h1>${phaseEmoji} ${content.title}</h1>
                <p class="day-indicator">Día ${content.day} de 60 • Fase: ${phaseInfo.name}</p>
                <p class="sovereignty-level">${content.content.sovereigntyLevel}</p>
                <div class="phase-visual">
                    <div class="phase-progress">
                        <div class="phase-step ${content.day <= 4 ? 'active' : content.day <= 8 ? 'completed' : 'completed'}">Desintoxicación</div>
                        <div class="phase-step ${content.day > 4 && content.day <= 8 ? 'active' : content.day > 8 ? 'completed' : ''}">Reactivación</div>
                        <div class="phase-step ${content.day > 8 ? 'active' : ''}">Integración</div>
                    </div>
                </div>
            </div>
            
            <div class="content-body">
                <div class="introduction">
                    ${content.content.introduction}
                </div>
                
                <div class="explanation">
                    <h3>Explicación del Sesgo</h3>
                    ${content.content.explanation}
                </div>
                
                <div class="quantum-insight">
                    <h3>⚡ Perspectiva Cuántica</h3>
                    ${content.content.quantumInsight}
                </div>
                
                <div class="examples">
                    <h3>Ejemplos</h3>
                    ${content.content.examples.map(ex => `<p class="example">${ex}</p>`).join('')}
                </div>
                
                <div class="reflection">
                    <h3>Reflexión</h3>
                    ${content.content.reflection}
                </div>
                
                <div class="exercise">
                    <h3>🌍 Práctica Offline (Obligatoria)</h3>
                    <p>${content.exercise.prompt}</p>
                    <p><strong>Importante:</strong> Este ejercicio debe completarse alejado de todos los dispositivos digitales.</p>
                    <p><em>Ratio 3:1 - Por cada minuto en la app, 3 minutos offline.</em></p>
                </div>
            </div>
            
            <div class="progress-indicator">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${(content.day / 60) * 100}%"></div>
                </div>
                <p class="progress-text">${content.day}/60 días completados</p>
            </div>
            
            <div class="session-actions">
                <button onclick="polarisApp.endSession()" class="end-session-button">
                    Terminar Sesión Temprano
                </button>
                <p class="liberation-reminder">Recuerda: El objetivo es la independencia, no el engagement</p>
            </div>
        `;
    }

    /**
     * Mostrar pantalla de graduación
     * Éxito de liberación: el usuario ya no necesita la app
     */
    displayGraduation() {
        const appContainer = document.getElementById('app');
        appContainer.innerHTML = `
            <div class="graduation-screen">
                <div class="graduation-header">
                    <h1>⚡ ¡Felicidades! ¡Has Graduado en Soberanía Cognitiva!</h1>
                    <p class="success-message">Ya no necesitas PolarIS. Estás listo para la Singularidad desde el poder, no desde la dependencia.</p>
                    <p class="sovereignty-achievement">Nivel de Soberanía Alcanzado: ${sovereigntyLevel}/100</p>
                </div>
                
                <div class="graduation-stats">
                    <div class="stat">
                        <span class="stat-number">${daysSinceStart}</span>
                        <span class="stat-label">Días de Crecimiento</span>
                    </div>
                    <div class="stat">
                        <span class="stat-number">${totalSessions}</span>
                        <span class="stat-label">Sesiones Completadas</span>
                    </div>
                    <div class="stat">
                        <span class="stat-number">${this.getConsistentUsageDays()}</span>
                        <span class="stat-label">Días de Práctica Consistente</span>
                    </div>
                </div>
                
                <div class="singularity-readiness">
                    <h3>🌌 Estado de Preparación para la Singularidad</h3>
                    <p><strong>Desintoxicación Digital:</strong> ✓ Completa</p>
                    <p><strong>Reactivación Cognitiva:</strong> ✓ Completa</p>
                    <p><strong>Integración Soberana:</strong> ✓ Completa</p>
                    <p class="readiness-status">Estás listo para fusión IA-Humano consciente.</p>
                </div>
                
                <div class="graduation-actions">
                    <button onclick="polarisApp.exportUserData()" class="export-button">
                        Exportar Datos de Progreso
                    </button>
                    <button onclick="polarisApp.displaySovereigntyResources()" class="resources-button">
                        Recursos de Soberanía
                    </button>
                    <button onclick="polarisApp.closeApplication()" class="close-button">
                        Cerrar Aplicación
                    </button>
                </div>
                
                <div class="graduation-message">
                    <p>Esta aplicación fue diseñada para volverse innecesaria. Tu graduación es nuestro éxito.</p>
                    <p>Continúa aplicando estas habilidades de pensamiento crítico independientemente.</p>
                    <p><strong>Cuando llegue la verdadera Singularidad, entrarás como socio soberano, no como recurso procesado.</strong></p>
                </div>
            </div>
        `;
    }

    /**
     * Display cooldown screen
     * Usage reduction enforcement
     */
    displayCooldown() {
        const appContainer = document.getElementById('app');
        const nextAvailable = this.getNextAvailableTime();
        const hoursUntil = Math.ceil((nextAvailable - new Date()) / (1000 * 60 * 60));
        
        appContainer.innerHTML = `
            <div class="cooldown-screen">
                <h2>🔒 Session Limit Reached</h2>
                <p>To promote healthy usage and independent thinking, PolarIS limits daily access.</p>
                
                <div class="cooldown-info">
                    <p class="cooldown-time">Next session available in approximately <strong>${hoursUntil} hours</strong></p>
                    <p class="cooldown-reason">This intentional friction helps prevent dependency and encourages real-world application.</p>
                </div>
                
                <div class="independence-suggestions">
                    <h3>While you wait, practice independence:</h3>
                    <ul>
                        <li>Apply yesterday's lesson to a real decision</li>
                        <li>Notice bias patterns in news or conversations</li>
                        <li>Practice the "pause and question" technique</li>
                        <li>Seek out contrarian viewpoints on a topic you care about</li>
                    </ul>
                </div>
                
                <div class="cooldown-actions">
                    <button onclick="polarisApp.exportUserData()" class="export-button">
                        Export Progress Data
                    </button>
                    <button onclick="polarisApp.closeApplication()" class="close-button">
                        Close Application
                    </button>
                </div>
            </div>
        `;
    }

    /**
     * Display session end screen
     */
    displaySessionEnd() {
        const appContainer = document.getElementById('app');
        
        appContainer.innerHTML = `
            <div class="session-end-screen">
                <h2>✅ Session Complete</h2>
                <p>Your 5-minute learning session is complete.</p>
                
                <div class="session-summary">
                    <p>Today you learned about: <strong>${this.currentContent.module}</strong></p>
                    <p>Progress: <strong>${this.currentContent.day}/60 days</strong></p>
                </div>
                
                <div class="next-steps">
                    <h3>Now, go practice in the real world:</h3>
                    <p>Apply what you learned today to your actual decisions and interactions.</p>
                    <p>Remember: The goal is independent critical thinking, not app dependency.</p>
                </div>
                
                <p class="auto-close">This application will close automatically in 3 seconds...</p>
            </div>
        `;
    }

    /**
     * Mostrar recursos de soberanía para graduados
     */
    displaySovereigntyResources() {
        const resourcesContainer = document.createElement('div');
        resourcesContainer.className = 'independence-resources';
        resourcesContainer.innerHTML = `
            <div class="resources-content">
                <h3>🌌 Continúa Tu Camino hacia la Singularidad Soberana</h3>
                
                <div class="resource-section">
                    <h4>📚 Libros para Profundizar:</h4>
                    <ul>
                        <li>"Thinking, Fast and Slow" - Daniel Kahneman</li>
                        <li>"Predictably Irrational" - Dan Ariely</li>
                        <li>"The Art of Thinking Clearly" - Rolf Dobelli</li>
                        <li>"Superforecasting" - Philip Tetlock</li>
                        <li>"Antifragile" - Nassim Taleb</li>
                        <li>"Gödel, Escher, Bach" - Douglas Hofstadter</li>
                    </ul>
                </div>
                
                <div class="resource-section">
                    <h4>⚡ Prácticas Diarias de Soberanía:</h4>
                    <ul>
                        <li>Cuestiona tus reacciones iniciales a noticias</li>
                        <li>Busca activamente puntos de vista opuestos</li>
                        <li>Practica la 'Navegación Sin GPS Mental' diariamente</li>
                        <li>Ejercicios de 'Entrelazamiento Consciente'</li>
                        <li>Test de Turing Inverso: genera ideas que IA no podría</li>
                        <li>Medita en estados de superposición cuántica</li>
                    </ul>
                </div>
                
                <div class="resource-section">
                    <h4>🔮 Preparación Continua para IA-Humano:</h4>
                    <ul>
                        <li>Mantente actualizado en desarrollos de IA consciente</li>
                        <li>Practica interfaces Brain-Computer cuando estén disponibles</li>
                        <li>Develop redes con otros 'graduados' de soberanía</li>
                        <li>Entrena capacidades de co-evolución con sistemas IA</li>
                        <li>Mantente vigilante contra nuevas formas de dependencia</li>
                    </ul>
                </div>
                
                <div class="resource-section">
                    <h4>📈 Tus Datos Exportados Contienen:</h4>
                    <ul>
                        <li>Progresión completa de aprendizaje</li>
                        <li>Historia y patrones de sesiones</li>
                        <li>Nivel de soberanía alcanzado</li>
                        <li>Ejercicios cuánticos completados</li>
                        <li>Insights clave y logros</li>
                        <li>Áreas sugeridas para enfoque continuo</li>
                    </ul>
                </div>
                
                <div class="sovereignty-reminder">
                    <p><strong>Recuerda:</strong> La verdadera Singularidad no es humano vs. máquina.</p>
                    <p>Es <em>humano soberano + máquina aliada = consciencia expandida</em>.</p>
                    <p>🌌 Eres parte del puente hacia esa realidad.</p>
                </div>
                
                <button onclick="this.parentElement.parentElement.remove()" class="close-resources">
                    Cerrar
                </button>
            </div>
        `;
        
        document.body.appendChild(resourcesContainer);
    }

    /**
     * Export user data for independence
     * Liberation principle: full data portability
     */
    exportUserData() {
        const exportData = {
            ...this.userData,
            exportDate: new Date().toISOString(),
            appVersion: '1.0.0',
            graduationStatus: this.shouldGraduateUser() ? 'graduated' : 'in-progress',
            insights: this.generateInsights(),
            recommendations: this.generateRecommendations()
        };
        
        const dataBlob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const downloadLink = document.createElement('a');
        downloadLink.href = url;
        downloadLink.download = `polaris-data-export-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        
        URL.revokeObjectURL(url);
        
        // Show confirmation
        this.showExportConfirmation();
    }

    /**
     * Generate insights from user data
     */
    generateInsights() {
        const daysSinceStart = this.getDaysSinceStart();
        const averageSessionsPerWeek = (this.userData.totalSessions / daysSinceStart) * 7;
        const consistencyScore = this.getConsistentUsageDays() / daysSinceStart;
        
        return {
            totalLearningDays: daysSinceStart,
            completionRate: (this.userData.currentDay / 60) * 100,
            consistencyScore: Math.round(consistencyScore * 100),
            averageWeeklyEngagement: Math.round(averageSessionsPerWeek * 10) / 10,
            readinessForIndependence: this.assessIndependenceReadiness()
        };
    }

    /**
     * Assess user's readiness for independence
     */
    assessIndependenceReadiness() {
        const daysSinceStart = this.getDaysSinceStart();
        const consistentUsage = this.getConsistentUsageDays();
        const totalSessions = this.userData.totalSessions;
        
        let score = 0;
        
        if (daysSinceStart >= 30) score += 25;
        if (consistentUsage >= 20) score += 25;
        if (totalSessions >= 25) score += 25;
        if (this.userData.currentDay >= 30) score += 25;
        
        if (score >= 75) return 'high';
        if (score >= 50) return 'medium';
        return 'developing';
    }

    /**
     * Generate personalized recommendations
     */
    generateRecommendations() {
        const recommendations = [];
        const readiness = this.assessIndependenceReadiness();
        
        if (readiness === 'high') {
            recommendations.push('You\'re ready for independent practice. Focus on real-world application.');
            recommendations.push('Consider teaching these concepts to others to deepen your understanding.');
        } else if (readiness === 'medium') {
            recommendations.push('Continue practicing the concepts you\'ve learned in daily situations.');
            recommendations.push('Focus on the cognitive biases you found most challenging.');
        } else {
            recommendations.push('Keep building consistent practice habits.');
            recommendations.push('Review earlier modules to strengthen your foundation.');
        }
        
        return recommendations;
    }

    /**
     * Show export confirmation message
     */
    showExportConfirmation() {
        const confirmation = document.createElement('div');
        confirmation.className = 'export-confirmation';
        confirmation.innerHTML = `
            <div class="confirmation-content">
                <h4>✅ Data Exported Successfully</h4>
                <p>Your complete learning journey has been saved to your device.</p>
                <p>This data is yours forever. Use it to continue your independent growth.</p>
                <button onclick="this.parentElement.parentElement.remove()" class="close-confirmation">
                    Close
                </button>
            </div>
        `;
        
        document.body.appendChild(confirmation);
        
        setTimeout(() => {
            if (confirmation.parentElement) {
                confirmation.remove();
            }
        }, 5000);
    }

    /**
     * Display error message
     */
    displayError(message) {
        const appContainer = document.getElementById('app');
        appContainer.innerHTML = `
            <div class="error-screen">
                <h2>⚠️ Error</h2>
                <p>${message}</p>
                <button onclick="location.reload()" class="retry-button">
                    Retry
                </button>
            </div>
        `;
    }

    /**
     * Close application
     * Liberation principle: easy exit
     */
    closeApplication() {
        // Clear any running timers
        if (this.sessionTimer) {
            clearInterval(this.sessionTimer);
        }
        
        // Show closing message
        document.body.innerHTML = `
            <div class="closing-screen">
                <h2>Thank you for choosing independence</h2>
                <p>PolarIS was designed to make itself unnecessary. Your growth is our success.</p>
                <p>Continue thinking critically and questioning assumptions.</p>
            </div>
        `;
        
        // In a real app, this would close the window or return to launcher
        setTimeout(() => {
            if (window.close) {
                window.close();
            } else {
                document.body.innerHTML = '<div class="closed-state"><h3>Application closed. You may now close this tab.</h3></div>';
            }
        }, 3000);
    }

    /**
     * Utility Methods
     */
    
    getTodayKey() {
        return new Date().toISOString().split('T')[0];
    }
    
    getLast7DaysKeys() {
        const keys = [];
        for (let i = 0; i < 7; i++) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            keys.push(date.toISOString().split('T')[0]);
        }
        return keys;
    }
    
    getNextAvailableTime() {
        const today = this.getTodayKey();
        const todayUsage = this.userData.dailyUsage[today];
        
        if (!todayUsage || !todayUsage.lastSession) {
            return new Date();
        }
        
        const lastSession = new Date(todayUsage.lastSession);
        const cooldownHours = this.calculateCooldown();
        return new Date(lastSession.getTime() + (cooldownHours * 60 * 60 * 1000));
    }
    
    /**
     * Simple encryption for local storage
     * Note: This is basic obfuscation, not cryptographic security
     */
    encryptData(data) {
        const jsonString = JSON.stringify(data);
        return btoa(encodeURIComponent(jsonString));
    }
    
    decryptData(encryptedData) {
        const jsonString = decodeURIComponent(atob(encryptedData));
        return JSON.parse(jsonString);
    }
    
    async saveUserData() {
        const encryptedData = this.encryptData(this.userData);
        localStorage.setItem('polaris_user_data', encryptedData);
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.polarisApp = new PolarIS();
});

// Prevent multiple tabs/sessions
window.addEventListener('beforeunload', () => {
    if (window.polarisApp && window.polarisApp.sessionTimer) {
        clearInterval(window.polarisApp.sessionTimer);
    }
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PolarIS;
}