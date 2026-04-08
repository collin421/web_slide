---
name: "Coral Design - Diagrams Guide"
description: "흐름도 및 아키텍처 다이어그램 시각화 규칙"
---

# 구조도 및 시각화 (Diagrams.jsx)

강의나 발표 내의 아키텍처, 데이터 흐름은 단조로운 텍스트 형태가 아닌 최적화된 다이어그램 컴포넌트로 시각적으로 표현해야 합니다.

## 1. 데이터 파이프라인 흐름도 (`<FlowChart>`)
어떤 데이터가 어떤 순서로 처리되는지(예: Data Lake -> Spark -> Data Warehouse) 등의 단계별 정보는 `<FlowChart>` 배열로 처리합니다.

*   **컴포넌트 구조**: `<FlowChart nodes={[ {id: 1, label: "데이터 호수", type: "storage"}, {id: 2, label: "변환", type: "compute"} ]} />`

## 2. 클라우드 아키텍처 박스 (`<ArchitectureBlock>`)
AWS, GCP 등 스택 정보나 서버 구성을 입체감 있는 블럭 형태로 조립합니다.

*   **컴포넌트 구조**: `<ArchitectureBlock>` 컨테이너를 사용하여 복잡한 인프라 구조를 가독성 좋게 표현합니다.
