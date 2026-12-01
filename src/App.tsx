import { useState, useEffect } from "react";

// ============ NAVIGATION ============
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "#hero", label: "Главная" },
    { href: "#directions", label: "Направления" },
    { href: "#structure", label: "Структура" },
    { href: "#advantages", label: "Преимущества" },
    { href: "#risks", label: "Риски" },
    { href: "#examples", label: "Примеры" },
    { href: "#conclusions", label: "Выводы" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#hero" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-navy-700 to-teal-500 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <span className={`font-bold text-lg ${isScrolled ? "text-navy-800" : "text-navy-800"}`}>
              ИИ в образовании
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-navy-700 hover:text-teal-600 rounded-lg hover:bg-navy-50 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-navy-700 hover:bg-navy-50"
            aria-label="Меню навигации"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-navy-100">
            <div className="flex flex-col gap-1 pt-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-navy-700 hover:text-teal-600 rounded-lg hover:bg-navy-50 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// ============ HERO SECTION ============
function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-50 via-white to-teal-50"></div>
      <div className="absolute top-20 right-0 w-96 h-96 bg-teal-100/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-gold-100/30 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 border border-teal-200 rounded-full mb-6">
              <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
              <span className="text-sm font-medium text-teal-700">Образование будущего</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy-800 leading-tight mb-6">
              Искусственный интеллект
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-navy-600">
                в образовании
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-navy-600 leading-relaxed mb-8 max-w-xl">
              ИИ не заменяет педагога — он трансформирует его роль из транслятора знаний 
              в фасилитатора и наставника, беря на себя рутинные задачи и открывая 
              возможности для персонализации обучения.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#directions"
                className="inline-flex items-center gap-2 px-6 py-3 bg-navy-700 text-white font-semibold rounded-xl hover:bg-navy-800 transition-colors shadow-lg shadow-navy-700/20"
              >
                Узнать больше
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
              <a
                href="#examples"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-navy-700 font-semibold rounded-xl border-2 border-navy-200 hover:border-teal-400 hover:text-teal-600 transition-colors"
              >
                Практические примеры
              </a>
            </div>
          </div>

          {/* Hero illustration */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-navy-800/10">
              <img
                src="https://images.unsplash.com/photo-1610484826917-0f101a7a17f8?w=800&h=600&fit=crop&crop=center"
                alt="Преподаватель и ученик работают с технологиями"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.parentElement!.classList.add('bg-gradient-to-br', 'from-navy-100', 'to-teal-100');
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-800/20 to-transparent"></div>
            </div>
            {/* Floating stats */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-xl border border-navy-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-navy-500">Персонализация</p>
                  <p className="text-sm font-bold text-navy-800">Адаптивное обучение</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-xl border border-navy-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gold-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-navy-500">Роль педагога</p>
                  <p className="text-sm font-bold text-navy-800">Наставник и фасилитатор</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ DIRECTIONS SECTION ============
function DirectionsSection() {
  const directions = [
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: "Адаптивное обучение",
      description: "Интеллектуальные системы подстраивают содержание и темп подачи материала под индивидуальные потребности каждого учащегося.",
      examples: "Khanmigo, Duolingo Max, Яндекс.Учебник",
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      title: "Автоматическое оценивание",
      description: "ИИ проверяет задания, эссе и тесты, обеспечивая быструю обратную связь и снижая нагрузку на преподавателей.",
      examples: "Gradescope, Turnitin AI",
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      title: "Генерация учебных материалов",
      description: "Создание презентаций, конспектов, задач и интерактивных упражнений с помощью генеративных моделей.",
      examples: "Gamma, Яндекс GPT, GigaChat",
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      title: "Интеллектуальные тьюторы",
      description: "Виртуальные помощники обеспечивают круглосуточную поддержку, отвечают на вопросы и помогают разобраться в сложных темах.",
      examples: "Khanmigo, Camp AI, СберОбразование",
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Предиктивная аналитика",
      description: "Анализ данных об успеваемости позволяет прогнозировать трудности учащихся и своевременно оказывать поддержку.",
      examples: "Learning Analytics, LMS-аналитика",
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
        </svg>
      ),
      title: "Инклюзивное образование",
      description: "Технологии распознавания речи, перевода и адаптации контента помогают преодолевать языковые и физические барьеры.",
      examples: "Speech-to-Text, AI-переводчики",
    },
  ];

  return (
    <section id="directions" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-navy-50 text-navy-600 text-sm font-semibold rounded-full mb-4">
            Направления
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            Направления применения ИИ
          </h2>
          <p className="text-lg text-navy-600">
            Спектр применения ИИ охватывает все этапы учебного процесса — от генерации 
            материалов до адаптивного тестирования и автоматической проверки заданий.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {directions.map((item, index) => (
            <div
              key={index}
              className="card-hover bg-navy-50/50 border border-navy-100 rounded-2xl p-6"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-navy-600 to-teal-500 rounded-xl flex items-center justify-center text-white mb-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-navy-800 mb-2">{item.title}</h3>
              <p className="text-navy-600 text-sm leading-relaxed mb-3">{item.description}</p>
              <p className="text-xs text-teal-600 font-medium">
                Примеры: {item.examples}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ STRUCTURE SECTION (with diagram) ============
function StructureSection() {
  return (
    <section id="structure" className="py-20 lg:py-28 bg-gradient-to-b from-navy-50/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-teal-50 text-teal-700 text-sm font-semibold rounded-full mb-4">
            Структура
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            Структура применения ИИ в образовательной системе
          </h2>
          <p className="text-lg text-navy-600">
            Искусственный интеллект связывает всех участников образовательного процесса, 
            создавая единую экосистему взаимодействия.
          </p>
        </div>

        {/* SVG Diagram */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-3xl shadow-xl border border-navy-100 p-6 sm:p-10">
            <svg viewBox="0 0 800 500" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
              {/* Connection lines */}
              <line x1="400" y1="250" x2="150" y2="120" stroke="#00b4a6" strokeWidth="2" strokeDasharray="8,4" opacity="0.6"/>
              <line x1="400" y1="250" x2="650" y2="120" stroke="#00b4a6" strokeWidth="2" strokeDasharray="8,4" opacity="0.6"/>
              <line x1="400" y1="250" x2="150" y2="400" stroke="#d4a843" strokeWidth="2" strokeDasharray="8,4" opacity="0.6"/>
              <line x1="400" y1="250" x2="650" y2="400" stroke="#d4a843" strokeWidth="2" strokeDasharray="8,4" opacity="0.6"/>
              <line x1="400" y1="250" x2="400" y2="80" stroke="#1e3f7a" strokeWidth="2" strokeDasharray="8,4" opacity="0.6"/>
              <line x1="400" y1="250" x2="400" y2="440" stroke="#1e3f7a" strokeWidth="2" strokeDasharray="8,4" opacity="0.6"/>

              {/* Center: AI */}
              <g className="diagram-center">
                <circle cx="400" cy="250" r="65" fill="url(#centerGradient)" />
                <circle cx="400" cy="250" r="65" fill="none" stroke="#00b4a6" strokeWidth="3" opacity="0.3"/>
                <text x="400" y="240" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">Искусственный</text>
                <text x="400" y="260" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">интеллект</text>
              </g>

              {/* Top: Education organizations */}
              <g>
                <rect x="310" y="40" width="180" height="70" rx="12" fill="#1e3f7a" />
                <text x="400" y="70" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Образовательные</text>
                <text x="400" y="90" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">организации</text>
              </g>

              {/* Top-left: Students */}
              <g>
                <rect x="60" y="85" width="180" height="70" rx="12" fill="#009688" />
                <text x="150" y="115" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Учащиеся</text>
                <text x="150" y="135" textAnchor="middle" fill="white" fontSize="11" opacity="0.9">Адаптивное обучение</text>
              </g>

              {/* Top-right: Teachers */}
              <g>
                <rect x="560" y="85" width="180" height="70" rx="12" fill="#009688" />
                <text x="650" y="115" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Преподаватели</text>
                <text x="650" y="135" textAnchor="middle" fill="white" fontSize="11" opacity="0.9">Инструменты и аналитика</text>
              </g>

              {/* Bottom-left: Content & Assessment */}
              <g>
                <rect x="60" y="365" width="180" height="70" rx="12" fill="#d4a843" />
                <text x="150" y="395" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Контент и оценка</text>
                <text x="150" y="415" textAnchor="middle" fill="white" fontSize="11" opacity="0.9">Генерация, проверка</text>
              </g>

              {/* Bottom-right: Administration */}
              <g>
                <rect x="560" y="365" width="180" height="70" rx="12" fill="#d4a843" />
                <text x="650" y="395" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Администрация</text>
                <text x="650" y="415" textAnchor="middle" fill="white" fontSize="11" opacity="0.9">Управление, аналитика</text>
              </g>

              {/* Bottom center: Research */}
              <g>
                <rect x="310" y="410" width="180" height="60" rx="12" fill="#1e3f7a" />
                <text x="400" y="438" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Исследования</text>
                <text x="400" y="455" textAnchor="middle" fill="white" fontSize="11" opacity="0.9">Данные и эффективность</text>
              </g>

              {/* Gradient definitions */}
              <defs>
                <radialGradient id="centerGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#00b4a6"/>
                  <stop offset="100%" stopColor="#1e3f7a"/>
                </radialGradient>
              </defs>

              {/* Small connection dots */}
              <circle cx="275" cy="185" r="4" fill="#00b4a6" opacity="0.8"/>
              <circle cx="525" cy="185" r="4" fill="#00b4a6" opacity="0.8"/>
              <circle cx="275" cy="325" r="4" fill="#d4a843" opacity="0.8"/>
              <circle cx="525" cy="325" r="4" fill="#d4a843" opacity="0.8"/>
              <circle cx="400" cy="165" r="4" fill="#1e3f7a" opacity="0.8"/>
              <circle cx="400" cy="340" r="4" fill="#1e3f7a" opacity="0.8"/>
            </svg>
          </div>
          <p className="text-center text-sm text-navy-500 mt-4">
            Схема взаимодействия ИИ с участниками образовательного процесса
          </p>
        </div>

        {/* Structure cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-teal-200 shadow-sm">
            <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="font-bold text-navy-800 mb-2">Для учащихся</h3>
            <ul className="text-sm text-navy-600 space-y-1.5">
              <li>• Персональные траектории обучения</li>
              <li>• Мгновенная обратная связь</li>
              <li>• Круглосуточная поддержка тьютора</li>
              <li>• Адаптация под стиль восприятия</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-navy-200 shadow-sm">
            <div className="w-10 h-10 bg-navy-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-navy-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <h3 className="font-bold text-navy-800 mb-2">Для преподавателей</h3>
            <ul className="text-sm text-navy-600 space-y-1.5">
              <li>• Автоматизация проверки заданий</li>
              <li>• Генерация учебных материалов</li>
              <li>• Аналитика успеваемости класса</li>
              <li>• Освобождение времени для наставничества</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gold-200 shadow-sm">
            <div className="w-10 h-10 bg-gold-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="font-bold text-navy-800 mb-2">Для организаций</h3>
            <ul className="text-sm text-navy-600 space-y-1.5">
              <li>• Управление образовательным процессом</li>
              <li>• Предиктивная аналитика отчислений</li>
              <li>• Оптимизация расписания и ресурсов</li>
              <li>• Мониторинг качества образования</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ ADVANTAGES SECTION ============
function AdvantagesSection() {
  const advantages = [
    {
      title: "Персонализация обучения",
      description: "Адаптация образовательной траектории под индивидуальные потребности, темп и стиль обучения каждого учащегося.",
      icon: "🎯",
    },
    {
      title: "Круглосуточная доступность",
      description: "Интеллектуальные тьюторы и справочные системы работают 24/7, обеспечивая поддержку в любое время.",
      icon: "🕐",
    },
    {
      title: "Мгновенная обратная связь",
      description: "Учащиеся получают оценку и комментарии к заданиям в реальном времени, что ускоряет процесс обучения.",
      icon: "⚡",
    },
    {
      title: "Сокращение рутины",
      description: "Преподаватели освобождаются от бумажной работы, проверки типовых заданий и составления отчётов.",
      icon: "📋",
    },
    {
      title: "Инклюзивность",
      description: "Технологии помогают преодолевать языковые, физические и когнитивные барьеры в обучении.",
      icon: "🌍",
    },
    {
      title: "Аналитика и прогнозирование",
      description: "Предиктивные модели выявляют учащихся группы риска и помогают своевременно оказать поддержку.",
      icon: "📊",
    },
  ];

  return (
    <section id="advantages" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-gold-50 text-gold-600 text-sm font-semibold rounded-full mb-4">
            Преимущества
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            Преимущества для всех участников
          </h2>
          <p className="text-lg text-navy-600">
            Ключевое преимущество ИИ — способность адаптировать образовательную траекторию 
            под индивидуальные потребности каждого учащегося и освободить время педагогов 
            для наставничества.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((item, index) => (
            <div
              key={index}
              className="card-hover group bg-gradient-to-br from-navy-50/80 to-white rounded-2xl p-6 border border-navy-100"
            >
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-bold text-navy-800 mb-2 group-hover:text-teal-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-navy-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ RISKS SECTION ============
function RisksSection() {
  const risks = [
    {
      title: "Генерация недостоверной информации",
      description: "Модели могут создавать правдоподобные, но фактически ошибочные ответы («галлюцинации»), что требует обязательной проверки.",
      severity: "Высокий",
    },
    {
      title: "Академическая честность",
      description: "Доступность ИИ-генераторов создаёт риски списывания и использования готовых ответов без понимания материала.",
      severity: "Высокий",
    },
    {
      title: "Конфиденциальность данных",
      description: "Сбор и обработка персональных данных учащихся raises вопросы о хранении, передаче и защите информации.",
      severity: "Критический",
    },
    {
      title: "Алгоритмическая предвзятость",
      description: "Модели могут воспроизводить и усиливать социальные стереотипы, присутствующие в обучающих данных.",
      severity: "Средний",
    },
    {
      title: "Цифровое неравенство",
      description: "Неравный доступ к технологиям может усугубить разрыв между учащимися из разных социально-экономических групп.",
      severity: "Высокий",
    },
    {
      title: "Ограниченность доказательной базы",
      description: "Эффективность многих ИИ-решений в образовании пока недостаточно подтверждена долгосрочными исследованиями.",
      severity: "Средний",
    },
  ];

  return (
    <section id="risks" className="py-20 lg:py-28 bg-gradient-to-b from-navy-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-red-50 text-red-600 text-sm font-semibold rounded-full mb-4">
            Критический взгляд
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            Риски и ограничения
          </h2>
          <p className="text-lg text-navy-600">
            Внедрение ИИ сопряжено с серьёзными вызовами, требующими осознанного подхода 
            и постоянного контроля со стороны педагогов и регуляторов.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {risks.map((item, index) => (
            <div
              key={index}
              className="card-hover bg-white rounded-2xl p-6 border border-navy-100 shadow-sm"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  item.severity === "Критический" ? "bg-red-100 text-red-700" :
                  item.severity === "Высокий" ? "bg-orange-100 text-orange-700" :
                  "bg-yellow-100 text-yellow-700"
                }`}>
                  {item.severity}
                </span>
              </div>
              <h3 className="text-base font-bold text-navy-800 mb-2">{item.title}</h3>
              <p className="text-sm text-navy-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* NBER Study callout */}
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-navy-700 to-navy-800 rounded-2xl p-6 sm:p-8 text-white">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-gold-400/20 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-gold-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2 text-gold-200">
                Исследование NBER: Khanmigo и результаты по математике
              </h3>
              <p className="text-navy-200 leading-relaxed mb-3">
                Рандомизированное исследование Национального бюро экономических исследований (NBER) показало, 
                что использование ИИ-тьютора Khanmigo на платформе Khan Academy привело к приросту 
                результатов по математике на <strong className="text-white">1,3 процентильного ранга</strong>.
              </p>
              <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                <p className="text-sm text-navy-200">
                  <strong className="text-gold-300">Важные оговорки:</strong> Авторы исследования подчёркивают, 
                  что данный эффект сопоставим с обычной практикой работы на платформе и значительно зависит 
                  от частоты использования тьютора учащимися. Низкая частота взаимодействия с ИИ-ассистентом 
                  ограничивает наблюдаемый эффект. Результат не следует интерпретировать как доказательство 
                  высокой эффективности ИИ-тьюторинга в целом — необходимы дальнейшие исследования с более 
                  длительным периодом наблюдения и контролем дополнительных факторов.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ EXAMPLES SECTION ============
function ExamplesSection() {
  const examples = [
    {
      name: "Khanmigo",
      organization: "Khan Academy",
      description: "ИИ-тьютор на базе GPT-4, который помогает учащимся разбираться в темах через диалог, не давая готовых ответов. Использует сократический метод обучения.",
      type: "Интеллектуальный тьютор",
      color: "teal",
    },
    {
      name: "Duolingo Max",
      organization: "Duolingo",
      description: "Подписка с функциями Roleplay (практика разговорных ситуаций с ИИ) и Explain My Answer (объяснение ошибок в упражнениях).",
      type: "Языковое обучение",
      color: "gold",
    },
    {
      name: "Яндекс.Учебник",
      organization: "Яндекс",
      description: "Российская образовательная платформа с адаптивными заданиями по математике и русскому языку для 1–5 классов. Использует алгоритмы для подбора сложности.",
      type: "Адаптивная платформа",
      color: "navy",
    },
    {
      name: "СберОбразование",
      organization: "Сбер",
      description: "Экосистема образовательных решений с элементами ИИ: платформа для школ, курсы повышения квалификации педагогов и инструменты для создания контента.",
      type: "Образовательная экосистема",
      color: "teal",
    },
  ];

  const colorMap: Record<string, { bg: string; text: string; border: string; badge: string }> = {
    teal: { bg: "bg-teal-50", text: "text-teal-700", border: "border-teal-200", badge: "bg-teal-100 text-teal-700" },
    gold: { bg: "bg-gold-50", text: "text-gold-600", border: "border-gold-200", badge: "bg-gold-100 text-gold-600" },
    navy: { bg: "bg-navy-50", text: "text-navy-700", border: "border-navy-200", badge: "bg-navy-100 text-navy-700" },
  };

  return (
    <section id="examples" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-teal-50 text-teal-700 text-sm font-semibold rounded-full mb-4">
            Практика
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            Практические примеры
          </h2>
          <p className="text-lg text-navy-600">
            Конкретные решения, которые уже применяются в образовательной практике 
            в России и за рубежом.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {examples.map((item, index) => {
            const colors = colorMap[item.color];
            return (
              <div
                key={index}
                className={`card-hover ${colors.bg} rounded-2xl p-6 border ${colors.border}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-navy-800">{item.name}</h3>
                    <p className="text-sm text-navy-500">{item.organization}</p>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${colors.badge}`}>
                    {item.type}
                  </span>
                </div>
                <p className="text-navy-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Additional context */}
        <div className="mt-12 bg-navy-50/50 rounded-2xl p-6 sm:p-8 border border-navy-100">
          <h3 className="text-lg font-bold text-navy-800 mb-4">Дополнительные инструменты</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Gradescope", desc: "Автоматическая проверка работ" },
              { name: "Gamma", desc: "Генерация презентаций" },
              { name: "Яндекс GPT", desc: "Генеративная модель для задач" },
              { name: "GigaChat", desc: "ИИ-ассистент от Сбера" },
            ].map((tool, i) => (
              <div key={i} className="bg-white rounded-xl p-4 border border-navy-100">
                <p className="font-semibold text-navy-800 text-sm">{tool.name}</p>
                <p className="text-xs text-navy-500 mt-1">{tool.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ CONCLUSIONS SECTION ============
function ConclusionsSection() {
  const sources = [
    {
      title: "NBER Working Paper: The Effects of AI Tutoring on Math Achievement",
      url: "https://www.nber.org/papers/w32346",
      description: "Рандомизированное исследование эффективности Khanmigo на платформе Khan Academy",
    },
    {
      title: "UNESCO: Guidance for generative AI in education and research",
      url: "https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research",
      description: "Рекомендации UNESCO по использованию генеративного ИИ в образовании",
    },
    {
      title: "EU AI Act — Regulation on Artificial Intelligence",
      url: "https://artificialintelligenceact.eu/",
      description: "Европейский регламент об искусственном интеллекте, классификация рисков",
    },
    {
      title: "Khan Academy: Khanmigo — AI-Powered Tutor",
      url: "https://www.khanacademy.org/khan-labs",
      description: "Официальная страница ИИ-тьютора Khanmigo от Khan Academy",
    },
    {
      title: "Duolingo: AI-Powered Language Learning",
      url: "https://www.duolingo.com/max",
      description: "Информация о функциях Duolingo Max с ИИ",
    },
    {
      title: "Яндекс.Учебник — адаптивная образовательная платформа",
      url: "https://education.yandex.ru/",
      description: "Российская платформа с адаптивными заданиями для школ",
    },
    {
      title: "СберОбразование — экосистема образовательных решений",
      url: "https://sberclass.ru/",
      description: "Платформа образовательных решений с элементами ИИ",
    },
    {
      title: "Gradescope — AI-Assisted Assessment",
      url: "https://www.gradescope.com/",
      description: "Платформа для автоматизированной проверки и оценивания работ",
    },
  ];

  return (
    <section id="conclusions" className="py-20 lg:py-28 bg-gradient-to-b from-navy-50/30 to-navy-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-navy-100 text-navy-700 text-sm font-semibold rounded-full mb-4">
            Выводы
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            Выводы и источники
          </h2>
        </div>

        {/* Key conclusions */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-navy-100 shadow-sm">
            <h3 className="text-xl font-bold text-navy-800 mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-navy-600 to-teal-500 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              Ключевые выводы
            </h3>
            <div className="space-y-4">
              {[
                "ИИ не заменяет учителя, а трансформирует его роль из транслятора знаний в фасилитатора и наставника.",
                "Эффективность ИИ в образовании требует критической оценки: доказательная база пока ограничена, а результаты зависят от множества факторов.",
                "Внедрение ИИ порождает системные риски: академическая честность, конфиденциальность данных, алгоритмическая предвзятость и цифровое неравенство.",
                "Менее 10% образовательных учреждений разработали официальные правила использования генеративного ИИ (по данным UNESCO).",
                "В России отечественные решения активно применяются на практике, однако единая государственная концепция развития ИИ в образовании находится в стадии разработки.",
                "Ключевым условием успешной интеграции ИИ остаётся сохранение человеческого контроля, критическая проверка результатов и этическая ответственность педагога.",
              ].map((conclusion, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mt-0.5">
                    <span className="text-xs font-bold text-teal-700">{i + 1}</span>
                  </div>
                  <p className="text-navy-700 leading-relaxed">{conclusion}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Final quote */}
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <blockquote className="text-xl sm:text-2xl font-medium text-navy-700 italic leading-relaxed">
            «Будущее образования лежит в синергии человеческого интеллекта и машинных алгоритмов 
            при обязательном условии критической проверки любых данных и сохранения центральной 
            роли учителя.»
          </blockquote>
        </div>

        {/* Sources */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xl font-bold text-navy-800 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-navy-100 rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5 text-navy-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            Источники
          </h3>
          <div className="space-y-3">
            {sources.map((source, index) => (
              <a
                key={index}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white rounded-xl p-4 border border-navy-100 hover:border-teal-300 hover:shadow-md transition-all group"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-navy-50 rounded-lg flex items-center justify-center group-hover:bg-teal-50 transition-colors">
                    <span className="text-xs font-bold text-navy-500 group-hover:text-teal-600">{index + 1}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-navy-800 text-sm group-hover:text-teal-700 transition-colors">
                      {source.title}
                      <svg className="inline-block w-3.5 h-3.5 ml-1.5 text-navy-400 group-hover:text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </p>
                    <p className="text-xs text-navy-500 mt-1">{source.description}</p>
                    <p className="text-xs text-teal-600 mt-1 truncate">{source.url}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ FOOTER ============
function Footer() {
  return (
    <footer className="bg-navy-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="font-bold text-lg">ИИ в образовании</span>
          </div>
          <p className="text-navy-300 text-sm text-center">
            Информационный ресурс о применении искусственного интеллекта в современном образовании.
            <br className="hidden sm:block" />
            Материалы носят обзорный характер и основаны на открытых источниках.
          </p>
          <div className="flex gap-4">
            <a href="#hero" className="text-navy-300 hover:text-teal-400 text-sm transition-colors">Наверх ↑</a>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-navy-700 text-center">
          <p className="text-xs text-navy-400">
            © 2025. Все упомянутые торговые марки принадлежат их правообладателям.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ============ MAIN APP ============
export default function App() {
  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <Navigation />
      <main>
        <HeroSection />
        <DirectionsSection />
        <StructureSection />
        <AdvantagesSection />
        <RisksSection />
        <ExamplesSection />
        <ConclusionsSection />
      </main>
      <Footer />
    </div>
  );
}
