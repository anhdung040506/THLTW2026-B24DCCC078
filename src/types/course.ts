export interface Course {
    id: number;
    name: string;
    instructor: string;
    students: number;
    status: "OPEN" | "CLOSED" | "PAUSED";
    description: string;
  }