const fs = require('fs');
const readline = require('readline');

const FILE = 'todos.json';

function loadTodos() {
  try {
    const data = fs.readFileSync(FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function saveTodos(todos) {
  fs.writeFileSync(FILE, JSON.stringify(todos, null, 2));
}

function listTodos(todos) {
  if (todos.length === 0) {
    console.log('No todos found.');
    return;
  }
  todos.forEach((todo, index) => {
    const status = todo.done ? '✓' : '✗';
    console.log(`${index}. [${status}] ${todo.task}`);
  });
}

async function promptInput(query) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  return new Promise(resolve => rl.question(query, ans => {
    rl.close();
    resolve(ans);
  }));
}

async function main() {
  while (true) {
    const todos = loadTodos();    //
    console.log('\nTodo CLI');
    console.log('1. Add todo');
    console.log('2. Delete todo');
    console.log('3. Mark todo as done');
    console.log('4. List todos');
    console.log('5. Exit');
    const choice = await promptInput('Enter choice: ');

    if (choice === '1') {
      const task = await promptInput('Enter todo task: ');
      todos.push({ task, done: false });
      saveTodos(todos);
      console.log(`Todo added: ${task}`);
    } else if (choice === '2') {
      listTodos(todos);
      const idx = parseInt(await promptInput('Enter todo index to delete: '), 10);
      if (!isNaN(idx) && idx >= 0 && idx < todos.length) {
        const removed = todos.splice(idx, 1);
        saveTodos(todos);
        console.log(`Todo removed: ${removed[0].task}`);
      } else {
        console.log('Invalid todo index');
      }
    } else if (choice === '3') {
      listTodos(todos);
      const idx = parseInt(await promptInput('Enter todo index to mark as done: '), 10);
      if (!isNaN(idx) && idx >= 0 && idx < todos.length) {
        todos[idx].done = true;
        saveTodos(todos);
        console.log(`Marked as done: ${todos[idx].task}`);
      } else {
        console.log('Invalid todo index');
      }
    } else if (choice === '4') {
      listTodos(todos);
    } else if (choice === '5') {
      break;
    } else {
      console.log('Invalid choice!');
    }
  }
}

main();
