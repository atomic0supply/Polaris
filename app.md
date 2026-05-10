# **PolarIS: Product Requirements Document**
*Version 2.0 - True Independence Edition*

---

## **Executive Summary**

**PolarIS** es una app anti-app: un entrenador temporal de consciencia que usa paradojas y sesgos cognitivos para fortalecer tu mente, con el objetivo final de que NO la necesites. Cada interacción te hace más independiente, no más dependiente.

**Visión**: *"La mejor app es la que te enseña a no necesitar apps"*

**Propuesta de Valor Radical**: La única app diseñada para autodestruirse cuando alcanzas maestría mental.

---

## **1. PRINCIPIOS FUNDAMENTALES**

### **1.1 Anti-Algoritmo Absoluto** 🚫
- **NO perfil de usuario**: Cada sesión es amnésica
- **NO predicción**: Contenido 100% aleatorio o secuencial fijo
- **NO personalización**: Mismo contenido para todos
- **NO machine learning**: Solo lógica determinística
- **NO cookies/tracking**: Sesión volátil en memoria

### **1.2 Arquitectura de Independencia** 💪
```
Semana 1-2: Usas la app diariamente (10 min)
Semana 3-4: Reduces a cada 2 días (7 min)
Mes 2: Solo 2 veces/semana (5 min)
Mes 3: 1 vez/semana (verificación)
Mes 4+: Graduación → Auto-eliminación
```

### **1.3 Transparencia Radical** 🔓
- **Código fuente**: 100% open source (MIT License)
- **Datos locales**: Todo en tu dispositivo, encriptado
- **Exportable**: Tu progreso en JSON/PDF cuando quieras
- **Sin servidor**: P2P opcional para Tribal Grounds

---

## **2. FUNCIONALIDADES CORE REDISEÑADAS**

### **2.1 Entrenador de Paradojas (NO Personalizado)** 🎲

#### **Sistema Completamente Aleatorio**
```javascript
// NO hay perfil de usuario
getDailyMission = () => {
  const seed = new Date().toDateString(); // Mismo para TODOS hoy
  const missions = getAllMissions();
  return missions[hashDate(seed) % missions.length];
}

// Sin tracking de completadas
// Sin adaptación a preferencias
// Sin análisis de comportamiento
```

#### **Progresión Fija Universal**
- **Día 1-7**: Sesgos básicos (todos ven los mismos)
- **Día 8-21**: Paradojas de probabilidad
- **Día 22-40**: Paradojas de percepción
- **Día 41-60**: Meta-paradojas
- **Día 61+**: Modo "Ya no me necesitas"

---

### **2.2 Ejercicios de Fortalecimiento Sin Pantalla** 🧘

#### **Concentración Analógica**
Cada misión incluye versión OFFLINE obligatoria:

**Digital (1 min)**: "Lee sobre el sesgo de anclaje"
**Analógico (5 min)**: "Sal y negocia algo usando anclaje sin consultar el teléfono"

#### **Catálogo de Prácticas Offline**
1. **Meditación del Observador**: Detecta 5 sesgos en conversaciones reales
2. **Caminata Paradójica**: Camina sin destino hasta encontrar uno
3. **Diario de Patrones**: Papel y lápiz, sin digital
4. **Conversación Cuántica**: Mantén 2 opiniones opuestas simultáneamente
5. **Ayuno Digital**: Resuelve problemas sin buscar en Google

#### **Ratio Obligatorio**
- Por cada minuto en app → 3 minutos de práctica offline
- La app BLOQUEA si no cumples el ratio
- "Has estado 5 min aquí. Sal 15 min. App bloqueada hasta entonces."

---

### **2.3 Activador de Intuición Natural** 🌟

