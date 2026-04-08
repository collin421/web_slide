---
name: "Coral Design - Layout & Text Guide"
description: "슬라이드의 전체 레이아웃과 텍스트 타이포그래피 매핑 규칙"
---

# 1. 문서 레이아웃 구조 (Layout.jsx)

## 표지 및 단원 분리 페이지
`<Slide>` 안에 `Theme="dark"` 또는 Primary 배경을 주고 중앙 텍스트 배치를 합니다.

## 일반 페이지 구조
```jsx
<Slide>
  <SlideHeader title="{챕터 소제목}" badge="{페이지 번호 또는 태그}" />
  <SlideContent>
     <Grid cols={1}> // 2단일 경우 cols={2}
        {본문 내용}
     </Grid>
  </SlideContent>
</Slide>
```

# 2. 텍스트 및 콘텐츠 (Text.jsx)

*   **일반 텍스트**: 요소 없이 `<Typography variant="body">` 로 감쌉니다.
*   **주의/강조/에러 메시지**: 마크다운의 Blockquote(`>`) 등 강조가 필요한 내용은 `<Callout type="info|warning|error" title="...">` 로 변환하여 시각적으로 눈에 띄게 구현합니다.
