let selected = [];

// Add Ingredient
function add(button, ingredient) {

    if (selected.includes(ingredient)) {
        selected = selected.filter(item => item !== ingredient);
        button.classList.remove("active");
    } else {
        selected.push(ingredient);
        button.classList.add("active");
    }

    document.getElementById("count").innerText = selected.length;
}

// Clear All
function clearAll() {
    selected = [];
    document.getElementById("count").innerText = 0;

    document.querySelectorAll(".ingredients button")
        .forEach(btn => btn.classList.remove("active"));

    document.getElementById("recipe").innerHTML = "";
}

// Generate Recipe
function generate() {

    if (selected.length === 0) {
        document.getElementById("recipe").innerHTML =
            "<p>Please select ingredients first 🥺</p>";
        return;
    }

    let dishName = "";
    let time = "";
    let difficulty = "";
    let steps = "";

    // 🍝 Creamy Garden Pasta
    if (selected.includes("Pasta") && selected.includes("Milk") && selected.includes("Cheese")) {

        dishName = "🍝 Creamy Garden Pasta";
        time = "20 minutes";
        difficulty = "Easy";

        steps = `
        <li>Boil pasta in salted water for 8–10 minutes.</li>
        <li>Heat butter in a pan and add milk.</li>
        <li>Add cheese and stir until thick and creamy.</li>
        <li>Add boiled pasta and mix well.</li>
        <li>Season with pepper and herbs.</li>
        <li>Serve hot with extra cheese on top.</li>
        `;
    }

    // 🍜 Spicy Veg Noodles
    else if (selected.includes("Noodles") && selected.includes("Capsicum") && selected.includes("Soy Sauce")) {

        dishName = "🍜 Spicy Veg Noodles";
        time = "15 minutes";
        difficulty = "Easy";

        steps = `
        <li>Boil noodles and drain excess water.</li>
        <li>Heat oil and sauté garlic and vegetables.</li>
        <li>Add noodles and soy sauce.</li>
        <li>Stir fry on high flame for 3–4 minutes.</li>
        <li>Add chilli flakes and serve hot.</li>
        `;
    }

    // 🍳 Masala Egg Toast
    else if (selected.includes("Egg") && selected.includes("Bread")) {

        dishName = "🍳 Masala Egg Toast";
        time = "10 minutes";
        difficulty = "Very Easy";

        steps = `
        <li>Beat eggs with salt, pepper and chopped onion.</li>
        <li>Dip bread slices in egg mixture.</li>
        <li>Cook on buttered pan until golden brown.</li>
        <li>Flip and cook the other side.</li>
        <li>Serve crispy with ketchup.</li>
        `;
    }

    // 🍚 Paneer Garlic Fried Rice
    else if (selected.includes("Rice") && selected.includes("Paneer") && selected.includes("Garlic")) {

        dishName = "🍚 Paneer Garlic Fried Rice";
        time = "25 minutes";
        difficulty = "Medium";

        steps = `
        <li>Heat oil and sauté garlic until fragrant.</li>
        <li>Add paneer cubes and cook lightly.</li>
        <li>Add cooked rice and mix gently.</li>
        <li>Add soy sauce and pepper.</li>
        <li>Stir fry for 5–7 minutes.</li>
        <li>Serve hot with lemon squeeze.</li>
        `;
    }

    // 🌮 Paneer Fusion Wrap
    else if (selected.includes("Tortilla") && selected.includes("Paneer")) {

        dishName = "🌮 Paneer Fusion Wrap";
        time = "15 minutes";
        difficulty = "Easy";

        steps = `
        <li>Sauté paneer with capsicum and spices.</li>
        <li>Warm tortilla on a pan.</li>
        <li>Add paneer filling in center.</li>
        <li>Roll tightly and toast lightly.</li>
        <li>Cut diagonally and serve.</li>
        `;
    }

    // 🥔 Crispy Lemon Potatoes
    else if (selected.includes("Potato")) {

        dishName = "🥔 Crispy Lemon Potatoes";
        time = "30 minutes";
        difficulty = "Medium";

        steps = `
        <li>Boil potatoes and cut into cubes.</li>
        <li>Heat oil and sauté garlic.</li>
        <li>Add potatoes and fry till crispy.</li>
        <li>Add chilli flakes and lemon juice.</li>
        <li>Garnish with herbs and serve.</li>
        `;
    }

    // 🍗 Spicy Chicken Stir Fry
    else if (selected.includes("Chicken")) {

        dishName = "🍗 Spicy Chicken Stir Fry";
        time = "25 minutes";
        difficulty = "Medium";

        steps = `
        <li>Cut chicken into small pieces.</li>
        <li>Heat oil and cook chicken until golden.</li>
        <li>Add vegetables and cook 5 minutes.</li>
        <li>Add soy sauce and spices.</li>
        <li>Cook until fully done and serve hot.</li>
        `;
    }

    // ✨ Smart Fusion Dish
    else {

        dishName = "✨ Chef's Special Fusion";
        time = "20–30 minutes";
        difficulty = "Custom";

        steps = `
        <li>Chop all selected ingredients.</li>
        <li>Heat oil or butter in a pan.</li>
        <li>Add harder ingredients first.</li>
        <li>Stir and season with herbs & spices.</li>
        <li>Cook until aromatic and golden.</li>
        <li>Plate creatively and enjoy!</li>
        `;
    }

    document.getElementById("recipe").innerHTML = `
        <h2>${dishName}</h2>
        <p><strong>Ingredients Used:</strong> ${selected.join(", ")}</p>
        <p><strong>Cooking Time:</strong> ${time}</p>
        <p><strong>Difficulty:</strong> ${difficulty}</p>
        <h3>Preparation Steps:</h3>
        <ol>${steps}</ol>
    `;
}

// Category Switch
function showCategory(type) {
    document.querySelectorAll(".category")
        .forEach(cat => cat.style.display = "none");

    document.querySelector("." + type).style.display = "flex";
}

showCategory('veg');