#### **Ejercicios de Reconexión**
```
LUNES: "Predicción sin datos"
- Adivina 3 cosas sobre tu día sin revisar calendario
- Verifica al final del día
- NO se guarda el resultado (sin perfil)

MARTES: "Decisión visceral"
- Toma 5 decisiones solo con intuición
- Sin googlear, sin preguntar a IA
- Observa resultados sin juzgar

MIÉRCOLES: "Sincronicidad activa"
- Busca 3 "coincidencias" significativas
- No uses tecnología para crearlas
- Solo observación directa
```

#### **Sin Feedback Digital**
- NO hay "puntaje de intuición"
- NO hay tracking de aciertos
- Solo auto-observación consciente

---

### **2.4 Detector de Manipulación (Educación Pura)** 🛡️

#### **Biblioteca Estática de Tácticas**
150 técnicas de manipulación explicadas:
- Dark patterns en UX
- Sesgos en algoritmos
- Trucos de marketing
- Manipulación mediática
- Gaslighting digital

#### **Formato No-Interactivo**
```
1. TÉCNICA: "Urgencia artificial"
2. CÓMO DETECTARLA: "Timers falsos, stock limitado falso"
3. ANTÍDOTO: "Espera 24h antes de comprar"
4. PRÁCTICA: "Encuentra 3 ejemplos hoy IRL"
```

**Sin quiz, sin gamificación, sin rewards**. Solo conocimiento puro.

---

### **2.5 Sistema de Auto-Eliminación** 💀

#### **Métricas de Independencia**
```javascript
// Calcula tu independencia (local, no se envía)
independenceScore = {
  daysWithoutApp: localStorage.daysWithoutOpening,
  offlineExercisesDone: localStorage.offlineCount,
  manipulationsDetected: localStorage.detectedCount,
  paradoxesIntegrated: localStorage.integratedCount
}

if (independenceScore.total > THRESHOLD) {
  showGraduationScreen();
}
```

#### **Ceremonia de Graduación**
1. **Reconocimiento**: "Has dominado 50 paradojas y 30 sesgos"
2. **Certificado**: PDF descargable con tu journey
3. **Regalo Final**: 10 paradojas maestras no vistas antes
4. **Despedida**: "Ya no nos necesitas. Eres libre."
5. **Auto-Delete**: Botón para eliminar app + todos los datos

---

## **3. CARACTERÍSTICAS ANTI-DEPENDENCIA**

### **3.1 Límites Duros**
- **Máximo 5 minutos por sesión** (se cierra automáticamente)
- **Máximo 1 sesión por día** (bloqueada 24h después)
- **Cooldown progresivo**: Cada semana, espera 1 día más entre usos

### **3.2 Sin Engagement Metrics**
- ❌ NO cuenta días de racha
- ❌ NO tiene sistema de niveles
- ❌ NO tiene logros o badges
- ❌ NO tiene leaderboards
- ❌ NO tiene social features

### **3.3 Contenido Finito**
- **Total**: 60 días de contenido único
- **Después**: Se repite el ciclo (señal de que gradúes)
- **Sin updates**: No agregamos contenido nuevo (por diseño)

---

## **4. MODO ENTRENAMIENTO OFFLINE** 📚

### **Manual Descargable**
PDF de 50 páginas con:
- Todas las paradojas y ejercicios
- Instrucciones para práctica sin app
- Calendario de 90 días offline
- Diario imprimible

### **Kit de Independencia**
```
SEMANA 1-2: Usa app + manual
SEMANA 3-4: 70% manual, 30% app
MES 2: 90% manual, 10% app (verificación)
MES 3: 100% manual
MES 4: Ya no necesitas ninguno
```

---

## **5. ARQUITECTURA TÉCNICA MINIMALISTA**

### **Stack Ultra-Simple**
```
Frontend:
- HTML/CSS/Vanilla JS (no framework)
- Service Worker (offline)
- LocalStorage only
- No analytics, no telemetry

Backend:
- NO EXISTE
- Todo es local
- P2P opcional via WebRTC

Distribución:
- PWA (no app stores)
- GitHub Pages hosting
- Tor mirror disponible
```

### **Peso Total**
- < 5MB incluyendo todo el contenido
- Sin dependencias externas
- Sin CDNs, sin tracking pixels
- Sin conexión a internet requerida

