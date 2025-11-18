// 1. Get references to the necessary DOM elements
const itemInput = document.getElementById('itemInput');
const addButton = document.getElementById('addButton');
const shoppingList = document.getElementById('shoppingList');

// 2. Function to add a new item
function addItem() {
    // Get the value from the input field and remove leading/trailing whitespace
    const itemText = itemInput.value.trim();

    // Check if the input is not empty
    if (itemText === '') {
        alert('Please enter a shopping item.');
        return; // Exit the function if input is empty
    }

    // 3. Create the necessary new elements: <li>, <span>, and <button>
    
    // Create list item (<li>)
    const listItem = document.createElement('li');
    
    // Create span for the item text (<span>)
    const itemName = document.createElement('span');
    itemName.textContent = itemText;
    itemName.classList.add('item-name'); // For styling
    
    // Create remove button (<button>)
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.classList.add('remove-btn'); // For styling
    
    // 4. Handle item removal when the button is clicked
    removeButton.onclick = function() {
        // Remove the parent element (the <li>) of the button
        shoppingList.removeChild(listItem);
        // OR: listItem.remove(); // A modern alternative
    };
    
    // 5. Assemble the new list item structure (DOM Modification)
    listItem.appendChild(itemName);
    listItem.appendChild(removeButton);
    
    // 6. Add the new list item to the shopping list (The 'Add' action)
    shoppingList.appendChild(listItem);
    
    // 7. Clear the input field and focus it for the next entry
    itemInput.value = '';
    itemInput.focus();
}

// 8. Attach the addItem function to the 'Add' button click event
addButton.addEventListener('click', addItem);

// 9. Allow adding items by pressing 'Enter' in the input field
itemInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        addItem();
    }
});