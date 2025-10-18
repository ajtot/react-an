import { forwardRef, HTMLAttributes, useState, useEffect } from 'react';
import { cn } from '@/utils/cn';
import { AniButton } from '@/components/Button';
import { AniSelect } from '@/components/Select';

/**
 * Calendar day cell state variants
 */
export type CalendarDayState =
  | 'normal'
  | 'today'
  | 'nextMonth'
  | 'hover'
  | 'selected'
  | 'focus'
  | 'disabled'
  | 'interval';

/**
 * AniCalendar component props
 */
export interface AniCalendarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Currently selected date */
  selectedDate?: Date | null;
  /** Callback when a date is selected */
  onDateSelect?: (date: Date) => void;
  /** Callback when month/year changes */
  onMonthChange?: (month: number, year: number) => void;
  /** Minimum selectable date */
  minDate?: Date;
  /** Maximum selectable date */
  maxDate?: Date;
  /** Array of disabled dates */
  disabledDates?: Date[];
  /** Locale for month/day names (currently supports 'pt' - Portuguese) */
  locale?: string;
  /** Additional CSS class names */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Props for individual day cell
 */
interface CalendarDayProps {
  day: number;
  month: number;
  year: number;
  state: CalendarDayState;
  isSelected: boolean;
  isToday: boolean;
  isDisabled: boolean;
  onClick: () => void;
}

/**
 * Portuguese month names
 */
const MONTHS_PT = [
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

/**
 * Portuguese weekday abbreviations
 */
const WEEKDAYS_PT = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

/**
 * Individual day cell component
 */
const CalendarDay = ({
  day,
  state,
  isSelected,
  isToday,
  isDisabled,
  onClick,
}: CalendarDayProps) => {
  const dayClasses = cn(
    // Layout
    'flex items-center justify-center',
    'w-8 h-8 p-1',
    'rounded',
    // Typography
    'text-sm font-normal leading-[1.5]',
    // Base colors
    state === 'normal' && 'text-[var(--calendar-day-text)]',
    state === 'nextMonth' && 'text-[var(--calendar-day-text-next-month)]',
    isToday &&
      !isSelected &&
      'text-[var(--calendar-day-text-today)] font-semibold underline decoration-solid',
    // Selected state
    isSelected &&
      'bg-[var(--calendar-day-bg-selected)] text-[var(--calendar-day-text-selected)] rounded',
    // Hover state (only if not disabled and not selected)
    !isDisabled && !isSelected && 'hover:bg-[var(--calendar-day-bg-hover)] cursor-pointer',
    // Disabled state
    isDisabled && 'text-[var(--calendar-day-text-disabled)] cursor-not-allowed',
    // Transitions
    'transition-colors duration-200'
  );

  return (
    <button
      type="button"
      className={dayClasses}
      onClick={onClick}
      disabled={isDisabled}
      aria-label={`Day ${day}`}
      aria-selected={isSelected}
    >
      {day}
    </button>
  );
};

/**
 * Generate calendar grid for a given month/year
 */
const generateCalendarGrid = (
  month: number,
  year: number
): Array<{ day: number; month: number; year: number }> => {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startingDayOfWeek = firstDay.getDay(); // 0 = Sunday
  const daysInMonth = lastDay.getDate();

  const grid: Array<{ day: number; month: number; year: number }> = [];

  // Add days from previous month
  if (startingDayOfWeek > 0) {
    const prevMonth = month === 0 ? 11 : month - 1;
    const prevYear = month === 0 ? year - 1 : year;
    const prevMonthLastDay = new Date(prevYear, prevMonth + 1, 0).getDate();

    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      grid.push({ day: prevMonthLastDay - i, month: prevMonth, year: prevYear });
    }
  }

  // Add days from current month
  for (let day = 1; day <= daysInMonth; day++) {
    grid.push({ day, month, year });
  }

  // Add days from next month to complete the grid (35 cells = 5 weeks)
  const remainingCells = 35 - grid.length;
  const nextMonth = month === 11 ? 0 : month + 1;
  const nextYear = month === 11 ? year + 1 : year;

  for (let day = 1; day <= remainingCells; day++) {
    grid.push({ day, month: nextMonth, year: nextYear });
  }

  return grid;
};

/**
 * Check if two dates are the same day
 */
const isSameDay = (date1: Date, date2: Date): boolean => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
};

/**
 * AniCalendar component following Animalia Design System specifications
 *
 * @example
 * ```tsx
 * <AniCalendar
 *   selectedDate={new Date()}
 *   onDateSelect={(date) => console.log(date)}
 * />
 * ```
 */
