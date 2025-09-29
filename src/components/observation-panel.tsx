
"use client";

import type { Student } from '@/lib/student-data';
import type { Observation } from '@/app/page';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { CalendarIcon, NotebookPen, User, BookOpen, LoaderCircle, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from './ui/skeleton';

type ObservationPanelProps = {
  student: Student | null;
  observations: Observation[];
  addObservation: (studentId: string, observation: { notes: string; date: Date }) => Promise<void>;
  loading: boolean;
  onSummarize: () => void;
  summary: string | null;
  summaryLoading: boolean;
};

const observationSchema = z.object({
  date: z.date({
    required_error: "날짜를 선택해주세요.",
  }),
  notes: z.string().min(1, "관찰 내용을 입력해주세요.").max(2000, "내용은 2000자를 넘을 수 없습니다."),
});

export default function ObservationPanel({ student, observations, addObservation, loading, onSummarize, summary, summaryLoading }: ObservationPanelProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof observationSchema>>({
    resolver: zodResolver(observationSchema),
    defaultValues: {
      notes: '',
      date: new Date(),
    },
  });
  
  const {formState: { isSubmitting }} = form;

  async function onSubmit(values: z.infer<typeof observationSchema>) {
    if (!student) return;
    await addObservation(student.id, values);
    toast({
        title: "✅ 저장 완료",
        description: `${student.name} 학생의 관찰 내용이 Firestore에 저장되었습니다.`,
    });
    form.reset({ notes: '', date: new Date() });
  }

  if (!student) {
    return (
      <div className="flex items-center justify-center h-full rounded-lg border-2 border-dashed bg-card">
        <div className="text-center">
          <User className="mx-auto h-12 w-12 text-muted-foreground" />
          <h2 className="mt-4 text-xl font-semibold">학생을 선택해주세요</h2>
          <p className="mt-1 text-muted-foreground">왼쪽 목록에서 학생을 선택하여 관찰 내용을 보거나 추가하세요.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 h-full items-start">
      <div className="space-y-6">
        <Card className="flex flex-col border-primary/20 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <NotebookPen className="w-6 h-6" />
              관찰 내용 추가
            </CardTitle>
            <CardDescription>
              <span className="font-bold">{student.name}</span> ({student.id}) 학생의 관찰 내용을 기록하세요.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>관찰 일자</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP", { locale: ko })
                              ) : (
                                <span>날짜 선택</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date > new Date() || date < new Date("2020-01-01")
                            }
                            initialFocus
                            locale={ko}
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>관찰 내용</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="특이사항이나 상담 내용을 기록하세요..."
                          className="resize-none h-40"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                  {isSubmitting && <LoaderCircle className="animate-spin mr-2" />}
                  {isSubmitting ? '저장 중...' : '저장하기'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        {(summary || summaryLoading) && (
          <Card className="shadow-lg animate-in fade-in-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-accent">
                <Sparkles className="w-6 h-6" />
                AI 종합 분석
              </CardTitle>
            </CardHeader>
            <CardContent>
              {summaryLoading ? (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              ) : (
                <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">{summary}</p>
              )}
            </CardContent>
          </Card>
        )}
      </div>
      
      <Card className="flex flex-col h-full max-h-[calc(100vh-4rem)] shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
             <div className="flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-accent" />
                관찰 기록
             </div>
          </CardTitle>
          <CardDescription><span className="font-bold">{student.name}</span> 학생의 전체 기록입니다.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 p-0 overflow-hidden">
            <ScrollArea className="h-full">
                <div className="p-6 pt-0">
                    {loading ? (
                       <div className="space-y-4">
                        {[...Array(3)].map((_, i) => (
                           <div key={i} className="p-4 rounded-lg border bg-background">
                              <Skeleton className="h-4 w-1/3 mb-3" />
                              <Skeleton className="h-4 w-full" />
                              <Skeleton className="h-4 w-full mt-2" />
                           </div>
                        ))}
                       </div>
                    ) : observations.length > 0 ? (
                        <div className="space-y-4">
                            {observations.map((obs) => (
                                <div key={obs.id} className="p-4 rounded-lg border bg-background hover:border-primary/50 transition-colors">
                                    <p className="text-sm font-semibold text-primary">{format(obs.date, "yyyy년 M월 d일 EEEE", { locale: ko })}</p>
                                    <p className="mt-2 text-sm text-foreground whitespace-pre-wrap leading-relaxed">{obs.notes}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full py-16">
                            <BookOpen className="w-10 h-10 mb-4" />
                            <p className="font-semibold">기록이 없습니다.</p>
                            <p className="text-sm mt-1">이 학생의 첫 관찰 내용을 추가해보세요.</p>
                        </div>
                    )}
                </div>
            </ScrollArea>
        </CardContent>
        <CardFooter className="border-t pt-6">
            <Button onClick={onSummarize} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" disabled={summaryLoading || observations.length === 0}>
                {summaryLoading ? <LoaderCircle className="animate-spin mr-2" /> : <Sparkles className="mr-2" />}
                {summaryLoading ? 'AI 분석 중...' : 'AI 종합 분석 실행'}
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
