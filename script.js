/* ===================== Login / Register popups ===================== */

function openLogin() {
    document.getElementById("loginPopup").style.display = "flex";
}

function closeLogin() {
    document.getElementById("loginPopup").style.display = "none";
}

function showRegister() {
    document.getElementById("loginPopup").style.display = "none";
    document.getElementById("registerPopup").style.display = "flex";
}

function closeRegister() {
    document.getElementById("registerPopup").style.display = "none";
}

function showLogin() {
    document.getElementById("registerPopup").style.display = "none";
    document.getElementById("loginPopup").style.display = "flex";
}

function loginUser() {
    window.location.href = "dashboard.html";
    return false;
}

function logoutUser() {
    window.location.href = "Main.html";
}

function registerUser(event) {

    event.preventDefault();

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let phone = document.getElementById("regPhone").value;
    let password = document.getElementById("regPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return false;
    }

    let user = {
        name: name,
        email: email,
        phone: phone
    };

    localStorage.setItem("dessertDenUser", JSON.stringify(user));

    alert("Registration successful!");

    // Already on Main.html, so just switch popups (changing only the #hash would not reload the page)
    document.getElementById("registerPopup").style.display = "none";
    document.getElementById("loginPopup").style.display = "flex";

    return false;
}

// Open the login popup when the page is opened as Main.html#login
window.addEventListener("load", function () {
    if (window.location.hash === "#login" && document.getElementById("loginPopup")) {
        document.getElementById("registerPopup").style.display = "none";
        document.getElementById("loginPopup").style.display = "flex";
    }
});


/* ===================== Recipe data ===================== */

let recipes = {

    cake: {
        name: "Chocolate Mug Cake",
        image: "images/pic2.jpg",
        category: "Cake",
        time: "5 Minutes",
        difficulty: "Easy",
        servings: "1 Person",
        description: "A soft and delicious chocolate cake prepared quickly in a mug using a microwave.",
        ingredients: [
            "4 tbsp all-purpose flour",
            "3 tbsp sugar",
            "2 tbsp cocoa powder",
            "1/4 tsp baking powder",
            "3 tbsp milk",
            "2 tbsp oil or melted butter",
            "A few chocolate chips"
        ],
        steps: [
            "Mix the flour, sugar, cocoa powder and baking powder in a microwave-safe mug.",
            "Add the milk and oil and stir until the batter is smooth.",
            "Stir in the chocolate chips.",
            "Microwave for 70 to 90 seconds until the cake has risen.",
            "Let it cool for a minute and enjoy warm."
        ]
    },

    ladoo: {
        name: "Coconut Ladoo",
        image: "images/pic3.jpg",
        category: "Indian Sweet",
        time: "20 Minutes",
        difficulty: "Easy",
        servings: "10 Pieces",
        description: "Sweet and soft coconut ladoos made with grated coconut and condensed milk.",
        ingredients: [
            "2 cups grated coconut",
            "1/2 cup condensed milk",
            "1/2 tsp cardamom powder",
            "1 tbsp ghee",
            "Extra desiccated coconut for coating"
        ],
        steps: [
            "Heat the ghee in a pan and lightly saute the coconut for 2 minutes.",
            "Add the condensed milk and cardamom and cook on low heat until the mixture thickens.",
            "Let the mixture cool until you can handle it.",
            "Shape into small balls and roll them in desiccated coconut.",
            "Chill for 15 minutes before serving."
        ]
    },

    jamun: {
        name: "Bread Gulab Jamun",
        image: "images/pic4.jpg",
        category: "Indian Sweet",
        time: "30 Minutes",
        difficulty: "Medium",
        servings: "8 Pieces",
        description: "Soft bread balls fried until golden and soaked in warm sugar syrup.",
        ingredients: [
            "6 bread slices, edges removed",
            "3 tbsp milk",
            "1 tbsp milk powder",
            "1 cup sugar",
            "1 cup water",
            "2 cardamom pods",
            "Oil or ghee for frying"
        ],
        steps: [
            "Boil the sugar, water and cardamom for 5 minutes to make a light syrup.",
            "Crumble the bread, add the milk powder and enough milk to knead a soft dough.",
            "Shape the dough into smooth, crack-free balls.",
            "Fry on low heat until evenly golden brown.",
            "Drop the hot jamuns into warm syrup and soak for at least 20 minutes."
        ]
    },

    fudge: {
        name: "Chocolate Fudge",
        image: "images/pic5.jpg",
        category: "Chocolate Dessert",
        time: "25 Minutes",
        difficulty: "Easy",
        servings: "12 Pieces",
        description: "Rich and creamy chocolate fudge made with chocolate and condensed milk.",
        ingredients: [
            "2 cups chocolate chips",
            "1 can (400 g) condensed milk",
            "2 tbsp butter",
            "1 tsp vanilla extract",
            "Chopped nuts (optional)"
        ],
        steps: [
            "Line a small tray with baking paper.",
            "Melt the chocolate, condensed milk and butter together on low heat, stirring constantly.",
            "Remove from heat and stir in the vanilla and nuts.",
            "Pour into the tray and smooth the top.",
            "Chill for 2 hours, then cut into squares."
        ]
    },

    kheer: {
        name: "Rice Kheer",
        image: "images/pic6.jpg",
        category: "Traditional Dessert",
        time: "40 Minutes",
        difficulty: "Easy",
        servings: "4 People",
        description: "A creamy traditional rice pudding prepared with milk, rice, sugar and cardamom.",
        ingredients: [
            "1/4 cup basmati rice, washed",
            "4 cups full-fat milk",
            "1/3 cup sugar",
            "3 cardamom pods, crushed",
            "Chopped almonds and raisins"
        ],
        steps: [
            "Bring the milk to a boil in a heavy-bottomed pan.",
            "Add the rice and simmer on low heat, stirring often, until soft.",
            "Add the sugar and cardamom and cook for 10 more minutes until thick and creamy.",
            "Stir in the almonds and raisins.",
            "Serve warm or chilled."
        ]
    },

    pancakes: {
        name: "Banana Pancakes",
        image: "images/pic7.jpg",
        category: "Pancakes",
        time: "20 Minutes",
        difficulty: "Easy",
        servings: "4 Pieces",
        description: "Soft and fluffy pancakes made with ripe bananas, flour, milk and eggs.",
        ingredients: [
            "2 ripe bananas, mashed",
            "1 cup all-purpose flour",
            "1 egg",
            "1/2 cup milk",
            "1 tbsp sugar",
            "1 tsp baking powder",
            "Butter for the pan"
        ],
        steps: [
            "Mash the bananas and whisk in the egg and milk.",
            "Add the flour, sugar and baking powder and mix into a thick batter.",
            "Heat a lightly buttered pan on medium heat.",
            "Pour a ladle of batter and cook until bubbles appear, then flip.",
            "Cook until golden and serve with honey or fruit."
        ]
    },

    custard: {
        name: "Caramel Custard",
        image: "images/pic8.jpg",
        category: "Pudding",
        time: "50 Minutes",
        difficulty: "Medium",
        servings: "4 People",
        description: "A smooth and creamy custard topped with a delicious golden caramel layer.",
        ingredients: [
            "1/2 cup sugar for the caramel",
            "2 cups milk",
            "3 eggs",
            "1/3 cup sugar",
            "1 tsp vanilla extract"
        ],
        steps: [
            "Melt the 1/2 cup sugar in a pan until golden and pour into the bottom of a mould.",
            "Warm the milk slightly and whisk it with the eggs, remaining sugar and vanilla.",
            "Strain the mixture and pour it over the caramel.",
            "Steam or bake in a water bath for 35 to 40 minutes until just set.",
            "Cool, chill for 2 hours and turn out onto a plate."
        ]
    },

    truffles: {
        name: "Chocolate Truffles",
        image: "images/pic9.jpg",
        category: "Chocolate Dessert",
        time: "30 Minutes",
        difficulty: "Easy",
        servings: "10 Pieces",
        description: "Rich chocolate truffles made with melted chocolate and cream, coated with cocoa powder.",
        ingredients: [
            "200 g dark chocolate, chopped",
            "1/2 cup heavy cream",
            "1 tbsp butter",
            "Cocoa powder for coating"
        ],
        steps: [
            "Heat the cream until it just starts to steam, then pour it over the chocolate.",
            "Add the butter and stir until smooth and glossy.",
            "Chill the mixture for 1 hour until firm.",
            "Scoop small portions and roll into balls.",
            "Roll the truffles in cocoa powder and keep chilled."
        ]
    }

};


