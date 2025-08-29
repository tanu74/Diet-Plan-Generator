import React from 'react';
import { NutritionPlan, UserData } from '../types/diet';
import { Clock, ArrowLeft } from 'lucide-react';

interface DietPlanResultsProps {
  nutritionPlan: NutritionPlan;
  userData: UserData;
  onReset: () => void;
}

export const DietPlanResults: React.FC<DietPlanResultsProps> = ({ 
  nutritionPlan, 
  userData, 
  onReset 
}) => {
  const goalLabels = {
    weight_loss: 'Weight Loss',
    muscle_gain: 'Muscle Gain',
    maintenance: 'Weight Maintenance'
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Diet Plan</h2>
        <p className="text-gray-600">
          Goal: <span className="font-medium text-blue-600">
            {goalLabels[userData.goal]}
          </span>
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Daily Nutrition Targets
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-200">
            <div className="text-2xl font-bold text-blue-700 mb-1">
              {nutritionPlan.calories}
            </div>
            <div className="text-xs font-medium text-gray-700">Calories</div>
          </div>
          
          <div className="bg-red-50 rounded-lg p-4 text-center border border-red-200">
            <div className="text-2xl font-bold text-red-700 mb-1">
              {nutritionPlan.protein}g
            </div>
            <div className="text-xs font-medium text-gray-700">Protein</div>
            <div className="text-xs text-gray-500">
              {Math.round((nutritionPlan.protein * 4 / nutritionPlan.calories) * 100)}%
            </div>
          </div>
          
          <div className="bg-yellow-50 rounded-lg p-4 text-center border border-yellow-200">
            <div className="text-2xl font-bold text-yellow-700 mb-1">
              {nutritionPlan.carbs}g
            </div>
            <div className="text-xs font-medium text-gray-700">Carbs</div>
            <div className="text-xs text-gray-500">
              {Math.round((nutritionPlan.carbs * 4 / nutritionPlan.calories) * 100)}%
            </div>
          </div>
          
          <div className="bg-purple-50 rounded-lg p-4 text-center border border-purple-200">
            <div className="text-2xl font-bold text-purple-700 mb-1">
              {nutritionPlan.fat}g
            </div>
            <div className="text-xs font-medium text-gray-700">Fat</div>
            <div className="text-xs text-gray-500">
              {Math.round((nutritionPlan.fat * 9 / nutritionPlan.calories) * 100)}%
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Sample Daily Meal Plan
        </h3>
        
        <div className="space-y-4">
          {nutritionPlan.meals.map((meal, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 text-gray-400 mr-2" />
                  <h4 className="text-base font-medium text-gray-800">{meal.name}</h4>
                  <span className="ml-2 text-sm text-gray-500">{meal.time}</span>
                </div>
                <div className="px-2 py-1 rounded text-sm font-medium bg-gray-100 text-gray-700">
                  {meal.calories} cal
                </div>
              </div>
              
              <div className="space-y-2">
                {meal.foods.map((food, foodIndex) => (
                  <div key={foodIndex} className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-medium text-gray-800">{food.name}</span>
                      <span className="text-gray-500 ml-2">({food.portion})</span>
                    </div>
                    <div className="text-right text-xs text-gray-600">
                      {food.calories} cal | P:{food.protein}g C:{food.carbs}g F:{food.fat}g
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Recommendations
          </h3>
          <ul className="space-y-2 text-sm">
            {nutritionPlan.recommendations.map((rec, index) => (
              <li key={index} className="flex items-start text-gray-700">
                <span className="text-green-500 mr-2">•</span>
                <span className="text-gray-700">{rec}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Tips
          </h3>
          <ul className="space-y-2 text-sm">
            {nutritionPlan.tips.map((tip, index) => (
              <li key={index} className="flex items-start text-gray-700">
                <span className="text-blue-500 mr-2">•</span>
                <span className="text-gray-700">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="text-center pt-4">
        <button
          onClick={onReset}
          className="inline-flex items-center bg-gray-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Form
        </button>
      </div>
    </div>
  );
};