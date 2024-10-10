document.addEventListener('DOMContentLoaded', () => {
    const data = [
      { id: 1, name: 'Item 1' },
      { id: 2, name: 'Item 2' },
      { id: 3, name: 'Item 3' },
      // Add more items as needed
    ];
  
    const dataListElement = document.getElementById('dataList');
  
    // Use the map function to create HTML elements for each item in the array
    const dataHtml = data.map(item => {
      return `<div class="list-item">ID: ${item.id}, Name: ${item.name}</div>`;
    });
  
    // Join the array of HTML strings and set it as the innerHTML of the container element
    dataListElement.innerHTML = dataHtml.join('');
  });