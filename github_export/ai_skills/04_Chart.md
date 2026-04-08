---
name: "Coral Design - Chart & Data Guide"
description: "기본적인 표(DataGrid) 및 그래프(Charts) 시각화 규칙"
---

# 표와 차트 렌더링 (Charts.jsx & Data.jsx)

단순한 데이터 통계나 비교치를 화려하게 시각화합니다.

## 1. 데이터 표 (`<DataGrid>`)
단순한 텍스트 기반 Markdown 표를 전문적인 대시보드 형태의 로우/그리드로 매핑합니다.
*   **컴포넌트 구조**: `<DataGrid columns={['항목', '수치']} data={[ {항목: 'A', 수치: 10} ]} />`

## 2. 그래프 차트 (`<InteractiveChart>` / `Charts.jsx`)
애니메이션이 탑재된 `recharts` 기반의 선형(Line), 막대(Bar), 영역(Area) 차트로 변환합니다.
수동으로 SVG를 그릴 필요 없이 데이터 Array와 차트 Type만 넘겨주면 됩니다.
