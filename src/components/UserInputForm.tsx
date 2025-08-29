import React, { useState } from 'react';
import { UserData } from '../types/diet';

interface UserInputFormProps {
  onSubmit: (userData: UserData) => void;
}

export const UserInputForm: React.FC<UserInputFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<Partial<UserData>>({
    gender: 'male',
    activityLevel: 'moderate',
    goal: 'maintenance'
  });

  const [errors, setErrors] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: string[] = [];

    if (!formData.age || formData.age < 18 || formData.age > 100) {
      newErrors.push('Age must be between 18 and 100');
    }
    if (!formData.height || formData.height < 100 || formData.height > 250) {
      newErrors.push('Height must be between 100 and 250 cm');
    }
    if (!formData.weight || formData.weight < 30 || formData.weight > 300) {
      newErrors.push('Weight must be between 30 and 300 kg');
    }

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors([]);
    onSubmit(formData as UserData);
  };

  const handleInputChange = (field: keyof UserData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Enter Your Details</h2>
        <p className="text-gray-600 text-sm">Fill out the form below to get your personalized plan</p>
      </div>

      {errors.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded p-3 mb-4">
          <ul className="text-red-700 text-sm">
            {errors.map((error, index) => (
              <li key={index} className="mb-1">• {error}</li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Age (years)
            </label>
            <input
              type="number"
              value={formData.age || ''}
              onChange={(e) => handleInputChange('age', parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your age"
              min="18"
              max="100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gender
            </label>
            <select
              value={formData.gender || 'male'}
              onChange={(e) => handleInputChange('gender', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Height (cm)
            </label>
            <input
              type="number"
              value={formData.height || ''}
              onChange={(e) => handleInputChange('height', parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your height"
              min="100"
              max="250"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Weight (kg)
            </label>
            <input
              type="number"
              value={formData.weight || ''}
              onChange={(e) => handleInputChange('weight', parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your weight"
              min="30"
              max="300"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Activity Level
          </label>
          <div className="space-y-2">
            {[
              { value: 'sedentary', label: 'Sedentary', desc: 'Little to no exercise' },
              { value: 'light', label: 'Lightly Active', desc: 'Light exercise 1-3 days/week' },
              { value: 'moderate', label: 'Moderately Active', desc: 'Moderate exercise 3-5 days/week' },
              { value: 'very_active', label: 'Very Active', desc: 'Hard exercise 6-7 days/week' },
              { value: 'extremely_active', label: 'Extremely Active', desc: 'Very hard exercise, physical job' }
            ].map((activity) => (
              <label key={activity.value} className="flex items-start cursor-pointer hover:bg-gray-50 p-2 rounded">
                <input
                  type="radio"
                  name="activityLevel"
                  value={activity.value}
                  checked={formData.activityLevel === activity.value}
                  onChange={(e) => handleInputChange('activityLevel', e.target.value)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500 mt-0.5"
                />
                <div className="ml-3">
                  <div className="text-sm font-medium text-gray-800">{activity.label}</div>
                  <div className="text-xs text-gray-500">{activity.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Primary Goal
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { value: 'weight_loss', label: 'Weight Loss', desc: 'Lose body fat' },
              { value: 'muscle_gain', label: 'Muscle Gain', desc: 'Build lean muscle' },
              { value: 'maintenance', label: 'Maintenance', desc: 'Maintain current weight' }
            ].map((goal) => (
              <label key={goal.value} className="cursor-pointer">
                <input
                  type="radio"
                  name="goal"
                  value={goal.value}
                  checked={formData.goal === goal.value}
                  onChange={(e) => handleInputChange('goal', e.target.value)}
                  className="sr-only"
                />
                <div className={`border-2 rounded-lg p-3 text-center transition-all ${
                  formData.goal === goal.value
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className={`text-sm font-medium ${
                    formData.goal === goal.value
                      ? 'text-blue-700'
                      : 'text-gray-900'
                  }`}>
                    {goal.label}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{goal.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Calculate My Plan
        </button>
      </form>
    </div>
  );
};