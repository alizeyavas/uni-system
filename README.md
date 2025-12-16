# University Course Management System

Core logic for a small university grading system demonstrating async callbacks, ES6 classes with immutable IDs, and array-based analytics.

## Files
- `models.js`: `Student` class with read-only `id`, course management, and average calculation.
- `database.js`: Simulated async data fetch via `setTimeout`.
- `analytics.js`: Helper functions for class averages, top student lookup, and higher-order filtering.
- `main.js`: Orchestrates fetching, modeling, immutability test, and reporting.

## Running
1. Ensure Node.js is available locally.
2. From the project root, run `node main.js`.
3. Wait ~2 seconds for the simulated fetch to complete; console output will mirror the provided example (immutability test + analytics).

## Notes & Challenges
- Used `Object.defineProperty` to enforce non-writable, non-configurable student IDs.
- Guarded analytics against missing course data while keeping calculations concise.
- Simulated latency with callbacks to mimic a real asynchronous data source.
