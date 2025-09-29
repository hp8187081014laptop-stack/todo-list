let sendBtn = document.querySelector('.send-btn')
let body = document.querySelector('body')
let light = document.querySelector('.theme-btn')   
let todo = document.querySelector(".todo-container")
let input = document.querySelector('.search')
let wrapper = document.querySelector('.todo-list')
let todotext = document.querySelector('.todo-text')

~sendBtn.addEventListener('click', () => {
    let inputvalue = input.value.trim();
    if (!inputvalue) return;

    let div = document.createElement('div');
    div.classList = 'todo-item';

    div.innerHTML = `
           <label>
            <input class="ptichka" type="checkbox" />
            <span class="text">${inputvalue}</span>
          </label>
          <div class="actions">
            <button class="edit">✏️</button>
            <button class="delete">🗑</button>
          </div>
    `;
    input.value = '';
    wrapper.prepend(div);

    let ptichka = div.querySelector('.ptichka');
    ptichka.addEventListener('change', () => {
        div.classList.toggle('done', ptichka.checked);
    });

    let deleteBtn = div.querySelector('.delete');
    deleteBtn.addEventListener('click', () => {
        div.remove(); 
    });
    
});

light.addEventListener("click", () => {
    body.classList.toggle("dark")
  
    if (body.classList.contains("dark")) {
      body.style.backgroundColor = 'rgba(37, 37, 37, 1)'
      todo.style.backgroundColor = 'rgba(37, 37, 37, 1)'
      todotext.style.color = 'rgba(247, 247, 247, 1)'
      document.querySelectorAll('.text').forEach(el => el.style.color = 'rgba(247, 247, 247, 1)')
    } else {
      body.style.backgroundColor = 'rgba(247, 247, 247, 1)'
      todo.style.backgroundColor = 'white'
      todotext.style.color = 'black'
      document.querySelectorAll('.text').forEach(el => el.style.color = 'black')
    }
});
