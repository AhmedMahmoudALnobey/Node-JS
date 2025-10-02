const fs = require('fs');
const path = require('path');
const DATA_FILE = path.join(__dirname, 'data.json');
function loadData() {
  if (!fs.existsSync(DATA_FILE)) return [];
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(data);
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}
function getNextId(todos) {
  if (todos.length > 0) {
    const lastTodo = todos[todos.length - 1];
    return lastTodo.id + 1;
  } else {
    return 1;
  }
}
function addEntry(title) {
  const todos = loadData();
  const id = getNextId(todos);
  todos.push({ id, title, status: 'pending' });
  saveData(todos);
  console.log(`Added: "${title}" (ID: ${id})`);
}

function listEntries() {
  const todos = loadData();
  if (todos.length === 0) {
    console.log("No entries found.");
    return;
  }
  const output = todos
    .map(todo => `ID: ${todo.id} | Title: ${todo.title} | Status: ${todo.status}`)
    .join('\n');
  console.log(output);
}

function editEntry(id, newTitle) {
  const todos = loadData();
  const item = todos.find(todo => todo.id === Number(id));
  if (!item) {
    console.error(`Entry with ID ${id} not found.`);
    return;
  }
  item.title = newTitle;
  saveData(todos);
  console.log(`Updated ID ${id} to "${newTitle}"`);
}

function deleteEntry(id) {
  const todos = loadData();
  const updated = todos.filter(todo => todo.id !== Number(id));
  if (updated.length === todos.length) {
    console.error(`No entry found with ID ${id}`);
    return;
  }
  saveData(updated);
  console.log(`Deleted entry with ID ${id}`);
}

const args = process.argv.slice(2);
const command = args[0];

switch (command) {
  case 'add':
    const titleToAdd = args.slice(1).join(' ');
    addEntry(titleToAdd);
    break;

  case 'list':
    listEntries();
    break;

  case 'edit':
    const editId = args[1];
    const newTitle = args.slice(2).join(' ');
    editEntry(editId, newTitle);
    break;

  case 'delete':
    const deleteId = args[1];
    deleteEntry(deleteId);
    break;

  default:
    console.log("provide valid command");
}