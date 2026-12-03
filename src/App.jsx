import { useEffect, useState } from "react";
import Handlebars from "handlebars";
import "./App.css";

// 1. Different helper name and logic structure
Handlebars.registerHelper("moneyFormat", function (value) {
  return `$${parseFloat(value).toFixed(2)}`;
});

// 2. Different template structure and class names
const uiTemplate = `
  <div class="product-box">
    <h2 class="item-title">{{name}}</h2>
    <p class="item-price">Cost: {{moneyFormat cost}}</p>
    <div class="badges">
      {{#each categories}}
        <span class="badge">{{this}}</span>
      {{/each}}
    </div>
  </div>
`;

const renderer = Handlebars.compile(uiTemplate);

export default function ProductViewer() {
  const [itemData, setItemData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 3. Using a different API (FakeStore) instead of DummyJSON
    fetch("https://fakestoreapi.com/products/1")
      .then((response) => response.json())
      .then((result) => {
        setItemData({
          name: result.title,
          cost: result.price,
          categories: [result.category, "New Arrival", "Best Seller"],
        });
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return <div className="loader">Fetching data...</div>;
  }

  const finalHTML = renderer(itemData);

  return <div dangerouslySetInnerHTML={{ __html: finalHTML }} />;
}