---

## **6. MODELO DE NO-NEGOCIO**

### **100% Gratis, Para Siempre**
- Sin versión "Pro"
- Sin compras in-app
- Sin anuncios
- Sin sponsors

### **Financiamiento**
- Donaciones voluntarias (Bitcoin/Monero)
- Grants de fundaciones de salud mental
- Crowdfunding inicial único
- Mantenimiento: Comunidad open source

### **Compromiso Anti-Comercial**
"Si alguien intenta monetizar esto, el código tiene una cláusula que lo hace automáticamente dominio público"

---

## **7. MÉTRICAS DE ÉXITO (Invertidas)**

### **KPIs de Independencia**
1. **Tasa de Graduación**: % usuarios que se auto-eliminan la app
2. **Tiempo hasta Independencia**: Promedio días hasta graduación
3. **Reducción de Uso**: Curva descendente de minutos/semana
4. **Cero Retención**: 0% usuarios después de 6 meses (éxito)

### **Anti-KPIs** (Si suben, estamos fallando)
- DAU (Daily Active Users)
- Session Duration
- User Retention
- Engagement Rate

---

## **8. CONTENIDO EDUCATIVO PURO**

### **Sin Gamificación**
Cada pantalla muestra:
```
┌────────────────────────┐
│ PARADOJA DEL DÍA       │
│                        │
│ [Explicación - 100     │
│  palabras]             │
│                        │
│ PRÁCTICA OFFLINE:      │
│ [Instrucción clara]    │
│                        │
│ [Cerrar hasta mañana]  │
└────────────────────────┘
```

Sin animaciones, sin rewards, sin dopamina artificial.

### **Lenguaje Directo**
- No usa persuasión
- No usa FOMO
- No usa urgencia
- Solo hechos y instrucciones

---

## **9. TRANSPARENCIA TOTAL - CÓDIGO ABIERTO**

### **Repositorio Público**
```
github.com/polaris-app/
├── /src (todo el código)
├── /content (todas las paradojas)
├── /docs (documentación completa)
├── /audit (auditorías de seguridad)
├── LICENSE (MIT)
└── PHILOSOPHY.md (este documento)
```

### **Auditable**
- Build reproducible
- Sin ofuscación
- Comentarios extensivos
- Documentación de cada decisión

---

## **10. FILOSOFÍA FINAL**

### **El Manifiesto Anti-App**

> "PolarIS existe para dejar de existir.
> 
> Cada línea de código está escrita para volverte más fuerte sin ella.
> 
> Cada paradoja enseñada es un paso hacia tu independencia.
> 
> Cada sesión es una menos que necesitarás.
> 
> El día que la borres, habremos triunfado.
> 
> El día que no la extrañes, serás libre.
> 
> Esta es la única app honesta: Te dice que no la necesitas.
> 
> **Tu mente no necesita muletas digitales.**
> **Solo necesita recordar su poder.**"

---

## **11. HOJA DE RUTA HACIA LA EXTINCIÓN**

### **Fase 1**: Lanzamiento (Mes 1)
- Release en GitHub
- Manual PDF disponible
- 60 días de contenido

### **Fase 2**: Estabilización (Mes 2-3)
- Fix bugs reportados por comunidad
- Sin features nuevas (por principio)
- Traducciones comunitarias

### **Fase 3**: Abandono Planificado (Mes 4+)
- Modo mantenimiento
- No más updates
- Comunidad toma control
- Creadores se retiran

### **Fase Final**: Legacy
- Código permanece público
- Manual permanece descargable
- Cero mantenimiento activo
- Vive o muere por su utilidad real

---

**PolarIS**: *La paradoja final - Una app que triunfa cuando desaparece.*

**[FIN DEL DOCUMENTO]**

---

*Version 2.0 - True Independence Edition*
*Este documento es dominio público*
*Fork it, break it, make it yours*
*We don't want credit, we want you free*