export const AniCalendar = forwardRef<HTMLDivElement, AniCalendarProps>(
  (
    {
      selectedDate = null,
      onDateSelect,
      onMonthChange,
      minDate,
      maxDate,
      disabledDates = [],
      locale = 'pt',
      className,
      testId,
      ...props
    },
    ref
  ) => {
    const today = new Date();
    const [currentMonth, setCurrentMonth] = useState(selectedDate?.getMonth() ?? today.getMonth());
    const [currentYear, setCurrentYear] = useState(
      selectedDate?.getFullYear() ?? today.getFullYear()
    );

    // Generate month options
    const monthOptions = MONTHS_PT.map((month, index) => ({
      value: index.toString(),
      label: month,
    }));

    // Generate year options (current year ± 10 years)
    const yearOptions = Array.from({ length: 21 }, (_, i) => {
      const year = currentYear - 10 + i;
      return { value: year.toString(), label: year.toString() };
    });

    // Generate calendar grid
    const calendarGrid = generateCalendarGrid(currentMonth, currentYear);

    // Split grid into weeks
    const weeks: Array<Array<{ day: number; month: number; year: number }>> = [];
    for (let i = 0; i < calendarGrid.length; i += 7) {
      weeks.push(calendarGrid.slice(i, i + 7));
    }

    // Handle month change
    const handleMonthChange = (newMonth: string) => {
      const month = parseInt(newMonth);
      setCurrentMonth(month);
      onMonthChange?.(month, currentYear);
    };

    // Handle year change
    const handleYearChange = (newYear: string) => {
      const year = parseInt(newYear);
      setCurrentYear(year);
      onMonthChange?.(currentMonth, year);
    };

    // Navigate to previous month
    const handlePreviousMonth = () => {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
        onMonthChange?.(11, currentYear - 1);
      } else {
        setCurrentMonth(currentMonth - 1);
        onMonthChange?.(currentMonth - 1, currentYear);
      }
    };

    // Navigate to next month
    const handleNextMonth = () => {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
        onMonthChange?.(0, currentYear + 1);
      } else {
        setCurrentMonth(currentMonth + 1);
        onMonthChange?.(currentMonth + 1, currentYear);
      }
    };

    // Handle date selection
    const handleDateClick = (day: number, month: number, year: number) => {
      const date = new Date(year, month, day);

      // Check if date is disabled
      if (minDate && date < minDate) return;
      if (maxDate && date > maxDate) return;
      if (disabledDates.some((disabledDate) => isSameDay(disabledDate, date))) return;

      onDateSelect?.(date);
    };

    // Handle "Hoje" (Today) button
    const handleTodayClick = () => {
      setCurrentMonth(today.getMonth());
      setCurrentYear(today.getFullYear());
      onDateSelect?.(today);
      onMonthChange?.(today.getMonth(), today.getFullYear());
    };

    // Handle "Limpar" (Clear) button
    const handleClearClick = () => {
      onDateSelect?.(null as any);
    };

    // Check if a date is disabled
    const isDateDisabled = (day: number, month: number, year: number): boolean => {
      const date = new Date(year, month, day);
      if (minDate && date < minDate) return true;
      if (maxDate && date > maxDate) return true;
      return disabledDates.some((disabledDate) => isSameDay(disabledDate, date));
    };

    // Base calendar classes
    const calendarClasses = cn(
      // Container
      'bg-[var(--calendar-bg)] border border-[var(--calendar-border)] rounded',
      'p-4 flex flex-col gap-2',
      'w-fit',
      // Custom className
      className
    );

    return (
      <div ref={ref} className={calendarClasses} data-testid={testId} {...props}>
        {/* Header with month/year selects and navigation */}
        <div className="flex w-full items-center justify-between">
          <div className="flex gap-2">
            <AniSelect
              value={currentMonth.toString()}
              onChange={(e) => handleMonthChange(e.target.value)}
              options={monthOptions}
              className="max-w-30"
            />
            <AniSelect
              value={currentYear.toString()}
              onChange={(e) => handleYearChange(e.target.value)}
              options={yearOptions}
              className="max-w-20"
            />
          </div>

          <div className="flex gap-2">
            <AniButton
              variant="tertiary"
              iconOnly
              iconLeft="caret-left"
              showIconLeft
              onClick={handlePreviousMonth}
              aria-label="Previous month"
            />
            <AniButton
              variant="tertiary"
              iconOnly
              iconLeft="caret-right"
              showIconLeft
              onClick={handleNextMonth}
              aria-label="Next month"
            />
          </div>
        </div>

        {/* Calendar grid */}
        <div className="flex flex-col gap-4">
          {/* Weekday headers */}
          <div className="flex gap-6">
            {WEEKDAYS_PT.map((weekday) => (
              <div
                key={weekday}
                className="flex h-8 w-8 items-center justify-center p-1 text-sm font-semibold text-[var(--calendar-weekday-text)]"
              >
                {weekday}
              </div>
            ))}
          </div>

          {/* Day cells */}
          <div className="flex flex-col gap-2 px-1">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex gap-6">
                {week.map((cell, dayIndex) => {
                  const isCurrentMonth = cell.month === currentMonth;
                  const isSelectedDate = selectedDate
                    ? isSameDay(new Date(cell.year, cell.month, cell.day), selectedDate)
                    : false;
                  const isTodayDate = isSameDay(new Date(cell.year, cell.month, cell.day), today);
                  const isDisabled = isDateDisabled(cell.day, cell.month, cell.year);

                  const state: CalendarDayState = isCurrentMonth
                    ? isTodayDate
                      ? 'today'
                      : 'normal'
                    : 'nextMonth';

                  return (
                    <CalendarDay
                      key={`${cell.year}-${cell.month}-${cell.day}-${dayIndex}`}
                      day={cell.day}
                      month={cell.month}
                      year={cell.year}
                      state={state}
                      isSelected={isSelectedDate}
                      isToday={isTodayDate}
                      isDisabled={isDisabled}
                      onClick={() => handleDateClick(cell.day, cell.month, cell.year)}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Footer with action buttons */}
        <div className="flex w-full items-center justify-between">
          <AniButton variant="tertiary" onClick={handleClearClick}>
            Limpar
          </AniButton>
          <AniButton variant="tertiary" onClick={handleTodayClick}>
            Hoje
          </AniButton>
        </div>
      </div>
    );
  }
);

AniCalendar.displayName = 'AniCalendar';
