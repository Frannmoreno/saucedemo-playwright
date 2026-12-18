# SauceDemo E2E: Playwright + TypeScript

[![Playwright Tests](https://github.com/Frannmoreno/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/Frannmoreno/saucedemo-playwright/actions/workflows/playwright.yml)

Suite de pruebas end-to-end sobre [SauceDemo](https://www.saucedemo.com), un e-commerce de práctica publicado por Sauce Labs para aprender automatización.

## Propósito

Vengo de QA manual, funcional y exploratorio en productos SaaS. Este repo es mi primer paso formal hacia la automatización: quiero demostrar que puedo tomar el criterio de testing que ya tengo (qué probar, qué casos negativos cubrir, qué riesgo hay en cada flujo) y llevarlo a código mantenible.

No busca ser una suite enorme. Busca mostrar buenas prácticas desde el inicio:

- Tests legibles, que se entiendan sin leer el código de soporte.
- Estructura que escale cuando el producto crece.
- Ejecución automática en CI, para que los tests corran solos en cada cambio.
- Un entorno de ejecución reproducible con Docker, para que los resultados no dependan de la máquina.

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
- Docker (imagen oficial de Playwright)
- Reporte HTML de Playwright

## Estructura

```
├── data/            Datos de prueba, separados de los tests
├── fixtures/        Fixtures de Playwright (inyectan page objects y sesión iniciada)
├── pages/           Page Objects: LoginPage, InventoryPage, CartPage, CheckoutPage
├── tests/           Specs: login, carrito, checkout
├── Dockerfile       Imagen para ejecutar la suite en un contenedor
├── .dockerignore    Archivos que no entran a la imagen
└── .github/
    └── workflows/   Pipeline de CI
```

## Decisiones de diseño

- **Page Object Model:** si cambia un selector, se corrige en un solo archivo y no en cada test.
- **Fixtures para el login:** el flujo de iniciar sesión estaba repetido en cada spec. Lo moví a un fixture (`loggedInInventory`) que deja la sesión lista.
- **Datos separados:** los tests dicen *qué* se prueba y los datos viven en `data/`.
- **Aserciones en los tests, no en los page objects:** así cada test se lee solo y el page object se limita a interactuar con la página.
- **Locators por rol y placeholder** (`getByRole`, `getByPlaceholder`) antes que selectores CSS, cuando es posible. En algunos casos (por ejemplo, los mensajes de error) uso selectores por atributo porque el sitio no ofrece un rol claro.
- **Tres navegadores:** para detectar diferencias entre motores de renderizado.
- **La suite corre de dos formas en CI:** directo en el runner y dentro de un contenedor. Los dos jobs son independientes y no usan `needs`, porque SauceDemo no guarda estado entre sesiones y no hay riesgo de que se pisen.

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

## Docker

La suite también corre dentro de un contenedor, basado en la imagen oficial de Playwright, que ya trae los navegadores y las dependencias del sistema.

```bash
docker build -t saucedemo-playwright-tests .
docker run --rm --ipc=host -v "$(pwd)/playwright-report:/app/playwright-report" saucedemo-playwright-tests
```

Puntos a tener en cuenta:

- **La versión de la imagen debe coincidir con la de Playwright en `package.json`.** La imagen trae navegadores construidos para una versión puntual; si no coinciden, Playwright no los encuentra y los tests fallan al arrancar.
- **`--ipc=host`** evita que Chromium se quede sin memoria compartida dentro del contenedor.
- **`-v`** conecta la carpeta `playwright-report/` de tu máquina con la del contenedor, para poder abrir el reporte después.
- **El reporter usa `open: 'never'`**, porque de lo contrario, ante un fallo, levanta un servidor y el contenedor queda esperando.
- El Dockerfile copia primero `package.json` y `package-lock.json` y recién después el resto del código, para que Docker reutilice la capa de `npm ci` mientras no cambien las dependencias.

El contenedor devuelve el código de salida de Playwright, así que un test fallido se refleja como código distinto de 0.

## Integración continua

El workflow de GitHub Actions corre en cada push y tiene dos jobs:

1. **Ejecución directa:** instala dependencias y navegadores en el runner y ejecuta la suite.
2. **Ejecución en contenedor:** construye la imagen del `Dockerfile` y ejecuta la suite dentro de ella.

Cada job publica su reporte HTML como artifact (`playwright-report` y `playwright-report-docker`), aunque los tests fallen. Tener el job en contenedor verifica además que la imagen se construye desde un repo limpio.

## Alcance y límites

- SauceDemo es un sitio de práctica: los datos y las credenciales son públicos.
- Es un proyecto de aprendizaje. No reemplaza la experiencia en un producto real con backend, datos variables y equipos que lo cambian a diario.
- El login de la fixture pasa por la UI en cada test. Una mejora posible es iniciar sesión una sola vez y reutilizar el estado con `storageState`.
- Hoy no cubre accesibilidad ni performance.

## Próximos pasos

- [x] Pruebas de API: ver [restful-booker-api-tests](https://github.com/TU-USUARIO/restful-booker-api-tests)
- [x] Ejecución en Docker y en CI
- [ ] Reutilizar la sesión con `storageState`
- [ ] Unificar locators con `getByTestId`
- [ ] Testing de un flujo de pagos con Stripe en modo test
- [ ] Evaluación de calidad de respuestas de IA con rúbrica propia
- [ ] Repo de documentación de QA: test plan, casos y matriz de riesgos

## Sobre mí

Franco Moreno, QA de productos SaaS. Experiencia en QA funcional, exploratorio y de regresión, diseño de casos, seguimiento de defectos y validación de releases. Actualmente sumando automatización y buscando oportunidades como QA Analyst, Manual QA, QA Engineer o evaluación de calidad de IA.