import type { Student } from '@/lib/student-data';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Users } from 'lucide-react';

type StudentListProps = {
  students: Student[];
  selectedStudentId: string | null;
  onSelectStudent: (studentId: string) => void;
};

export default function StudentList({ students, selectedStudentId, onSelectStudent }: StudentListProps) {
  return (
    <aside className="w-full md:w-72 h-auto md:h-screen flex flex-col border-b md:border-b-0 md:border-r bg-card shadow-md md:shadow-none">
      <div className="p-4 border-b">
        <h1 className="text-xl lg:text-2xl font-bold text-primary flex items-center gap-2">
          <Users className="w-6 h-6" />
          Student Observer
        </h1>
        <p className="text-sm text-muted-foreground">학생 관찰 일지</p>
      </div>
      <ScrollArea className="flex-1 max-h-48 md:max-h-full">
        <div className="p-2">
          <h2 className="px-2 py-1 text-xs font-semibold tracking-wider uppercase text-muted-foreground">학생 명단</h2>
          <ul className="space-y-1 mt-2">
            {students.map((student) => (
              <li key={student.id}>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start text-left h-auto py-2.5 px-3 transition-colors duration-150",
                    selectedStudentId === student.id
                      ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
                      : "hover:bg-accent/50"
                  )}
                  onClick={() => onSelectStudent(student.id)}
                >
                  <span className="font-mono text-muted-foreground mr-4 group-hover:text-accent-foreground">{student.id}</span>
                  <span className="font-semibold">{student.name}</span>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </ScrollArea>
    </aside>
  );
}
