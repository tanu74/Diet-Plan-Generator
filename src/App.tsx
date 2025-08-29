import React, { useState } from 'react';
import { UserInputForm } from './components/UserInputForm';
import { DietPlanResults } from './components/DietPlanResults';
import { UserData, NutritionPlan } from './types/diet';
import { NutritionCalculator } from './utils/nutritionCalculator';
import { mealTemplates, getRecommendations, getTips } from './data/mealTemplates';
import { Calculator } from 'lucide-react';

function App() {
  const [nutritionPlan, setNutritionPlan] = useState<NutritionPlan | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);

  const generateDietPlan = (userData: UserData) => {
    const calories = NutritionCalculator.calculateTargetCalories(userData);
    const macros = NutritionCalculator.calculateMacros(calories, userData.goal);
    
    const mealTemplate = mealTemplates[userData.goal];
    const meals = [
      ...mealTemplate.breakfast,
      ...mealTemplate.lunch,
      ...mealTemplate.dinner,
      ...mealTemplate.snacks
    ];

    const plan: NutritionPlan = {
      calories,
      protein: macros.protein,
      carbs: macros.carbs,
      fat: macros.fat,
      meals,
      recommendations: getRecommendations(userData.goal, calories),
      tips: getTips(userData.goal)
    };

    setNutritionPlan(plan);
    setUserData(userData);
  };

  const resetPlan = () => {
    setNutritionPlan(null);
    setUserData(null);
  };

  if (nutritionPlan && userData) {
    return (
      <div className="min-h-screen bg-gray-100 py-6 px-4">
        <DietPlanResults
          nutritionPlan={nutritionPlan}
          userData={userData}
          onReset={resetPlan}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center py-6 mb-6">
          <Calculator className="w-10 h-10 text-blue-600 mx-auto mb-3" />
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Diet Plan Calculator</h1>
          <p className="text-gray-600">
            Quick tool I made to calculate nutrition needs and meal plans
          </p>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-6 text-sm text-yellow-800">
          <strong>Note:</strong> Uses standard BMR/TDEE calculations. For professional advice, consult a nutritionist.
        </div>

        <UserInputForm onSubmit={generateDietPlan} />
      </div>
    </div>
  );
}

export default App;