"use client";

import { useState } from 'react';
import { Student, students } from '@/lib/student-data';
import StudentList from '@/components/student-list';
import ObservationPanel from '@/components/observation-panel';
import { Toaster } from '@/components/ui/toaster';

export type Observation = {
  id: string;
  date: Date;
  notes: string;
};

export default function Home() {
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [observations, setObservations] = useState<Record<string, Observation[]>>({});

  const handleSelectStudent = (studentId: string) => {
    setSelectedStudentId(studentId);
  };

  const handleAddObservation = (studentId: string, observation: Omit<Observation, 'id'>) => {
    const newObservation = { ...observation, id: new Date().toISOString() };
    setObservations(prev => ({
      ...prev,
      [studentId]: [...(prev[studentId] || []), newObservation].sort((a,b) => b.date.getTime() - a.date.getTime()),
    }));
  };

  const selectedStudent = students.find(s => s.id === selectedStudentId) || null;
  const studentObservations = selectedStudentId ? observations[selectedStudentId] || [] : [];

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background text-foreground">
      <StudentList
        students={students}
        selectedStudentId={selectedStudentId}
        onSelectStudent={handleSelectStudent}
      />
      <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
        <ObservationPanel
          student={selectedStudent}
          observations={studentObservations}
          addObservation={handleAddObservation}
        />
      </main>
    </div>
  );
}
