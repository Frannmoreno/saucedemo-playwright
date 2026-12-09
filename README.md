# SauceDemo - Playwright E2E

Suite de pruebas end-to-end sobre https://www.saucedemo.com con Playwright y TypeScript.

## Qué cubre
- Login (exitoso, usuario bloqueado, credenciales inválidas)
- Carrito (agregar y quitar productos)
- Checkout (compra completa y validaciones del formulario)

## Cómo correrlo
npm install
npx playwright install
npx playwright test
npx playwright show-report

## CI
Los tests corren en cada push con GitHub Actions.