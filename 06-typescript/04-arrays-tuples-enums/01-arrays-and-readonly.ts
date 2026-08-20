/**
 * ============================================================================
 * LESSON 4.1: ARRAYS & READONLY ARRAYS
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * In TypeScript, arrays can be typed using square brackets `Type[]`
 * or generic notation `Array<Type>`.
 * 
 * To prevent accidental mutations (push, pop, splice), use `readonly Type[]`.
 */

// ----------------------------------------------------------------------------
// 1. TYPING ARRAYS
// ----------------------------------------------------------------------------

// Both syntaxes are identical:
const numbers: number[] = [1, 2, 3, 4, 5];
const languages: Array<string> = ["TypeScript", "JavaScript", "Python"];

// Array of custom objects:
type Task = { id: number; title: string; isCompleted: boolean };

const todoList: Task[] = [
  { id: 1, title: "Review PR #42", isCompleted: false },
  { id: 2, title: "Teach TypeScript Generics", isCompleted: true },
];

console.log("👉 First task:", todoList[0].title);


// ----------------------------------------------------------------------------
// 2. READONLY ARRAYS (`readonly Type[]` or `ReadonlyArray<Type>`)
// ----------------------------------------------------------------------------
// Useful for pure functions where you must not mutate incoming arguments.

function calculateAverage(scores: readonly number[]): number {
  // scores.push(100); 
  // ❌ Error: Property 'push' does not exist on type 'readonly number[]'.

  const total = scores.reduce((sum, current) => sum + current, 0);
  return total / scores.length;
}

const studentScores = [85, 90, 78, 92];
console.log("👉 Average score:", calculateAverage(studentScores));
