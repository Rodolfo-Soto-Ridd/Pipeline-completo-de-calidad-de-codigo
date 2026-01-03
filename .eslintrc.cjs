module.exports = {
  root: true,
  env: { browser: true, es2020: true, jest: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
    'plugin:sonarjs/recommended', // Análisis de complejidad
    'plugin:prettier/recommended', // Prettier debe ser el último
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh', 'sonarjs'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    // REGLA PERSONALIZADA: Prohibir console.log en producción
    'no-console': 'warn', 
    // REGLA PERSONALIZADA: Complejidad ciclomática (máximo 10 caminos)
    'complexity': ['error', 10],
    'prettier/prettier': 'error'
  },
}