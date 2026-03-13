import { useState } from 'react';
import { createTypedStepper } from '../../src/index';

const QuantityStepper = createTypedStepper<number>();
const RatingStepper = createTypedStepper<1 | 2 | 3 | 4 | 5>();

export default function StepperDemo() {
  const [quantity, setQuantity] = useState<number>(1);
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(3);

  return (
    <div className="bg-gray-800 rounded-xl p-6">
      <h3 className="text-lg font-medium mb-4">Stepper - Numeric Navigation</h3>
      
      <p className="text-gray-400 mb-6">
        Type-safe stepper that enforces numeric value constraints.
        Generics ensure only valid values are accepted.
      </p>

      <div className="space-y-8">
        {/* Quantity Stepper */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Quantity (1-10)
          </label>
          <QuantityStepper.Stepper
            value={quantity}
            onValueChange={setQuantity}
            min={1}
            max={10}
            step={1}
            className="flex items-center gap-2"
          >
            <QuantityStepper.StepperPrevious className="w-10 h-10 flex items-center justify-center
              bg-gray-700 rounded-lg text-white font-medium
              hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed
              transition-colors">
              −
            </QuantityStepper.StepperPrevious>
            
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <QuantityStepper.StepperItem
                key={num}
                value={num}
                className={`w-12 h-12 flex items-center justify-center rounded-lg font-medium transition-all
                  ${quantity === num 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
              >
                {num}
              </QuantityStepper.StepperItem>
            ))}
            
            <QuantityStepper.StepperNext className="w-10 h-10 flex items-center justify-center
              bg-gray-700 rounded-lg text-white font-medium
              hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed
              transition-colors">
              +
            </QuantityStepper.StepperNext>
          </QuantityStepper.Stepper>
          
          <div className="mt-3 bg-gray-900 rounded-lg p-3">
            <p className="text-sm text-gray-400">Selected quantity:</p>
            <p className="text-xl font-mono text-blue-400">{quantity}</p>
          </div>
        </div>

        {/* Rating Stepper - Union Type */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Rating (1-5 stars)
          </label>
          <RatingStepper.Stepper
            value={rating}
            onValueChange={setRating}
            min={1}
            max={5}
            step={1}
            className="flex items-center gap-2"
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <RatingStepper.StepperItem
                key={num}
                value={num as 1 | 2 | 3 | 4 | 5}
                className={`w-12 h-12 flex items-center justify-center rounded-lg font-bold text-lg transition-all
                  ${rating === num 
                    ? 'bg-amber-500 text-white' 
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
              >
                {num}★
              </RatingStepper.StepperItem>
            ))}
          </RatingStepper.Stepper>
          
          <div className="mt-3 bg-gray-900 rounded-lg p-3">
            <p className="text-sm text-gray-400">Selected rating:</p>
            <p className="text-xl font-mono text-amber-400">
              {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
            </p>
          </div>
        </div>

        {/* Button-controlled Stepper */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Progress (0-100, step 25)
          </label>
          <div className="flex items-center gap-4">
            <ProgressStepper />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProgressStepper() {
  const ProgressStepper = createTypedStepper<0 | 25 | 50 | 75 | 100>();
  const [progress, setProgress] = useState<0 | 25 | 50 | 75 | 100>(0);

  return (
    <>
      <ProgressStepper.Stepper
        value={progress}
        onValueChange={setProgress}
        min={0}
        max={100}
        step={25}
        className="flex items-center gap-2"
      >
        {[0, 25, 50, 75, 100].map((val) => (
          <ProgressStepper.StepperItem
            key={val}
            value={val as 0 | 25 | 50 | 75 | 100}
            className={`px-4 py-2 rounded-lg font-medium transition-all
              ${progress === val 
                ? 'bg-purple-600 text-white' 
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
          >
            {val}%
          </ProgressStepper.StepperItem>
        ))}
      </ProgressStepper.Stepper>
      
      {/* Progress Bar Visualization */}
      <div className="flex-1">
        <div className="h-4 bg-gray-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-purple-400 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-right text-sm text-gray-400 mt-1">{progress}%</p>
      </div>
    </>
  );
}