/* ===================== Dashboard -> Recipe page ===================== */

function showrecipe(recipeId) {
    localStorage.setItem("selectedRecipe", recipeId);
    window.location.href = "view-recipe.html";
}


/* ===================== Recipe details page ===================== */

function loadRecipeDetails() {

    let recipeId = localStorage.getItem("selectedRecipe");
    let recipe = recipes[recipeId];

    if (!recipe) {
        document.getElementById("recipeName").innerText = "Recipe not found";
        document.getElementById("recipeDescription").innerText =
            "Please go back to the dashboard and select a recipe.";
        return;
    }

    document.getElementById("recipeImage").src = recipe.image;
    document.getElementById("recipeImage").alt = recipe.name;
    document.getElementById("recipeName").innerText = recipe.name;
    document.getElementById("recipeDescription").innerText = recipe.description;
    document.getElementById("recipeCategory").innerText = recipe.category;
    document.getElementById("recipeTime").innerText = recipe.time;
    document.getElementById("recipeDifficulty").innerText = recipe.difficulty;
    document.getElementById("recipeServings").innerText = recipe.servings;

    let ingredientList = document.getElementById("ingredientList");
    ingredientList.innerHTML = "";
    recipe.ingredients.forEach(function (item) {
        let li = document.createElement("li");
        li.innerText = item;
        ingredientList.appendChild(li);
    });

    let stepList = document.getElementById("stepList");
    stepList.innerHTML = "";
    recipe.steps.forEach(function (step) {
        let li = document.createElement("li");
        li.innerText = step;
        stepList.appendChild(li);
    });
}

// Load recipe details only on the recipe page
if (document.getElementById("recipeName")) {
    loadRecipeDetails();
}


/* ===================== Manage Profile ===================== */

function loadProfile() {

    let user = JSON.parse(localStorage.getItem("dessertDenUser"));

    if (!user) {
        alert("Please register first to view your profile.");
        window.location.href = "Main.html";
        return;
    }

    document.getElementById("profileName").value = user.name;
    document.getElementById("profileEmail").value = user.email;
    document.getElementById("profilePhone").value = user.phone;
}

function updateProfile() {

    let user = {
        name: document.getElementById("profileName").value,
        email: document.getElementById("profileEmail").value,
        phone: document.getElementById("profilePhone").value
    };

    localStorage.setItem("dessertDenUser", JSON.stringify(user));

    alert("Your profile has been updated successfully!");

    return false;
}
