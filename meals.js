const mealOne = {
    starter: "Mozzrella sticks",
    main: "BBQ chicken with fries",
    dessert: "cheesecake"
};

const mealTwo = {
    starter: "Garden salad with ranch",
    main: "Spaghetti and meatballs",
    dessert: "Chocolate mousse"
};

const mealThree = {
    starter: "mini pretzels with cheese dip",
    main: "Turkey club wrap",
    dessert: "Banana pudding"
};

const mealFour = {
    starter: "Bruschetta",
    main: "Grilledtilapia with roasted potatoes",
    dessert: "Lemon Cheesecake"
};

const mealFive = {
    starter: "Spinach Artichose Dip",
    main: "Pulled pork tacos",
    dessert: "Carmel Brownie"
};

const dinnerList = [mealOne, mealTwo, mealThree, mealFour, mealFive];

function pickMeal() {
    let randomIndex = (Math.random() * dinnerList.length) | 0;
    showMeal(randomIndex);
};

const showMeal = (mealIndex) => {
    let meal = dinnerList[mealIndex];
    let output =   `Start with ${meal.starter}, then enjoy ${meal.main}, and finish with ${meal.dessert}.`;
    document.querySelector(".randomMeal").textContent = output; 
};
