import React, { useState } from "react";

const CoffeeCraftGame = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [currentRecipe, setCurrentRecipe] = useState(null);
  const [userSelection, setUserSelection] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [score, setScore] = useState(0);
  const [monkeyReaction, setMonkeyReaction] = useState("thinking");

  const recipes = [
    {
      name: "Flat White",
      ingredients: [
        { type: "espresso", amount: "60ml", label: "Double Espresso" },
        { type: "milk", amount: "120ml", label: "Steamed Milk" },
        { type: "foam", amount: "light", label: "Microfoam" },
      ],
    },
    {
      name: "Cappuccino",
      ingredients: [
        { type: "espresso", amount: "30ml", label: "Single Espresso" },
        { type: "milk", amount: "60ml", label: "Steamed Milk" },
        { type: "foam", amount: "heavy", label: "Thick Foam" },
      ],
    },
    {
      name: "Latte",
      ingredients: [
        { type: "espresso", amount: "30ml", label: "Single Espresso" },
        { type: "milk", amount: "180ml", label: "Steamed Milk" },
        { type: "foam", amount: "light", label: "Light Foam" },
      ],
    },
    {
      name: "Americano",
      ingredients: [
        { type: "espresso", amount: "60ml", label: "Double Espresso" },
        { type: "water", amount: "120ml", label: "Hot Water" },
      ],
    },
    {
      name: "Mocha",
      ingredients: [
        { type: "espresso", amount: "30ml", label: "Single Espresso" },
        { type: "chocolate", amount: "30ml", label: "Chocolate Syrup" },
        { type: "milk", amount: "120ml", label: "Steamed Milk" },
        { type: "cream", amount: "top", label: "Whipped Cream" },
      ],
    },
    {
      name: "Iced Latte",
      ingredients: [
        { type: "ice", amount: "full", label: "Ice Cubes" },
        { type: "espresso", amount: "60ml", label: "Double Espresso" },
        { type: "milk", amount: "120ml", label: "Cold Milk" },
      ],
    },
    {
      name: "Macchiato",
      ingredients: [
        { type: "espresso", amount: "60ml", label: "Double Espresso" },
        { type: "foam", amount: "dollop", label: "Foam Dollop" },
      ],
    },
    {
      name: "Caramel Macchiato",
      ingredients: [
        { type: "milk", amount: "180ml", label: "Steamed Milk" },
        { type: "espresso", amount: "30ml", label: "Single Espresso" },
        { type: "caramel", amount: "drizzle", label: "Caramel Drizzle" },
      ],
    },
  ];

  const monkeyImages = {
    thinking:
      "https://i.pinimg.com/736x/93/7a/f2/937af278f6b91e6a72b5e934d8886edc.jpg",
    thumbsup:
      "https://i.pinimg.com/736x/7d/c6/ef/7dc6efb0fe7548ae00dd6143e739f630.jpg",
    happy:
      "https://i.pinimg.com/736x/4b/af/c8/4bafc8ebc2d8571abad9f27a10c9e05c.jpg",
    angry:
      "https://i.pinimg.com/736x/98/a3/95/98a395177d0fbecfe18273bf8ee7d1de.jpg",
    shocked:
      "https://i.pinimg.com/736x/86/b8/be/86b8bea1c772cf5c540e6f01e6acce59.jpg",
    scared:
      "https://i.pinimg.com/736x/97/d2/53/97d253568676e6c61ef35d467571cd00.jpg",
    excited:
      "https://i.pinimg.com/736x/71/54/78/7154784ef121d12db27d737d520e79b1.jpg",
    wrong:
      "https://i.pinimg.com/736x/01/a9/03/01a90381bc1d5fb78dfc3e1f8c1a5e01.jpg",
  };

  const startGame = () => {
    setGameStarted(true);
    startNewChallenge();
  };

  const startNewChallenge = () => {
    const randomRecipe = recipes[Math.floor(Math.random() * recipes.length)];
    setCurrentRecipe(randomRecipe);
    setUserSelection([]);
    setShowConfetti(false);
    setMonkeyReaction("thinking");
  };

  const checkIfCorrectIngredient = (ingredient) => {
    const nextIndex = userSelection.length;
    if (nextIndex >= currentRecipe.ingredients.length) return false;

    const expected = currentRecipe.ingredients[nextIndex];
    return (
      ingredient.type === expected.type &&
      ingredient.amount === expected.amount &&
      ingredient.label === expected.label
    );
  };

  const addIngredient = (ingredient) => {
    if (userSelection.length >= currentRecipe.ingredients.length) return;

    const isCorrect = checkIfCorrectIngredient(ingredient);

    if (!isCorrect) {
      setMonkeyReaction("wrong");
      setTimeout(() => setMonkeyReaction("thinking"), 1500);
      return;
    }

    const newSelection = [...userSelection, ingredient];
    setUserSelection(newSelection);

    // Show positive reactions as they add correct ingredients
    if (newSelection.length === 1) {
      setMonkeyReaction("thumbsup");
    } else if (newSelection.length === currentRecipe.ingredients.length - 1) {
      setMonkeyReaction("excited");
    } else {
      setMonkeyReaction("happy");
    }

    // Check if recipe is complete
    if (newSelection.length === currentRecipe.ingredients.length) {
      setTimeout(() => {
        setShowConfetti(true);
        setScore(score + 1);
        setMonkeyReaction("excited");
      }, 500);

      setTimeout(() => {
        startNewChallenge();
      }, 3000);
    }
  };

  const reset = () => {
    setUserSelection([]);
    setMonkeyReaction("thinking");
  };

  const getIngredientColor = (type) => {
    const colors = {
      espresso: "#3d2817",
      milk: "#f5f5dc",
      foam: "#ffffff",
      water: "#87ceeb",
      chocolate: "#7b3f00",
      cream: "#fffacd",
      ice: "#e0f7ff",
      caramel: "#d2691e",
    };
    return colors[type] || "#ccc";
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center p-4">
        <div className="text-center max-w-2xl">
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              ☕ CoffeeCraft
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-2">
              Welcome, Barista!
            </p>
            <p className="text-lg text-gray-600">
              You've got customers waiting for their perfect drinks.
            </p>
            <p className="text-lg text-gray-600">
              Can you make them exactly right?
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
            <img
              src={monkeyImages.thinking}
              alt="Monkey customer"
              className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-2xl mx-auto mb-6"
            />
            <p className="text-gray-700 text-lg mb-6">
              Your first customer is waiting...
            </p>
          </div>

          <button
            onClick={startGame}
            className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-12 py-4 rounded-full text-xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            Let's Serve! 🚀
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Confetti */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(40)].map((_, i) => (
            <div
              key={i}
              className="absolute text-2xl animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${1 + Math.random()}s`,
              }}
            >
              {["☕", "✨", "🎉", "⭐"][Math.floor(Math.random() * 4)]}
            </div>
          ))}
        </div>
      )}

      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">☕ CoffeeCraft</h1>
            <p className="text-sm text-gray-600">Barista Challenge</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-amber-700">{score}</div>
            <div className="text-xs text-gray-500">Drinks Served</div>
          </div>
        </div>
      </div>

      {/* Monkey Reaction - Fixed on Mobile */}
      <div className="lg:hidden fixed top-16 left-0 right-0 z-40 bg-white border-b border-gray-200 shadow-md">
        <div className="flex items-center justify-between px-4 py-2">
          <img
            src={monkeyImages[monkeyReaction]}
            alt="Monkey reaction"
            className="w-24 h-24 object-cover rounded-xl"
          />
          <div className="flex-1 ml-3 text-sm">
            {monkeyReaction === "thinking" && (
              <p className="text-gray-600">Waiting for order...</p>
            )}
            {monkeyReaction === "thumbsup" && (
              <p className="text-green-600 font-semibold">Good start! 👍</p>
            )}
            {monkeyReaction === "happy" && (
              <p className="text-green-600 font-semibold">
                Perfect! Keep going! 😊
              </p>
            )}
            {monkeyReaction === "excited" && (
              <p className="text-green-600 font-bold">Amazing! 🎉</p>
            )}
            {monkeyReaction === "wrong" && (
              <p className="text-red-600 font-semibold">Wrong ingredient! 😬</p>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-6 lg:py-6 pt-24 lg:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left - Monkey Reaction (Desktop Only) */}
          <div className="hidden lg:block bg-white rounded-3xl p-6 shadow-lg h-fit">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
              Customer Reaction
            </h3>
            <div className="relative">
              <img
                src={monkeyImages[monkeyReaction]}
                alt="Monkey reaction"
                className="w-full h-64 object-cover rounded-2xl"
              />
            </div>
            <div className="mt-4 text-center">
              {monkeyReaction === "thinking" && (
                <p className="text-gray-600">Waiting for order...</p>
              )}
              {monkeyReaction === "thumbsup" && (
                <p className="text-green-600 font-semibold">Good start! 👍</p>
              )}
              {monkeyReaction === "happy" && (
                <p className="text-green-600 font-semibold">
                  Perfect! Keep going! 😊
                </p>
              )}
              {monkeyReaction === "excited" && (
                <p className="text-green-600 font-bold text-lg">Amazing! 🎉</p>
              )}
              {monkeyReaction === "wrong" && (
                <p className="text-red-600 font-semibold">
                  Wrong ingredient! 😬
                </p>
              )}
            </div>
          </div>

          {/* Center - Cup and Recipe */}
          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <div className="flex flex-col items-center">
              {/* Recipe Name */}
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {currentRecipe.name}
              </h2>

              {/* Recipe Ingredients List */}
              <div className="mb-6 text-center bg-amber-50 rounded-xl p-4 w-full">
                <p className="text-sm font-semibold text-amber-900 mb-2">
                  Recipe:
                </p>
                {currentRecipe.ingredients.map((ing, idx) => (
                  <div
                    key={idx}
                    className={`text-sm ${
                      userSelection[idx]
                        ? "text-green-600 font-semibold"
                        : "text-gray-700"
                    }`}
                  >
                    {userSelection[idx] ? "✓ " : "• "}
                    {ing.label} ({ing.amount})
                  </div>
                ))}
              </div>

              {/* Coffee Cup SVG */}
              <div className="relative mb-6">
                <svg
                  width="240"
                  height="280"
                  viewBox="0 0 240 280"
                  className="drop-shadow-2xl"
                >
                  {/* Cup body */}
                  <path
                    d="M 60 70 L 72 240 L 168 240 L 180 70 Z"
                    fill="#fff"
                    stroke="#1f2937"
                    strokeWidth="4"
                  />

                  {/* Cup rim */}
                  <ellipse
                    cx="120"
                    cy="70"
                    rx="60"
                    ry="10"
                    fill="#fff"
                    stroke="#1f2937"
                    strokeWidth="4"
                  />

                  {/* Handle */}
                  <path
                    d="M 180 105 Q 215 130 212 170 Q 210 200 180 215"
                    fill="none"
                    stroke="#1f2937"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* Coffee fill - layered ingredients */}
                  {userSelection.map((ing, idx) => {
                    const totalHeight = 155;
                    const segmentHeight =
                      totalHeight / currentRecipe.ingredients.length;
                    const yPos = 240 - (idx + 1) * segmentHeight;

                    return (
                      <path
                        key={idx}
                        d={`M ${72 + idx * 1.5} ${yPos + segmentHeight} L ${
                          72 + (idx + 1) * 1.5
                        } ${yPos} L ${168 - (idx + 1) * 1.5} ${yPos} L ${
                          168 - idx * 1.5
                        } ${yPos + segmentHeight} Z`}
                        fill={getIngredientColor(ing.type)}
                        opacity="0.9"
                      />
                    );
                  })}

                  {/* Foam/Cream on top */}
                  {userSelection.length > 0 &&
                    (userSelection[userSelection.length - 1]?.type === "foam" ||
                      userSelection[userSelection.length - 1]?.type ===
                        "cream") && (
                      <ellipse
                        cx="120"
                        cy={
                          240 -
                          (userSelection.length /
                            currentRecipe.ingredients.length) *
                            155 -
                          5
                        }
                        rx="48"
                        ry="12"
                        fill="#ffffff"
                        opacity="0.95"
                      />
                    )}
                </svg>

                {/* Progress indicator */}
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-4 py-1 rounded-full text-sm font-medium">
                  {userSelection.length} / {currentRecipe.ingredients.length}
                </div>
              </div>

              {/* Reset Button */}
              {userSelection.length > 0 && (
                <button
                  onClick={reset}
                  className="text-sm text-gray-600 hover:text-gray-900 underline"
                >
                  Start over
                </button>
              )}
            </div>
          </div>

          {/* Right - Ingredient List */}
          <div className="bg-white rounded-3xl p-6 shadow-lg h-fit">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Ingredients Bar:
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {/* Espresso options */}
              <button
                onClick={() =>
                  addIngredient({
                    type: "espresso",
                    amount: "30ml",
                    label: "Single Espresso",
                  })
                }
                disabled={
                  userSelection.length >= currentRecipe.ingredients.length
                }
                className="p-3 rounded-xl bg-amber-50 border-2 border-amber-400 hover:bg-amber-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <div className="text-xl mb-1">☕</div>
                <div className="font-semibold text-xs">Single Shot</div>
                <div className="text-xs text-gray-600">30ml</div>
              </button>

              <button
                onClick={() =>
                  addIngredient({
                    type: "espresso",
                    amount: "60ml",
                    label: "Double Espresso",
                  })
                }
                disabled={
                  userSelection.length >= currentRecipe.ingredients.length
                }
                className="p-3 rounded-xl bg-amber-50 border-2 border-amber-400 hover:bg-amber-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <div className="text-xl mb-1">☕☕</div>
                <div className="font-semibold text-xs">Double Shot</div>
                <div className="text-xs text-gray-600">60ml</div>
              </button>

              {/* Milk options */}
              <button
                onClick={() =>
                  addIngredient({
                    type: "milk",
                    amount: "60ml",
                    label: "Steamed Milk",
                  })
                }
                disabled={
                  userSelection.length >= currentRecipe.ingredients.length
                }
                className="p-3 rounded-xl bg-blue-50 border-2 border-blue-400 hover:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <div className="text-xl mb-1">🥛</div>
                <div className="font-semibold text-xs">Steamed Milk</div>
                <div className="text-xs text-gray-600">60ml</div>
              </button>

              <button
                onClick={() =>
                  addIngredient({
                    type: "milk",
                    amount: "120ml",
                    label: "Steamed Milk",
                  })
                }
                disabled={
                  userSelection.length >= currentRecipe.ingredients.length
                }
                className="p-3 rounded-xl bg-blue-50 border-2 border-blue-400 hover:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <div className="text-xl mb-1">🥛</div>
                <div className="font-semibold text-xs">Steamed Milk</div>
                <div className="text-xs text-gray-600">120ml</div>
              </button>

              <button
                onClick={() =>
                  addIngredient({
                    type: "milk",
                    amount: "180ml",
                    label: "Steamed Milk",
                  })
                }
                disabled={
                  userSelection.length >= currentRecipe.ingredients.length
                }
                className="p-3 rounded-xl bg-blue-50 border-2 border-blue-400 hover:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <div className="text-xl mb-1">🥛</div>
                <div className="font-semibold text-xs">Steamed Milk</div>
                <div className="text-xs text-gray-600">180ml</div>
              </button>

              <button
                onClick={() =>
                  addIngredient({
                    type: "milk",
                    amount: "120ml",
                    label: "Cold Milk",
                  })
                }
                disabled={
                  userSelection.length >= currentRecipe.ingredients.length
                }
                className="p-3 rounded-xl bg-blue-50 border-2 border-blue-400 hover:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <div className="text-xl mb-1">🧊🥛</div>
                <div className="font-semibold text-xs">Cold Milk</div>
                <div className="text-xs text-gray-600">120ml</div>
              </button>

              {/* Foam options */}
              <button
                onClick={() =>
                  addIngredient({
                    type: "foam",
                    amount: "light",
                    label: "Light Foam",
                  })
                }
                disabled={
                  userSelection.length >= currentRecipe.ingredients.length
                }
                className="p-3 rounded-xl bg-sky-50 border-2 border-sky-400 hover:bg-sky-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <div className="text-xl mb-1">💨</div>
                <div className="font-semibold text-xs">Light Foam</div>
              </button>

              <button
                onClick={() =>
                  addIngredient({
                    type: "foam",
                    amount: "light",
                    label: "Microfoam",
                  })
                }
                disabled={
                  userSelection.length >= currentRecipe.ingredients.length
                }
                className="p-3 rounded-xl bg-sky-50 border-2 border-sky-400 hover:bg-sky-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <div className="text-xl mb-1">💨</div>
                <div className="font-semibold text-xs">Microfoam</div>
              </button>

              <button
                onClick={() =>
                  addIngredient({
                    type: "foam",
                    amount: "heavy",
                    label: "Thick Foam",
                  })
                }
                disabled={
                  userSelection.length >= currentRecipe.ingredients.length
                }
                className="p-3 rounded-xl bg-sky-50 border-2 border-sky-400 hover:bg-sky-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <div className="text-xl mb-1">☁️</div>
                <div className="font-semibold text-xs">Thick Foam</div>
              </button>

              <button
                onClick={() =>
                  addIngredient({
                    type: "foam",
                    amount: "dollop",
                    label: "Foam Dollop",
                  })
                }
                disabled={
                  userSelection.length >= currentRecipe.ingredients.length
                }
                className="p-3 rounded-xl bg-sky-50 border-2 border-sky-400 hover:bg-sky-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <div className="text-xl mb-1">💨</div>
                <div className="font-semibold text-xs">Foam Dollop</div>
              </button>

              {/* Water */}
              <button
                onClick={() =>
                  addIngredient({
                    type: "water",
                    amount: "120ml",
                    label: "Hot Water",
                  })
                }
                disabled={
                  userSelection.length >= currentRecipe.ingredients.length
                }
                className="p-3 rounded-xl bg-orange-50 border-2 border-orange-400 hover:bg-orange-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <div className="text-xl mb-1">💧</div>
                <div className="font-semibold text-xs">Hot Water</div>
                <div className="text-xs text-gray-600">120ml</div>
              </button>

              {/* Ice */}
              <button
                onClick={() =>
                  addIngredient({
                    type: "ice",
                    amount: "full",
                    label: "Ice Cubes",
                  })
                }
                disabled={
                  userSelection.length >= currentRecipe.ingredients.length
                }
                className="p-3 rounded-xl bg-cyan-50 border-2 border-cyan-400 hover:bg-cyan-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <div className="text-xl mb-1">🧊</div>
                <div className="font-semibold text-xs">Ice Cubes</div>
              </button>

              {/* Chocolate */}
              <button
                onClick={() =>
                  addIngredient({
                    type: "chocolate",
                    amount: "30ml",
                    label: "Chocolate Syrup",
                  })
                }
                disabled={
                  userSelection.length >= currentRecipe.ingredients.length
                }
                className="p-3 rounded-xl bg-amber-100 border-2 border-amber-600 hover:bg-amber-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <div className="text-xl mb-1">🍫</div>
                <div className="font-semibold text-xs">Chocolate</div>
                <div className="text-xs text-gray-600">30ml</div>
              </button>

              {/* Whipped Cream */}
              <button
                onClick={() =>
                  addIngredient({
                    type: "cream",
                    amount: "top",
                    label: "Whipped Cream",
                  })
                }
                disabled={
                  userSelection.length >= currentRecipe.ingredients.length
                }
                className="p-3 rounded-xl bg-pink-50 border-2 border-pink-400 hover:bg-pink-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <div className="text-xl mb-1">🍦</div>
                <div className="font-semibold text-xs">Whipped Cream</div>
              </button>

              {/* Caramel */}
              <button
                onClick={() =>
                  addIngredient({
                    type: "caramel",
                    amount: "drizzle",
                    label: "Caramel Drizzle",
                  })
                }
                disabled={
                  userSelection.length >= currentRecipe.ingredients.length
                }
                className="p-3 rounded-xl bg-yellow-100 border-2 border-yellow-600 hover:bg-yellow-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <div className="text-xl mb-1">🍯</div>
                <div className="font-semibold text-xs">Caramel</div>
              </button>
            </div>

            <button
              onClick={startNewChallenge}
              className="w-full mt-4 py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Skip Customer
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white border-t border-gray-200 py-4 mt-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <a
              href="https://instagram.com/samparka.loyalty"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 hover:text-pink-600 transition-colors flex items-center gap-1"
            >
              📸 @samparka.loyalty
            </a>
            <span className="text-gray-300">•</span>
            <a
              href="https://www.samparka.info"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 hover:text-amber-600 transition-colors flex items-center gap-1"
            >
              🌐 samparka.info
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoffeeCraftGame;
