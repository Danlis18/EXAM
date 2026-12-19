[![CI/CD](https://github.com/Danlis18/EXAM/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/Danlis18/EXAM/actions/workflows/ci-cd.yml)

Застосунок на React, який показує персонажів «Рік і Морті». Є пошук за іменем, фільтр за статусом і перехід між сторінками.

## Сайт
- GitHub Pages: https://danlis18.github.io/EXAM/
- Render: https://exam-react-7uew.onrender.com/

## Запуск
    cd my-app
    npm install
    npm run dev

## Тести
    npm run test:run

## CI/CD
    Після кожного push і pull request у `main` запускаються lint, тести та збірка. Якщо все зелене, push у `main` публікує сайт.