
export type CourseCardStatus = "default" | "alert" | "loading";

export interface CourseCardProps {
  // Дані картки
  id: string;
  title: string;
  language: string;
  lessonsCompleted: number;
  lessonsTotal: number;
  weeklyGoal: number;

  // Стани компонента
  status?: CourseCardStatus;
  isDisabled?: boolean;
  showBadge?: boolean;

  // Події користувача
  onContinue?: (id: string) => void;
  onWeeklyGoalChange?: (goal: number) => void;
  onRemove?: (id: string) => void;
}
