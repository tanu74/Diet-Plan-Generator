import { UserData, NutritionPlan, MealPlan, FoodItem } from '../types/diet';

export class NutritionCalculator {
  static calculateBMR(userData: UserData): number {
    const { weight, height, age, gender } = userData;
    
    if (gender === 'male') {
      return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
      return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }
  }

  static calculateTDEE(userData: UserData): number {
    const bmr = this.calculateBMR(userData);
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      very_active: 1.725,
      extremely_active: 1.9
    };

    return bmr * activityMultipliers[userData.activityLevel];
  }

  static calculateTargetCalories(userData: UserData): number {
    const tdee = this.calculateTDEE(userData);
    
    switch (userData.goal) {
      case 'weight_loss':
        return Math.round(tdee - 500); // 1 lb per week deficit
      case 'muscle_gain':
        return Math.round(tdee + 300); // Slight surplus for lean gains
      case 'maintenance':
        return Math.round(tdee);
      default:
        return Math.round(tdee);
    }
  }

  static calculateMacros(calories: number, goal: string): { protein: number; carbs: number; fat: number } {
    let proteinRatio, carbRatio, fatRatio;

    switch (goal) {
      case 'weight_loss':
        proteinRatio = 0.35;
        fatRatio = 0.25;
        carbRatio = 0.40;
        break;
      case 'muscle_gain':
        proteinRatio = 0.30;
        fatRatio = 0.25;
        carbRatio = 0.45;
        break;
      case 'maintenance':
        proteinRatio = 0.25;
        fatRatio = 0.30;
        carbRatio = 0.45;
        break;
      default:
        proteinRatio = 0.25;
        fatRatio = 0.30;
        carbRatio = 0.45;
    }

    return {
      protein: Math.round((calories * proteinRatio) / 4),
      carbs: Math.round((calories * carbRatio) / 4),
      fat: Math.round((calories * fatRatio) / 9)
    };
  }
}