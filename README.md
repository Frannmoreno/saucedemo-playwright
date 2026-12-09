# SauceDemo E2E: Playwright + TypeScript

Suite de pruebas end-to-end sobre [SauceDemo](https://www.saucedemo.com), un e-commerce de práctica publicado por Sauce Labs para aprender automatización.

## Propósito

Soy  QA manual, funcional y exploratorio en productos SaaS. Este repo es mi primer paso hacia la automatización: quiero demostrar que puedo tomar el criterio de testing que ya tengo (qué probar, qué casos negativos cubrir, qué riesgo hay en cada flujo) y llevarlo a código mantenible.

Busco mostrar buenas prácticas desde el inicio:

- Tests legibles, que se entiendan sin leer el código de soporte.
- Estructura que escale cuando el producto crece.
- Ejecución automática en CI, para que los tests corran solos en cada cambio.

## Cómo lo construí

Lo escribí paso a paso, a mano, usando a Claude (IA de Anthropic) como apoyo para aprender y destrabar problemas: explicar conceptos, revisar errores de TypeScript y discutir decisiones de diseño. Los errores de tipos, los nombres que no coincidían entre archivos y los fallos de configuración los fui resolviendo yo mientras entendía qué pasaba.

Lo menciono a propósito: la IA acelera el aprendizaje, pero entender lo que se escribe sigue siendo responsabilidad de quien lo escribe.

## Qué cubre

| Módulo | Casos | Qué se valida |
|---|---|---|
| Login | 3 | Login exitoso, usuario bloqueado, credenciales inválidas |
| Carrito | 2 | Agregar producto (contador y contenido del carrito), quitar producto |
| Checkout | 4 | Compra completa, y errores por First Name, Last Name y código postal vacíos |

**Total: 9 tests, ejecutados en Chromium, Firefox y WebKit = 27 ejecuciones.**

## Stack

- [Playwright](https://playwright.dev) + TypeScript
- GitHub Actions para CI
- Reporte HTML de Playwright

## Estructura

```
├── data/        Datos de prueba, separados de los tests
├── fixtures/    Fixtures de Playwright (inyectan page objects y sesión iniciada)
├── pages/       Page Objects: LoginPage, InventoryPage, CartPage, CheckoutPage
├── tests/       Specs: login, carrito, checkout
└── .github/
    └── workflows/   Pipeline de CI
```

## Decisiones de diseño

- **Page Object Model:** si cambia un selector, se corrige en un solo archivo y no en cada test.
- **Fixtures para el login:** el flujo de iniciar sesión estaba repetido en cada spec. Lo moví a un fixture (`loggedInInventory`) que deja la sesión lista.
- **Datos separados:** los tests dicen *qué* se prueba y los datos viven en `data/`.
- **Aserciones en los tests, no en los page objects:** así cada test se lee solo y el page object se limita a interactuar con la página.
- **Locators por rol y placeholder** (`getByRole`, `getByPlaceholder`) antes que selectores CSS, cuando es posible.
- **Tres navegadores:** para detectar diferencias entre motores de renderizado.

## Cómo correrlo

```bash
git clone https://github.com/TU-USUARIO/saucedemo-playwright.git
cd saucedemo-playwright
npm install
npx playwright install
npx playwright test
```

Otras formas de ejecutarlo:

```bash
npx playwright test --project=chromium   # un solo navegador
npx playwright test --ui                 # modo interactivo
npx playwright show-report               # abrir el reporte HTML
```

## Integración continua

El workflow de GitHub Actions ejecuta toda la suite en cada push y deja disponible el reporte HTML como artefacto de la ejecución.

## Alcance y límites

- SauceDemo es un sitio de práctica: los datos y las credenciales son públicos.
- Es un proyecto de aprendizaje. No reemplaza la experiencia en un producto real con backend, datos variables y equipos que lo cambian a diario.
- Hoy no cubre testing de API, accesibilidad ni performance.

## Próximos pasos

- [ ] Pruebas de API (Postman + Newman, y luego Playwright API testing)
- [ ] Testing de un flujo de pagos con Stripe en modo test
- [ ] Evaluación de calidad de respuestas de IA con rúbrica propia
- [ ] Repo de documentación de QA: test plan, casos y matriz de riesgos

## Sobre mí

Franco Moreno, QA de productos SaaS. Experiencia en QA funcional, exploratorio y de regresión, diseño de casos, seguimiento de defectos y validación de releases. Actualmente sumando automatización y buscando oportunidades como QA Analyst, Manual QA, QA Engineer o evaluación de calidad de IA.