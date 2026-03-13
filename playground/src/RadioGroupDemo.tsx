import { useState } from 'react';
import { createTypedRadioGroup, RadioGroupProps, RadioItemProps } from '../../src/index';

// ============================================================================
// Demo 1: String Enum (Status)
// ============================================================================

type Status = 'draft' | 'published' | 'archived';
const StatusRadio = createTypedRadioGroup<Status>();

// ============================================================================
// Demo 2: Number Enum (Priority)
// ============================================================================

type Priority = 1 | 2 | 3 | 4 | 5;
const PriorityRadio = createTypedRadioGroup<Priority>();

// ============================================================================
// Demo 3: Boolean Toggle
// ============================================================================

type BooleanOption = true | false;
const BooleanRadio = createTypedRadioGroup<BooleanOption>();

// ============================================================================
// Demo 4: Union Types (Mixed)
// ============================================================================

type MixedValue = 'small' | 'medium' | 'large' | 10 | 20 | 30;
const MixedRadio = createTypedRadioGroup<MixedValue>();

// ============================================================================
// Demo 5: Object Keys (Theme)
// ============================================================================

type ThemeMode = 'light' | 'dark' | 'system';
const ThemeRadio = createTypedRadioGroup<ThemeMode>();

// ============================================================================
// Styled Components (using Radix UI props)
// ============================================================================

const StyledRadioGroup: React.FC<RadioGroupProps<Status>> = (props) => (
  <StatusRadio.RadioGroup
    {...props}
    className={`flex flex-col gap-3 ${props.className || ''}`}
  />
);

const StyledRadioItem: React.FC<RadioItemProps<Status> & { children: React.ReactNode }> = ({
  children,
  ...props
}) => (
  <StatusRadio.RadioItem
    {...props}
    className="flex items-center gap-3 p-3 rounded-lg border border-gray-700 hover:bg-gray-800 data-[state=checked]:border-blue-500 data-[state=checked]:bg-gray-800 transition-all cursor-pointer"
  >
    <StatusRadio.RadioIndicator className="w-5 h-5 rounded-full border-2 border-gray-500 data-[state=checked]:border-blue-500 flex items-center justify-center">
      <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
    </StatusRadio.RadioIndicator>
    <StatusRadio.RadioLabel className="cursor-pointer">{children}</StatusRadio.RadioLabel>
  </StatusRadio.RadioItem>
);

const StyledRadioGroupNumber: React.FC<RadioGroupProps<Priority>> = (props) => (
  <PriorityRadio.RadioGroup
    {...props}
    className={`flex gap-2 ${props.className || ''}`}
  />
);

const StyledRadioItemNumber: React.FC<RadioItemProps<Priority>> = (props) => (
  <PriorityRadio.RadioItem
    {...props}
    className="w-12 h-12 rounded-lg border-2 border-gray-700 data-[state=checked]:border-blue-500 data-[state=checked]:bg-blue-500/20 flex items-center justify-center font-bold hover:bg-gray-800 transition-all cursor-pointer"
  />
);

