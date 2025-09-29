# Student Observer (학생 관찰 일지)

이 프로젝트는 Next.js, Firebase, Genkit AI를 사용하여 구축된 학생 관찰 일지 애플리케이션입니다. 교사가 학생들의 행동, 학습 태도 등을 기록하고, AI를 통해 기록된 내용을 종합적으로 분석 및 요약할 수 있는 기능을 제공합니다.

## ✨ 주요 기능

- **학생 목록 관리**: 전체 학생 명단을 확인하고 특정 학생을 선택할 수 있습니다.
- **관찰 내용 기록**: 날짜별로 학생의 관찰 내용을 텍스트로 기록하고 Firestore에 저장합니다.
- **기록 조회**: 특정 학생의 모든 관찰 기록을 시간순으로 조회할 수 있습니다.
- **AI 종합 분석**: 저장된 관찰 기록들을 Genkit(Gemini)을 사용하여 분석하고, 학생의 전반적인 경향, 긍정적인 점, 지원이 필요한 점 등을 요약하여 제공합니다.

## 🛠️ 사용된 기술 스택

- **프레임워크**: Next.js (App Router)
- **UI**: React, Tailwind CSS, shadcn/ui
- **데이터베이스**: Google Firestore
- **AI**: Google Genkit (Gemini)
- **언어**: TypeScript

이 프로젝트는 Firebase Studio 환경에서 개발되었습니다.# classobserver
