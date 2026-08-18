# TypeScript Vehicle & Car Project

A simple TypeScript project demonstrating object-oriented programming with interfaces and classes.

## Features

- **Vehicle Interface**: Defines contract with `make` (string), `model` (string), `year` (number), and `start(): void`.
- **Car Class**: Implements `Vehicle` interface, initializes properties in the constructor, and implements `start()` logging `"Car engine started"`.

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation & Build

```bash
# Compile TypeScript to JavaScript
npx -p typescript tsc

# Run compiled code
node dist/index.js
```
