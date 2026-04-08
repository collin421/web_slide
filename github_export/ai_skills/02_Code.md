---
name: "Coral Design - Code & Console Guide"
description: "개발용 소스코드 하이라이팅 및 터미널 콘솔 화면 구현 규칙"
---

# 코드 & 데이터 엔진 (Code.jsx)

본 디자인 시스템에서 코드와 명령어는 단조로운 텍스트가 아니라 실감나는 에디터 혹은 터미널 환경으로 구현되어야 합니다.

## 1. 개발 소스 코드 표시 (`<CodeBlock>`)
마크다운 형태의 단순 코드 블록(```)은 무조건 `<CodeBlock>` 컴포넌트로 매핑하여 구문 강조(Syntax Highlighting)를 활성화해야 합니다.

*   **컴포넌트 구조**: `<CodeBlock language="..." code="..." title="..."/>`
*   사용 예시: Python, SQL 등 코드 자체의 문법을 예쁘게 보여줄 때.

## 2. CLI/명령어 실행 화면 표시 (`<TerminalMonitor>`)
Bash, 쉘 명령어와 그 결과값(출력물)을 보여줄 때는 **실제 검은 터미널 콘솔창** 느낌을 살리기 위해 매핑합니다.

*   **컴포넌트 구조**: `<TerminalMonitor command="..." output="..." />`
*   사용 예시: 리눅스 명령어 실행, 터미널 로그 결과 출력 등.
