# 프로젝트명: Sistina (시스티나)
> "학습의 지도를 그리다" - AI 기반 웹 개발 지식 테크트리 생성기

## 1. 개요
- **목표**: 사용자가 학습 주제를 입력하면 AI가 '1인 웹서비스 MVP 개발'에 필요한 지식(컴퓨팅 사고, 아키텍처, 스키마, 모듈, 예외처리 등)을 문명/스텔라리스 스타일의 테크트리로 자동 생성함.
- **컨셉**: 미켈란젤로의 시스티나 성당 천장화처럼, 흩어진 지식을 하나의 거대한 연결망으로 시각화.

## 2. 기술 스택 (MVP 최적화)
- **Frontend**: React.js, React Flow (노드 기반 시각화 엔진)
- **Styling**: Tailwind CSS (Dark Mode 권장 - 스텔라리스 스타일)
- **Data**: LocalStorage (초기 MVP용 로컬 저장소)
- **Intelligence**: OpenAI/Gemini API (테크트리 JSON 데이터 추출)

## 3. 핵심 모듈
- **Sistina Engine**: AI 응답을 React Flow의 노드와 에지로 변환하는 로직.
- **Progress Tracker**: 노드 클릭 시 '학습 완료' 처리 및 다음 기술 잠금 해제(Unlock) 시각화.
- **Minimap**: 거대한 지식 트리를 한눈에 파악하기 위한 네비게이션 도구.