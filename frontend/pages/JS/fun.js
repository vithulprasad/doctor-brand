 // Sample array of objects
 const dataArray = [
    { id: 1, name: 'Item 1', price: 10 },
    { id: 2, name: 'Item 2', price: 20 },
    { id: 3, name: 'Item 3', price: 30 },
  ];
  
  // Render the array of objects
  renderArray(dataArray);
  
  function renderArray(dataArray) {
    // Get the container element
    const dataContainer = document.getElementById('dataContainer');
  
    // Iterate over the array and create HTML elements
    dataArray.forEach(item => {
      // Create a div element for each item
      const itemElement = document.createElement('div');
      itemElement.classList.add('item');
  
      // Create HTML content based on the object properties
      const htmlContent = `
        <p>ID: ${item.id}</p>
        <p>Name: ${item.name}</p>
        <p>Price: $${item.price}</p>
      `;
  
      // Set the HTML content in the item element
      itemElement.innerHTML = htmlContent;
  
      // Append the item element to the container
      dataContainer.appendChild(itemElement);
    });
  }