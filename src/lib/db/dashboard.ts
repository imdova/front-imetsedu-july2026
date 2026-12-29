/**
 * Dashboard seed: headline stats, a monthly sales series for the chart, and a
 * "needs attention" task list used by the drag-and-drop board on the dashboard.
 */

export interface DashboardTask {
  id: string;
  title: string;
  course: string;
  priority: "low" | "medium" | "high";
  assignee: string;
}

export type BoardColumnId = "backlog" | "in-review" | "ready";

export interface BoardColumn {
  id: BoardColumnId;
  title: string;
  taskIds: string[];
}

