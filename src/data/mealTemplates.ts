import { MealPlan, FoodItem } from '../types/diet';

export const mealTemplates = {
  weight_loss: {
    breakfast: [
      {
        name: "Protein Power Breakfast",
        time: "7:00 AM",
        foods: [
          { name: "Greek yogurt (low-fat)", portion: "1 cup", calories: 130, protein: 23, carbs: 9, fat: 0 },
          { name: "Mixed berries", portion: "1/2 cup", calories: 40, protein: 1, carbs: 10, fat: 0 },
          { name: "Almonds", portion: "10 pieces", calories: 70, protein: 3, carbs: 2, fat: 6 },
          { name: "Chia seeds", portion: "1 tbsp", calories: 60, protein: 3, carbs: 5, fat: 4 }
        ],
        calories: 300
      }
    ],
    lunch: [
      {
        name: "Lean & Green Lunch",
        time: "12:30 PM",
        foods: [
          { name: "Grilled chicken breast", portion: "4 oz", calories: 185, protein: 35, carbs: 0, fat: 4 },
          { name: "Mixed green salad", portion: "2 cups", calories: 20, protein: 2, carbs: 4, fat: 0 },
          { name: "Cherry tomatoes", portion: "1/2 cup", calories: 15, protein: 1, carbs: 4, fat: 0 },
          { name: "Olive oil dressing", portion: "1 tbsp", calories: 120, protein: 0, carbs: 0, fat: 14 },
          { name: "Quinoa", portion: "1/2 cup", calories: 110, protein: 4, carbs: 20, fat: 2 }
        ],
        calories: 450
      }
    ],
    dinner: [
      {
        name: "Light Evening Meal",
        time: "6:30 PM",
        foods: [
          { name: "Baked salmon", portion: "4 oz", calories: 206, protein: 28, carbs: 0, fat: 9 },
          { name: "Steamed broccoli", portion: "1 cup", calories: 25, protein: 3, carbs: 5, fat: 0 },
          { name: "Sweet potato", portion: "1 small", calories: 100, protein: 2, carbs: 23, fat: 0 },
          { name: "Avocado", portion: "1/4 medium", calories: 60, protein: 1, carbs: 3, fat: 5 }
        ],
        calories: 391
      }
    ],
    snacks: [
      {
        name: "Healthy Snack",
        time: "3:00 PM",
        foods: [
          { name: "Apple", portion: "1 medium", calories: 95, protein: 0, carbs: 25, fat: 0 },
          { name: "Peanut butter", portion: "1 tbsp", calories: 95, protein: 4, carbs: 4, fat: 8 }
        ],
        calories: 190
      }
    ]
  },
  
  muscle_gain: {
    breakfast: [
      {
        name: "Muscle Building Breakfast",
        time: "7:00 AM",
        foods: [
          { name: "Oatmeal", portion: "1 cup", calories: 150, protein: 5, carbs: 27, fat: 3 },
          { name: "Banana", portion: "1 large", calories: 120, protein: 1, carbs: 31, fat: 0 },
          { name: "Whole milk", portion: "1 cup", calories: 150, protein: 8, carbs: 12, fat: 8 },
          { name: "Whey protein", portion: "1 scoop", calories: 120, protein: 25, carbs: 3, fat: 1 },
          { name: "Peanut butter", portion: "2 tbsp", calories: 190, protein: 8, carbs: 8, fat: 16 }
        ],
        calories: 730
      }
    ],
    lunch: [
      {
        name: "Power Lunch",
        time: "12:30 PM",
        foods: [
          { name: "Grilled chicken breast", portion: "6 oz", calories: 275, protein: 52, carbs: 0, fat: 6 },
          { name: "Brown rice", portion: "1 cup", calories: 220, protein: 5, carbs: 45, fat: 2 },
          { name: "Black beans", portion: "1/2 cup", calories: 115, protein: 8, carbs: 20, fat: 0 },
          { name: "Olive oil", portion: "1 tbsp", calories: 120, protein: 0, carbs: 0, fat: 14 }
        ],
        calories: 730
      }
    ],
    dinner: [
      {
        name: "Anabolic Dinner",
        time: "6:30 PM",
        foods: [
          { name: "Lean beef", portion: "5 oz", calories: 300, protein: 35, carbs: 0, fat: 17 },
          { name: "Baked potato", portion: "1 large", calories: 160, protein: 4, carbs: 37, fat: 0 },
          { name: "Mixed vegetables", portion: "1 cup", calories: 50, protein: 2, carbs: 10, fat: 0 },
          { name: "Butter", portion: "1 tbsp", calories: 100, protein: 0, carbs: 0, fat: 11 }
        ],
        calories: 610
      }
    ],
    snacks: [
      {
        name: "Post-Workout Snack",
        time: "3:00 PM",
        foods: [
          { name: "Greek yogurt", portion: "1 cup", calories: 130, protein: 23, carbs: 9, fat: 0 },
          { name: "Granola", portion: "1/4 cup", calories: 140, protein: 3, carbs: 18, fat: 7 },
          { name: "Honey", portion: "1 tbsp", calories: 65, protein: 0, carbs: 17, fat: 0 }
        ],
        calories: 335
      }
    ]
  },
  
  maintenance: {
    breakfast: [
      {
        name: "Balanced Breakfast",
        time: "7:00 AM",
        foods: [
          { name: "Whole grain toast", portion: "2 slices", calories: 160, protein: 6, carbs: 28, fat: 2 },
          { name: "Avocado", portion: "1/2 medium", calories: 120, protein: 2, carbs: 6, fat: 11 },
          { name: "Scrambled eggs", portion: "2 eggs", calories: 140, protein: 12, carbs: 1, fat: 10 },
          { name: "Orange juice", portion: "1/2 cup", calories: 55, protein: 1, carbs: 13, fat: 0 }
        ],
        calories: 475
      }
    ],
    lunch: [
      {
        name: "Balanced Lunch",
        time: "12:30 PM",
        foods: [
          { name: "Turkey sandwich", portion: "1 sandwich", calories: 320, protein: 25, carbs: 30, fat: 12 },
          { name: "Apple", portion: "1 medium", calories: 95, protein: 0, carbs: 25, fat: 0 },
          { name: "Carrot sticks", portion: "1 cup", calories: 25, protein: 1, carbs: 6, fat: 0 },
          { name: "Hummus", portion: "2 tbsp", calories: 60, protein: 2, carbs: 5, fat: 4 }
        ],
        calories: 500
      }
    ],
    dinner: [
      {
        name: "Balanced Dinner",
        time: "6:30 PM",
        foods: [
          { name: "Grilled fish", portion: "4 oz", calories: 200, protein: 30, carbs: 0, fat: 8 },
          { name: "Quinoa", portion: "3/4 cup", calories: 165, protein: 6, carbs: 30, fat: 3 },
          { name: "Roasted vegetables", portion: "1 cup", calories: 80, protein: 2, carbs: 15, fat: 2 },
          { name: "Olive oil", portion: "1 tsp", calories: 40, protein: 0, carbs: 0, fat: 5 }
        ],
        calories: 485
      }
    ],
    snacks: [
      {
        name: "Afternoon Snack",
        time: "3:00 PM",
        foods: [
          { name: "Mixed nuts", portion: "1 oz", calories: 170, protein: 5, carbs: 5, fat: 15 },
          { name: "Dried fruit", portion: "2 tbsp", calories: 60, protein: 0, carbs: 16, fat: 0 }
        ],
        calories: 230
      }
    ]
  }
};

