const STORAGE_KEY = 'todo.items'

let todos = []
let filter = 'all'

const $ = sel => document.querySelector(sel)
const $all = sel => Array.from(document.querySelectorAll(sel))

function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(todos)) }
function load() { try { todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [] } catch(e){ todos = [] } }

function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,8) }

function addTodo(text){ if(!text.trim()) return; todos.unshift({id:uid(), text:text.trim(), completed:false}); save(); render(); }

function toggleTodo(id){ const t = todos.find(x=>x.id===id); if(!t) return; t.completed = !t.completed; save(); render(); }

function deleteTodo(id){ todos = todos.filter(x=>x.id!==id); save(); render(); }

function editTodo(id, newText){ const t = todos.find(x=>x.id===id); if(!t) return; t.text = newText.trim(); save(); render(); }

function clearCompleted(){ todos = todos.filter(t=>!t.completed); save(); render(); }

function filtered(){ if(filter==='all') return todos; if(filter==='active') return todos.filter(t=>!t.completed); return todos.filter(t=>t.completed) }

function render(){
  const list = $('#todo-list')
  list.innerHTML = ''
  const items = filtered()
  for(const t of items){
    const li = document.createElement('li')
    li.className = 'todo-item' + (t.completed ? ' completed' : '')

    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = t.completed
    checkbox.addEventListener('change', ()=> toggleTodo(t.id))

    const span = document.createElement('div')
    span.className = 'text'
    span.textContent = t.text
    span.contentEditable = true
    span.addEventListener('blur', ()=> editTodo(t.id, span.textContent))

    const actions = document.createElement('div')
    actions.className = 'actions'

    const del = document.createElement('button')
    del.className = 'icon-btn'
    del.textContent = 'Delete'
    del.addEventListener('click', ()=> deleteTodo(t.id))

    actions.appendChild(del)

    li.appendChild(checkbox)
    li.appendChild(span)
    li.appendChild(actions)
    list.appendChild(li)
  }

  $('#count').textContent = `${todos.filter(t=>!t.completed).length} items left`
  $all('.filter').forEach(btn => btn.classList.toggle('active', btn.dataset.filter === filter))
}

function setup(){
  load()
  render()

  $('#todo-form').addEventListener('submit', e=>{
    e.preventDefault(); addTodo($('#todo-input').value); $('#todo-input').value = ''
  })

  $all('.filter').forEach(btn=> btn.addEventListener('click', ()=>{ filter = btn.dataset.filter; render(); }))

  $('#clear-completed').addEventListener('click', ()=> clearCompleted())
}

document.addEventListener('DOMContentLoaded', setup)
