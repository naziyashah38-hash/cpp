let todoList = [
   {item :'Buy Groceries', dueDate: '30/09/2024'},
    {item: 'Go to Gym', dueDate: '14/10/2024'},
     {item: 'Learn JavaScript', dueDate: '15/10/2024'}
   ];
displayitems();

function addToDo(){
  let inputElement = document.querySelector("#todo-input");
  let dateElement = document.querySelector("#todo-date");

  let todoitem = inputElement.value;
  let todoDate = dateElement.value;
  todoList.push({item: todoitem, dueDate: todoDate}); 
  inputElement.value = "";
  dateElement.value = "";
  displayitems();
}

function displayitems(){
  let containerElement = document.querySelector(".todo-container");

  let newHtml = '';

  for (let i=0; i<todoList.length; i++){
    let { item, dueDate} = todoList[i];
    newHtml += `

    <span>${item}</span>
    <span>${dueDate}</span>
    <button class="btn-delete" onclick="todoList.splice(${i}, 1); displayitems();">Delete</button>
   `;
  }
  containerElement.innerHTML = newHtml;

}