export const getRecommendations = (goal: string, calories: number): string[] => {
  const baseRecommendations = [
    "Drink at least 8-10 glasses of water daily",
    "Eat slowly and mindfully to improve digestion",
    "Plan and prepare meals in advance when possible",
    "Include a variety of colorful fruits and vegetables"
  ];

  const goalSpecificRecommendations = {
    weight_loss: [
      "Focus on high-protein, high-fiber foods to stay full longer",
      "Consider intermittent fasting or smaller, frequent meals",
      "Limit processed foods and added sugars",
      "Track your food intake to stay within calorie goals"
    ],
    muscle_gain: [
      "Eat protein with every meal and snack",
      "Time your largest meals around your workouts",
      "Don't skip meals - consistency is key for muscle growth",
      "Consider a post-workout protein shake within 30 minutes"
    ],
    maintenance: [
      "Follow the 80/20 rule - eat healthy 80% of the time",
      "Listen to your hunger and fullness cues",
      "Maintain regular meal times to support metabolism",
      "Allow flexibility for social occasions and treats"
    ]
  };

  return [...baseRecommendations, ...goalSpecificRecommendations[goal as keyof typeof goalSpecificRecommendations]];
};

export const getTips = (goal: string): string[] => {
  const tipsByGoal = {
    weight_loss: [
      "Use smaller plates to control portion sizes",
      "Start meals with a salad or vegetable soup",
      "Keep healthy snacks visible and unhealthy ones out of sight",
      "Get adequate sleep (7-9 hours) to support weight loss hormones"
    ],
    muscle_gain: [
      "Aim for 1.6-2.2g protein per kg of body weight",
      "Don't neglect carbohydrates - they fuel your workouts",
      "Consider creatine supplementation (3-5g daily)",
      "Be patient - muscle growth takes time and consistency"
    ],
    maintenance: [
      "Weigh yourself weekly at the same time of day",
      "Adjust portions based on activity level and hunger",
      "Focus on nutrient-dense whole foods most of the time",
      "Stay active with a mix of cardio and strength training"
    ]
  };

  return tipsByGoal[goal as keyof typeof tipsByGoal];
};