export default function RadioGroupDemo() {
  const [status, setStatus] = useState<Status>('draft');
  const [priority, setPriority] = useState<Priority>(3);
  const [boolValue, setBoolValue] = useState<BooleanOption>(true);
  const [mixedValue, setMixedValue] = useState<MixedValue>('medium');
  const [theme, setTheme] = useState<ThemeMode>('system');

  return (
    <div className="space-y-8">
      <section>
        <h3 className="text-xl font-semibold mb-4">RadioGroup with String Enum</h3>
        <p className="text-gray-400 mb-4">
          Status type: <code className="text-blue-400">&apos;draft&apos; | &apos;published&apos; | &apos;archived&apos;</code>
        </p>
        <StyledRadioGroup value={status} onValueChange={setStatus}>
          <StyledRadioItem value="draft">Draft</StyledRadioItem>
          <StyledRadioItem value="published">Published</StyledRadioItem>
          <StyledRadioItem value="archived">Archived</StyledRadioItem>
        </StyledRadioGroup>
        <p className="mt-2 text-sm text-gray-500">Current selection: {status}</p>
      </section>

      <section>
        <h3 className="text-xl font-semibold mb-4">RadioGroup with Number Enum</h3>
        <p className="text-gray-400 mb-4">
          Priority type: <code className="text-blue-400">1 | 2 | 3 | 4 | 5</code>
        </p>
        <StyledRadioGroupNumber value={priority} onValueChange={setPriority}>
          {([1, 2, 3, 4, 5] as const).map((num) => (
            <StyledRadioItemNumber key={num} value={num as Priority}>
              {num}
            </StyledRadioItemNumber>
          ))}
        </StyledRadioGroupNumber>
        <p className="mt-2 text-sm text-gray-500">Current selection: {priority}</p>
      </section>

      <section>
        <h3 className="text-xl font-semibold mb-4">RadioGroup with Boolean</h3>
        <p className="text-gray-400 mb-4">
          Boolean type: <code className="text-blue-400">{'true | false'}</code>
        </p>
        <BooleanRadio.RadioGroup value={boolValue} onValueChange={setBoolValue}>
          <div className="flex gap-4">
            <BooleanRadio.RadioItem
              value={true}
              className="flex items-center gap-2 px-4 py-2 rounded border border-gray-700 data-[state=checked]:border-green-500"
            >
              <BooleanRadio.RadioIndicator className="w-4 h-4 rounded-full bg-green-500" />
              True
            </BooleanRadio.RadioItem>
            <BooleanRadio.RadioItem
              value={false}
              className="flex items-center gap-2 px-4 py-2 rounded border border-gray-700 data-[state=checked]:border-red-500"
            >
              <BooleanRadio.RadioIndicator className="w-4 h-4 rounded-full bg-red-500" />
              False
            </BooleanRadio.RadioItem>
          </div>
        </BooleanRadio.RadioGroup>
        <p className="mt-2 text-sm text-gray-500">Current selection: {String(boolValue)}</p>
      </section>

      <section>
        <h3 className="text-xl font-semibold mb-4">RadioGroup with Union Types</h3>
        <p className="text-gray-400 mb-4">
          Mixed type: <code className="text-blue-400">{'small | medium | large | 10 | 20 | 30'}</code>
        </p>
        <MixedRadio.RadioGroup value={mixedValue} onValueChange={setMixedValue}>
          <div className="flex flex-wrap gap-3">
            <MixedRadio.RadioItem
              value="small"
              className="px-4 py-2 rounded border border-gray-700 data-[state=checked]:border-blue-500"
            >
              Small
            </MixedRadio.RadioItem>
            <MixedRadio.RadioItem
              value="medium"
              className="px-4 py-2 rounded border border-gray-700 data-[state=checked]:border-blue-500"
            >
              Medium
            </MixedRadio.RadioItem>
            <MixedRadio.RadioItem
              value="large"
              className="px-4 py-2 rounded border border-gray-700 data-[state=checked]:border-blue-500"
            >
              Large
            </MixedRadio.RadioItem>
            <MixedRadio.RadioItem
              value={10}
              className="px-4 py-2 rounded border border-gray-700 data-[state=checked]:border-blue-500"
            >
              10
            </MixedRadio.RadioItem>
            <MixedRadio.RadioItem
              value={20}
              className="px-4 py-2 rounded border border-gray-700 data-[state=checked]:border-blue-500"
            >
              20
            </MixedRadio.RadioItem>
            <MixedRadio.RadioItem
              value={30}
              className="px-4 py-2 rounded border border-gray-700 data-[state=checked]:border-blue-500"
            >
              30
            </MixedRadio.RadioItem>
          </div>
        </MixedRadio.RadioGroup>
        <p className="mt-2 text-sm text-gray-500">Current selection: {String(mixedValue)}</p>
      </section>

      <section>
        <h3 className="text-xl font-semibold mb-4">RadioGroup for Theme Selection</h3>
        <ThemeRadio.RadioGroup value={theme} onValueChange={setTheme}>
          <div className="flex gap-4">
            <ThemeRadio.RadioItem
              value="light"
              className="flex items-center gap-2 px-4 py-2 rounded border border-gray-700 data-[state=checked]:border-yellow-500"
            >
              <span>☀️</span> Light
            </ThemeRadio.RadioItem>
            <ThemeRadio.RadioItem
              value="dark"
              className="flex items-center gap-2 px-4 py-2 rounded border border-gray-700 data-[state=checked]:border-indigo-500"
            >
              <span>🌙</span> Dark
            </ThemeRadio.RadioItem>
            <ThemeRadio.RadioItem
              value="system"
              className="flex items-center gap-2 px-4 py-2 rounded border border-gray-700 data-[state=checked]:border-purple-500"
            >
              <span>💻</span> System
            </ThemeRadio.RadioItem>
          </div>
        </ThemeRadio.RadioGroup>
        <p className="mt-2 text-sm text-gray-500">Current selection: {theme}</p>
      </section>
    </div>
  );
}
