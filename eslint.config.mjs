import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

const config = [
    { ignores: ['.next/**', '.next-*/**', 'node_modules/**', 'next-env.d.ts'] },
    ...compat.extends('next/core-web-vitals'),
    { rules: { 'react/no-unescaped-entities': 0 } }
];

export default config;
