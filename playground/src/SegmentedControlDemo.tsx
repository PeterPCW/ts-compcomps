import { useState } from 'react';
import { createTypedSegmentedControl } from '../../src/index';

const ViewMode = createTypedSegmentedControl<'list' | 'grid' | 'compact'>();

export default function SegmentedControlDemo() {
  const [viewMode, setViewMode] = useState<'list' | 'grid' | 'compact'>('list');

  return (
    <div className="bg-gray-800 rounded-xl p-6">
      <h3 className="text-lg font-medium mb-4">Segmented Control - View Modes</h3>
      
      <p className="text-gray-400 mb-6">
        Type-safe segmented control that only accepts the defined union type.
        Try changing <code>'list'</code> to <code>'invalid'</code> in the code - TypeScript will error!
      </p>

      <div className="space-y-6">
        {/* Basic Example */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Display Mode
          </label>
          <ViewMode.SegmentedControl
            value={viewMode}
            onValueChange={(val) => setViewMode(val)}
            className="flex bg-gray-900 rounded-lg p-1"
          >
            <ViewMode.SegmentedControlItem
              value="list"
              className="px-4 py-2 rounded-md text-sm font-medium transition-all
                data-[state=on]:bg-blue-600 data-[state=on]:text-white
                data-[state=off]:text-gray-400 data-[state=off]:hover:text-gray-200
                data-[disabled]:opacity-50"
            >
              List
            </ViewMode.SegmentedControlItem>
            <ViewMode.SegmentedControlItem
              value="grid"
              className="px-4 py-2 rounded-md text-sm font-medium transition-all
                data-[state=on]:bg-blue-600 data-[state=on]:text-white
                data-[state=off]:text-gray-400 data-[state=off]:hover:text-gray-200
                data-[disabled]:opacity-50"
            >
              Grid
            </ViewMode.SegmentedControlItem>
            <ViewMode.SegmentedControlItem
              value="compact"
              className="px-4 py-2 rounded-md text-sm font-medium transition-all
                data-[state=on]:bg-blue-600 data-[state=on]:text-white
                data-[state=off]:text-gray-400 data-[state=off]:hover:text-gray-200
                data-[disabled]:opacity-50"
            >
              Compact
            </ViewMode.SegmentedControlItem>
          </ViewMode.SegmentedControl>
        </div>

        {/* Value Display */}
        <div className="bg-gray-900 rounded-lg p-4">
          <p className="text-sm text-gray-400">Selected value:</p>
          <p className="text-lg font-mono text-blue-400">
            {JSON.stringify(viewMode)}
          </p>
        </div>

        {/* With Icons */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            View As
          </label>
          <ViewMode.SegmentedControl
            defaultValue="grid"
            className="flex bg-gray-900 rounded-lg p-1"
          >
            <ViewMode.SegmentedControlItem
              value="grid"
              className="flex-1 px-3 py-2 rounded text-sm transition-all
                data-[state=on]:bg-emerald-600 data-[state=on]:text-white
                data-[state=off]:text-gray-400 data-[state=off]:hover:text-gray-200"
            >
              Grid
            </ViewMode.SegmentedControlItem>
            <ViewMode.SegmentedControlItem
              value="list"
              className="flex-1 px-3 py-2 rounded text-sm transition-all
                data-[state=on]:bg-emerald-600 data-[state=on]:text-white
                data-[state=off]:text-gray-400 data-[state=off]:hover:text-gray-200"
            >
              List
            </ViewMode.SegmentedControlItem>
            <ViewMode.SegmentedControlItem
              value="compact"
              className="flex-1 px-3 py-2 rounded text-sm transition-all
                data-[state=on]:bg-emerald-600 data-[state=on]:text-white
                data-[state=off]:text-gray-400 data-[state=off]:hover:text-gray-200"
            >
              Compact
            </ViewMode.SegmentedControlItem>
          </ViewMode.SegmentedControl>
        </div>
      </div>
    </div>
  );
}
