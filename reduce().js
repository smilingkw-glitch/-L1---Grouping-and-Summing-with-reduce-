function countCategories(arr) {
  // Step 1: Group and count using reduce
  const categoryCounts = arr.reduce((acc, category) => {
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});

  // Extra Challenge: Sort categories by count in descending order
  const sortedCategories = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1]) // sorting by count
    .map(entry => entry[0]); // get only category names

  return {
    categoryCounts,
    sortedCategories
  };
}

// Example usage:
const input = ["electronics", "clothing", "electronics", "toys", "clothing", "toys", "toys"];
const result = countCategories(input);
/* Output:
{
  categoryCounts: { electronics: 2, clothing: 2, toys: 3 },
  sortedCategories: ["toys", "electronics", "clothing"]
}
*/
