import { useState } from 'react';
import { createTypedRadioGroup, ErrorBoundary } from '../../src/index';

type Status = 'draft' | 'published';
const StatusRadio = createTypedRadioGroup<Status>();

// Component that throws when used outside provider
function RadioItemWithoutProvider() {
  // This will throw: "RadioItem must be used within RadioGroup"
  return (
    <div className="p-4 bg-red-900/30 border border-red-700 rounded-lg">
      <StatusRadio.RadioItem value="draft">Draft</StatusRadio.RadioItem>
    </div>
  );
}

// Component that correctly uses the provider
function RadioItemWithProvider() {
  const [value, setValue] = useState<Status>('draft');

  return (
    <div className="p-4 bg-green-900/30 border border-green-700 rounded-lg">
      <StatusRadio.RadioGroup value={value} onValueChange={setValue}>
        <div className="flex gap-4">
          <StatusRadio.RadioItem value="draft" className="flex items-center gap-2">
            <StatusRadio.RadioIndicator className="w-4 h-4 rounded-full bg-blue-500" />
            <span>Draft</span>
          </StatusRadio.RadioItem>
          <StatusRadio.RadioItem value="published" className="flex items-center gap-2">
            <StatusRadio.RadioIndicator className="w-4 h-4 rounded-full bg-blue-500" />
            <span>Published</span>
          </StatusRadio.RadioItem>
        </div>
      </StatusRadio.RadioGroup>
    </div>
  );
}

export default function ErrorDemo() {
  const [showError, setShowError] = useState(false);

  return (
    <div className="space-y-8">
      {/* Error Handling Demo */}
      <section className="bg-gray-800 rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Error Handling Demo</h2>
        <p className="text-gray-400 mb-6">
          ts-compcomps provides helpful runtime errors when components are used incorrectly.
          Try triggering an error to see how ErrorBoundary catches it!
        </p>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setShowError(true)}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Trigger Error
          </button>
          <button
            onClick={() => setShowError(false)}
            className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Reset
          </button>
        </div>

        {showError && (
          <ErrorBoundary
            fallback={(error, reset) => (
              <div className="p-4 bg-red-900/50 border border-red-500 rounded-lg">
                <h3 className="font-medium text-red-300 mb-2">Caught Error!</h3>
                <p className="text-sm text-red-200 mb-4 font-mono">{error.message}</p>
                <button
                  onClick={() => {
                    reset();
                    setShowError(false);
                  }}
                  className="px-4 py-2 bg-red-700 text-white rounded hover:bg-red-600"
                >
                  Reset Error Boundary
                </button>
              </div>
            )}
          >
            <RadioItemWithoutProvider />
          </ErrorBoundary>
        )}
      </section>

      {/* Correct Usage Demo */}
      <section className="bg-gray-800 rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Correct Usage</h2>
        <p className="text-gray-400 mb-6">
          Here's how you should use RadioItem - wrapped within RadioGroup:
        </p>

        <RadioItemWithProvider />
      </section>

      {/* Error Messages Reference */}
      <section className="bg-gray-800 rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Error Messages Reference</h2>
        <div className="space-y-4">
          <div className="bg-gray-900 p-4 rounded-lg">
            <h3 className="font-medium text-yellow-400 mb-2">Context Errors</h3>
            <code className="text-sm text-gray-300 block">
              RadioItem must be used within RadioGroup.
              Did you forget to wrap your RadioItems in RadioGroup?
            </code>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg">
            <h3 className="font-medium text-yellow-400 mb-2">Context Hook Errors</h3>
            <code className="text-sm text-gray-300 block">
              useRadioGroupContext must be used within RadioGroup
            </code>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg">
            <h3 className="font-medium text-yellow-400 mb-2">Tabs Errors</h3>
            <code className="text-sm text-gray-300 block">
              useTabsContext must be used within Tabs
            </code>
          </div>
        </div>
      </section>
    </div>
  );
}
