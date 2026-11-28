// FreshMart — demo grocery data
const CATEGORIES = ["Dairy & Eggs", "Bakery", "Fruits", "Vegetables", "Meat & Fish", "Beverages", "Snacks", "Household"];

const PRODUCTS = [
  // Dairy & Eggs
  { id:"milk-1",   name:"Full Cream Milk 1L",        cat:"Dairy & Eggs", price:38,  unit:"1 L",      emoji:"🥛", tag:"Fresh" },
  { id:"milk-2",   name:"Skimmed Milk 1L",           cat:"Dairy & Eggs", price:36,  unit:"1 L",      emoji:"🥛" },
  { id:"yog-1",    name:"Plain Yogurt 4-pack",       cat:"Dairy & Eggs", price:32,  unit:"4 × 100 g",emoji:"🍦" },
  { id:"cheese-1", name:"Roumi Cheese 250g",         cat:"Dairy & Eggs", price:95,  unit:"250 g",    emoji:"🧀", tag:"Local" },
  { id:"cheese-2", name:"White Cheese 500g",         cat:"Dairy & Eggs", price:78,  unit:"500 g",    emoji:"🧀" },
  { id:"eggs-1",   name:"Farm Eggs 12 pcs",          cat:"Dairy & Eggs", price:88,  unit:"12 pcs",   emoji:"🥚", tag:"Fresh" },
  { id:"butter-1", name:"Butter 200g",               cat:"Dairy & Eggs", price:72,  unit:"200 g",    emoji:"🧈" },
  // Bakery
  { id:"bread-1",  name:"Baladi Bread 5 pcs",        cat:"Bakery",       price:15,  unit:"5 pcs",    emoji:"🫓", tag:"Daily" },
  { id:"bread-2",  name:"Toast Loaf 600g",           cat:"Bakery",       price:34,  unit:"600 g",    emoji:"🍞" },
  { id:"crois-1",  name:"Butter Croissant 4 pcs",    cat:"Bakery",       price:48,  unit:"4 pcs",    emoji:"🥐" },
  { id:"baguette-1",name:"French Baguette",          cat:"Bakery",       price:22,  unit:"300 g",    emoji:"🥖" },
  { id:"muffin-1", name:"Chocolate Muffin 2 pcs",    cat:"Bakery",       price:42,  unit:"2 pcs",    emoji:"🧁" },
  // Fruits
  { id:"apple-1",  name:"Red Apples 1kg",            cat:"Fruits",       price:55,  unit:"1 kg",     emoji:"🍎" },
  { id:"banana-1", name:"Bananas 1kg",               cat:"Fruits",       price:35,  unit:"1 kg",     emoji:"🍌", tag:"Fresh" },
  { id:"orange-1", name:"Valencia Oranges 1kg",      cat:"Fruits",       price:28,  unit:"1 kg",     emoji:"🍊", tag:"Season" },
  { id:"grape-1",  name:"Green Grapes 500g",         cat:"Fruits",       price:64,  unit:"500 g",    emoji:"🍇" },
  { id:"straw-1",  name:"Strawberries 400g",         cat:"Fruits",       price:58,  unit:"400 g",    emoji:"🍓", tag:"Season" },
  { id:"mango-1",  name:"Alphonso Mango 1kg",        cat:"Fruits",       price:85,  unit:"1 kg",     emoji:"🥭" },
  { id:"melon-1",  name:"Watermelon ~4kg",           cat:"Fruits",       price:60,  unit:"~4 kg",    emoji:"🍉" },
  // Vegetables
  { id:"tomato-1", name:"Tomatoes 1kg",              cat:"Vegetables",   price:25,  unit:"1 kg",     emoji:"🍅", tag:"Fresh" },
  { id:"cucumber-1",name:"Cucumbers 1kg",            cat:"Vegetables",   price:22,  unit:"1 kg",     emoji:"🥒" },
  { id:"carrot-1", name:"Carrots 1kg",               cat:"Vegetables",   price:20,  unit:"1 kg",     emoji:"🥕" },
  { id:"potato-1", name:"Potatoes 1kg",              cat:"Vegetables",   price:24,  unit:"1 kg",     emoji:"🥔" },
  { id:"onion-1",  name:"Red Onions 1kg",            cat:"Vegetables",   price:21,  unit:"1 kg",     emoji:"🧅" },
  { id:"lettuce-1",name:"Iceberg Lettuce",           cat:"Vegetables",   price:18,  unit:"1 pc",     emoji:"🥬" },
  { id:"pepper-1", name:"Bell Peppers Mix 500g",     cat:"Vegetables",   price:38,  unit:"500 g",    emoji:"🫑" },
  // Meat & Fish
  { id:"chicken-1",name:"Whole Chicken ~1.2kg",      cat:"Meat & Fish",  price:135, unit:"~1.2 kg",  emoji:"🍗", tag:"Fresh" },
  { id:"beef-1",   name:"Beef Steak 500g",           cat:"Meat & Fish",  price:260, unit:"500 g",    emoji:"🥩" },
  { id:"mince-1",  name:"Minced Beef 500g",          cat:"Meat & Fish",  price:220, unit:"500 g",    emoji:"🥩" },
  { id:"fish-1",   name:"Nile Tilapia 1kg",          cat:"Meat & Fish",  price:150, unit:"1 kg",     emoji:"🐟", tag:"Local" },
  // Beverages
  { id:"juice-1",  name:"Orange Juice 1L",           cat:"Beverages",    price:42,  unit:"1 L",      emoji:"🧃" },
  { id:"coffee-1", name:"Ground Coffee 250g",        cat:"Beverages",    price:115, unit:"250 g",    emoji:"☕" },
  { id:"tea-1",    name:"Black Tea 100 bags",        cat:"Beverages",    price:95,  unit:"100 bags", emoji:"🍵" },
  { id:"water-1",  name:"Spring Water 12 × 600ml",   cat:"Beverages",    price:48,  unit:"12 × 600 ml", emoji:"💧" },
  // Snacks
  { id:"choc-1",   name:"Dark Chocolate 100g",       cat:"Snacks",       price:52,  unit:"100 g",    emoji:"🍫" },
  { id:"cookie-1", name:"Butter Cookies 300g",       cat:"Snacks",       price:44,  unit:"300 g",    emoji:"🍪" },
  { id:"nuts-1",   name:"Mixed Nuts 250g",           cat:"Snacks",       price:120, unit:"250 g",    emoji:"🥜" },
  { id:"chips-1",  name:"Potato Chips Family Pack",  cat:"Snacks",       price:35,  unit:"150 g",    emoji:"🍿" },
  // Household
  { id:"deterg-1", name:"Laundry Detergent 3L",      cat:"Household",    price:145, unit:"3 L",      emoji:"🧴" },
  { id:"tissue-1", name:"Tissues 5 boxes",           cat:"Household",    price:65,  unit:"5 boxes",  emoji:"🧻" },
  { id:"sponge-1", name:"Kitchen Sponges 6 pcs",     cat:"Household",    price:30,  unit:"6 pcs",    emoji:"🧽" },
  { id:"soap-1",   name:"Hand Soap 500ml",           cat:"Household",    price:40,  unit:"500 ml",   emoji:"🧼" }
];
