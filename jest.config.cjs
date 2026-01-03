module.exports = {
    testEnvironment: 'jest-environment-jsdom',
    setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
    moduleNameMapper: {
        '\\.(css|less|scss)$': 'identity-obj-proxy', // Mock estilos
    },
    // Configuración de COBERTURA
    collectCoverage: true,
    collectCoverageFrom: ['src/**/*.{js,jsx}', '!src/main.jsx'],
    coverageDirectory: 'coverage',
    coverageReporters: ['html', 'text'], // HTML para humanos, text para consola
    coverageThreshold: {
        global: {
            branches: 80,
            functions: 80,
            lines: 80,
            statements: 80
        }
    }
};