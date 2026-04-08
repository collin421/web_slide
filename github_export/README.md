# 🌊 Coral Flat Web Slide System (GitHub 템플릿용)

본 레포지토리는 마크다운 기반의 텍스트를 고품질 인터랙티브 웹 슬라이드로 손쉽게 변환하기 위한 **최적화된 디자인 시스템(Coral Flat Theme)**과 **AI 프롬프트 가이드**를 포함하고 있습니다.

## 🚀 빠른 시작 (Quick Start)

본 레포지토리를 Clone 받으신 후, 아래의 명령어로 디자인 시스템을 테스트해볼 수 있습니다.

```bash
# 1. 패키지 설치
npm install

# 2. 로컬 서버 구동 (기본 포트 확인)
npm run dev
```

브라우저에서 `DesignSystemViewer.jsx` 가 렌더링되며, 사전에 만들어진 모든 시스템 컴포넌트(CodeBlock, FlowChart, Grid 등)를 시각적으로 확인할 수 있습니다.

---

## 🤖 AI 협업을 위한 토큰 최적화 설계

이 저장소는 단순히 리액트 라이브러리가 아니라, **생성형 AI(Cursor, Claude 등)와 협업하여 즉시 디자인을 뽑아내기 위해 '토큰 최적화(Token-Optimized)' 기반으로 설계**되었습니다.

`ai_skills/` 폴더 내의 가이드 문서들은 AI가 한꺼번에 모두 읽어 컨텍스트가 터지지 않게 세밀히 분할되어 있습니다.

### AI에게 지시하는 방법 (How to prompt AI)
프로젝트를 켜신 뒤 AI에게 **오직 아래의 문구만** 복사해서 명령하십시오:

> "현재 이 프로젝트의 디자인 시스템을 사용해야 해. 사용법을 파악하기 위해 제일 먼저 `ai_skills/00_SYSTEM_PROMPT.md` 파일을 읽고, 그 안에 있는 라우팅 지시사항을 따라줘."

이후 AI는 `00_SYSTEM_PROMPT.md`를 기점으로 레이아웃이 필요하면 `01_Layout.md`를, 차트가 필요하면 `04_Chart.md`를 **스스로 찾아 읽고 조립**합니다.

---

## 🎨 포함된 시스템 컴포넌트 (`src/system/components/`)
* **Layout.jsx**: 단원 구분 표지, 2단/3단 그리드
* **Text.jsx**: Callout 문구함 및 타이포그래피
* **Code.jsx**: Syntax Highlight가 적용된 터미널 뷰어
* **Diagrams.jsx**: Cloud Architecture & Flow Nodes
* **Charts.jsx**: 애니메이션 Recharts
