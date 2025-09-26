
"use client";

import { useState, useEffect, useCallback } from 'react';
import { Student, students } from '@/lib/student-data';
import StudentList from '@/components/student-list';
import ObservationPanel from '@/components/observation-panel';
import { db } from '@/lib/firebase';
import { collection, addDoc, query, where, getDocs, Timestamp, orderBy, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export type Observation = {
  id: string;
  date: Date;
  notes: string;
};

export default function Home() {
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [observations, setObservations] = useState<Observation[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const fetchObservations = useCallback(async (studentId: string) => {
    if (!studentId) return;
    setLoading(true);
    try {
      const q = query(
        collection(db, "observations"),
        where("studentId", "==", studentId),
        orderBy("date", "desc")
      );
      const querySnapshot = await getDocs(q);
      const fetchedObservations: Observation[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        fetchedObservations.push({
          id: doc.id,
          notes: data.notes,
          date: (data.date as Timestamp).toDate(),
        });
      });
      setObservations(fetchedObservations);
    } catch (error) {
      console.error("Error fetching observations: ", error);
      toast({
        variant: "destructive",
        title: "오류 발생",
        description: "관찰 기록을 불러오는 중 문제가 발생했습니다.",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    if (selectedStudentId) {
      fetchObservations(selectedStudentId);
    } else {
      setObservations([]);
    }
  }, [selectedStudentId, fetchObservations]);

  const handleSelectStudent = (studentId: string) => {
    setSelectedStudentId(studentId);
  };

  const handleAddObservation = async (studentId: string, observation: Omit<Observation, 'id' | 'date'> & { date: Date }) => {
    try {
      await addDoc(collection(db, "observations"), {
        studentId: studentId,
        notes: observation.notes,
        date: Timestamp.fromDate(observation.date),
        createdAt: serverTimestamp(),
      });
      // Refetch observations to show the new one
      fetchObservations(studentId);
    } catch (error) {
      console.error("Error adding observation: ", error);
      toast({
        variant: "destructive",
        title: "저장 실패",
        description: "관찰 기록을 저장하는 중 문제가 발생했습니다.",
      });
    }
  };

  const selectedStudent = students.find(s => s.id === selectedStudentId) || null;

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
          observations={observations}
          addObservation={handleAddObservation}
          loading={loading}
        />
      </main>
    </div>
  );
}
