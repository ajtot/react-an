import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AniCalendar } from '@/components/Calendar';

/**
 * AniCalendar is a date picker component following the Animalia Design System.
 * It reuses existing components (AniButton and AniSelect) for consistent styling and behavior.
 *
 * ## Features
 * - Month and year selection with dropdowns
 * - Previous/next month navigation
 * - Today and Clear action buttons
 * - Date selection with visual feedback
 * - Support for disabled dates and date ranges
 * - Keyboard navigation support
 * - ARIA-compliant accessibility
 * - Portuguese localization
 *
 * ## Reused Components
 * - **AniSelect**: For month and year dropdowns
 * - **AniButton**: For navigation arrows and action buttons (tertiary variant)
 * - **AniIcon**: For caret icons in navigation
 */
const meta = {
  title: 'Components/Ani Calendar',
  component: AniCalendar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    selectedDate: {
      control: 'date',
      description: 'Currently selected date',
    },
    locale: {
      control: 'select',
      options: ['pt'],
      description: 'Locale for month/day names',
    },
  },
} satisfies Meta<typeof AniCalendar>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default calendar showing the current month
 */
export const Default: Story = {
  args: {
    locale: 'pt',
  },
};

/**
 * Calendar with a selected date
 */
export const WithSelectedDate: Story = {
  render: () => {
    const [selectedDate, setSelectedDate] = useState<Date | null>(new Date(2022, 0, 5));

    return (
      <div className="flex flex-col gap-4">
        <AniCalendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />
        <div className="text-sm text-gray-600">
          Selected: {selectedDate ? selectedDate.toLocaleDateString('pt-BR') : 'None'}
        </div>
      </div>
    );
  },
};

/**
 * Interactive calendar with date selection
 */
export const Interactive: Story = {
  render: () => {
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);

    return (
      <div className="flex flex-col gap-4">
        <AniCalendar
          selectedDate={selectedDate}
          onDateSelect={(date) => {
            console.log('Date selected:', date);
            setSelectedDate(date);
          }}
          onMonthChange={(month, year) => {
            console.log('Month changed:', month, year);
          }}
        />
        <div className="text-sm text-gray-600">
          {selectedDate ? (
            <>
              <strong>Selected date:</strong> {selectedDate.toLocaleDateString('pt-BR')}
            </>
          ) : (
            <em>No date selected</em>
          )}
        </div>
      </div>
    );
  },
};

/**
 * Calendar with disabled dates
 */
export const WithDisabledDates: Story = {
  render: () => {
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const disabledDates = [
      new Date(2022, 0, 10),
      new Date(2022, 0, 15),
      new Date(2022, 0, 20),
      new Date(2022, 0, 25),
    ];

    return (
      <div className="flex flex-col gap-4">
        <AniCalendar
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
          disabledDates={disabledDates}
        />
        <div className="text-sm text-gray-600">
          <strong>Disabled dates:</strong> 10, 15, 20, 25 de Janeiro
        </div>
      </div>
    );
  },
};

/**
 * Calendar with min and max date boundaries
 */
export const WithMinMaxDates: Story = {
  render: () => {
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const minDate = new Date(2022, 0, 10); // Jan 10, 2022
    const maxDate = new Date(2022, 0, 20); // Jan 20, 2022

    return (
      <div className="flex flex-col gap-4">
        <AniCalendar
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
          minDate={minDate}
          maxDate={maxDate}
        />
        <div className="text-sm text-gray-600">
          <strong>Date range:</strong> 10 - 20 de Janeiro, 2022
        </div>
      </div>
    );
  },
};

/**
 * Calendar showing today's date highlighted
 */
export const ShowingToday: Story = {
  render: () => {
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const today = new Date();

    return (
      <div className="flex flex-col gap-4">
        <AniCalendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />
        <div className="text-sm text-gray-600">
          <strong>Today:</strong> {today.toLocaleDateString('pt-BR')}
          <br />
          Today's date is underlined in blue
        </div>
      </div>
    );
  },
};

/**
 * Calendar with different starting month
 */
export const DifferentMonth: Story = {
  render: () => {
    const [selectedDate, setSelectedDate] = useState<Date | null>(new Date(2023, 6, 15)); // July 15, 2023

    return (
      <div className="flex flex-col gap-4">
        <AniCalendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />
        <div className="text-sm text-gray-600">Calendar opens to July 2023</div>
      </div>
    );
  },
};

/**
 * Multiple calendars side by side
 */
export const MultipleCalendars: Story = {
  render: () => {
    const [startDate, setStartDate] = useState<Date | null>(new Date(2022, 0, 5));
    const [endDate, setEndDate] = useState<Date | null>(new Date(2022, 1, 15));

    return (
      <div className="flex flex-col gap-6">
        <div className="flex gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">Start Date</label>
            <AniCalendar
              selectedDate={startDate}
              onDateSelect={setStartDate}
              maxDate={endDate || undefined}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">End Date</label>
            <AniCalendar
              selectedDate={endDate}
              onDateSelect={setEndDate}
              minDate={startDate || undefined}
            />
          </div>
        </div>
        <div className="text-sm text-gray-600">
          <strong>Period:</strong>{' '}
          {startDate && endDate ? (
            <>
              {startDate.toLocaleDateString('pt-BR')} - {endDate.toLocaleDateString('pt-BR')}
            </>
          ) : (
            <em>Select start and end dates</em>
          )}
        </div>
      </div>
    );
  },
};

/**
 * Calendar demonstrating all button interactions
 */
export const ButtonInteractions: Story = {
  render: () => {
    const [selectedDate, setSelectedDate] = useState<Date | null>(new Date(2022, 0, 15));
    const [logs, setLogs] = useState<string[]>([]);

    const addLog = (message: string) => {
      setLogs((prev) => [message, ...prev].slice(0, 5));
    };

    return (
      <div className="flex flex-col gap-4">
        <AniCalendar
          selectedDate={selectedDate}
          onDateSelect={(date) => {
            setSelectedDate(date);
            addLog(`Date selected: ${date?.toLocaleDateString('pt-BR')}`);
          }}
          onMonthChange={(month, year) => {
            const monthNames = [
              'Janeiro',
              'Fevereiro',
              'Março',
              'Abril',
              'Maio',
              'Junho',
              'Julho',
              'Agosto',
              'Setembro',
              'Outubro',
              'Novembro',
              'Dezembro',
            ];
            addLog(`Month changed: ${monthNames[month]} ${year}`);
          }}
        />
        <div className="rounded bg-gray-50 p-3 font-mono text-xs">
          <div className="mb-2 font-semibold">Activity Log:</div>
          {logs.length === 0 ? (
            <div className="italic text-gray-400">No activity yet</div>
          ) : (
            logs.map((log, index) => (
              <div key={index} className="text-gray-700">
                {log}
              </div>
            ))
          )}
        </div>
      </div>
    );
  },
};

/**
 * Calendar in a compact view
 */
export const CompactView: Story = {
  render: () => {
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);

    return (
      <div className="max-w-md">
        <AniCalendar
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
          className="shadow-lg"
        />
      </div>
    );
  },
};
