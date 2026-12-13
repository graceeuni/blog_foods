# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

개발 서버 실행법과 Astro 문서 링크는 `AGENTS.md`를 참고하세요.

## 프로젝트 개요

**한상노트**는 Astro 7로 만든 수익화 목적의 한식 블로그입니다. 정적 사이트이고, MDX·사이트맵·RSS 통합 기능을 씁니다. Node 22.23.4 이상이 필요합니다.

## 명령어

- 개발 서버: `astro dev --background` (`astro dev stop | status | logs`로 관리), 주소는 `localhost:4321`
- 빌드: `npm run build` (결과물은 `./dist/`)
- 빌드 결과 미리보기: `npm run preview`

테스트와 린터는 없습니다. 글을 추가한 뒤에는 `npm run build`가 통과하는지로 검증합니다. 원격 이미지도 빌드 중에 내려받기 때문에, 이미지 주소가 잘못되면 빌드가 실패합니다.

## 구조

- **콘텐츠 컬렉션** (`src/content.config.ts`): `src/content/blog/**/*.{md,mdx}`를 `blog` 컬렉션으로 불러옵니다. frontmatter 스키마는 아래와 같습니다.
  - `title`, `description`, `pubDate` (필수)
  - `updatedDate`, `heroImage`(로컬 이미지 경로 또는 원격 URL), `heroImageAlt`, `tags`(문자열 배열) (선택)
- **라우팅**: `src/pages/blog/[...slug].astro`가 글마다 `/blog/<파일명>/` 페이지를 만들고, `src/layouts/BlogPost.astro`로 감쌉니다. 홈(`src/pages/index.astro`)은 최근 글 6개를, `/blog`는 전체 글을 공통 컴포넌트 `src/components/PostList.astro`로 보여 줍니다. RSS 피드는 `src/pages/rss.xml.js`에서 만듭니다.
- **SEO**: 모든 페이지가 `src/components/BaseHead.astro`를 씁니다. 여기서 제목(`글 제목 | 한상노트`), description, canonical URL, Open Graph, 트위터 카드, JSON-LD(글 페이지는 `BlogPosting`, 그 밖의 페이지는 `WebSite`)를 출력합니다. 글의 `heroImage`와 `tags`는 og:image와 keywords/article:tag 메타 태그로 들어갑니다.
- **테마**: 흑백 미니멀 테마입니다. 색상 변수는 `src/styles/global.css`의 `:root`에 모여 있습니다. 폰트는 Google Fonts의 Noto Serif KR(제목, `--font-serif`)과 Noto Sans KR(본문, `--font-sans`)이며, `astro.config.mjs`의 `fonts` 설정에서 불러옵니다.
- **사이트 정보**: 사이트 이름과 설명은 `src/consts.ts`에 있습니다. `astro.config.mjs`의 `site` 값은 아직 임시 주소 `https://example.com`입니다. canonical URL, 사이트맵, RSS가 이 값을 쓰므로 배포 전에 실제 도메인으로 바꿔야 합니다.
- **원격 이미지**: `astro.config.mjs`의 `image.domains`에 `images.unsplash.com`이 허용되어 있어서, Unsplash 이미지도 빌드할 때 webp로 최적화됩니다.

## 블로그 글 작성 규칙

사용자가 **"새 글 작성"** 이라고만 말해도, 아래 규칙에 따라 되묻지 않고 바로 `.md` 글 하나를 완성해 `src/content/blog/`에 저장합니다.

### 1. 주제 선정

- 작성 전에 `src/content/blog/`에 있는 기존 글의 제목과 태그를 확인하고, **겹치지 않는 새 주제**를 고릅니다. 같은 음식을 다른 관점에서 다시 다루는 것도 피합니다.
- 검색 수요가 있는 한식 주제를 고릅니다. 예: 레시피(찌개, 반찬, 국, 면, 떡), 제철 식재료, 지역 향토음식, 명절·절기 음식, 한식 상식과 유래, 보관·손질법, 건강 정보 등.

### 2. SEO

- **핵심 키워드**를 하나 정하고 연관 키워드를 2~4개 둡니다.
- `title`: 핵심 키워드를 앞쪽에 넣고 30~40자 안팎으로 씁니다. 클릭하고 싶어지도록 쓰되 과장하지 않습니다.
- `description`: 80~150자로 씁니다. 핵심 키워드를 넣고, 글을 읽으면 무엇을 얻는지 요약합니다.
- 첫 문단 안에 핵심 키워드를 자연스럽게 넣습니다.
- 소제목은 `##`와 `###`로 구조화하고, 일부 소제목에는 키워드를 넣습니다. 본문에서는 `#`(h1)을 쓰지 않습니다. 제목은 레이아웃이 h1으로 출력합니다.
- 재료표, 비교표, 순서 목록 같은 표와 목록을 적절히 섞습니다.
- 글 끝 무렵에 **자주 묻는 질문(FAQ)** 섹션을 3~5개 넣습니다.
- 관련 기존 글이 있으면 `/blog/<파일명>/` 형식으로 내부 링크를 겁니다.
- 파일명은 **영문 소문자 하이픈 슬러그**로 짓습니다. 예: `kimchi-jjigae-recipe.md`. 이 파일명이 그대로 URL이 됩니다.

### 3. 분량

- 본문(frontmatter 제외)은 **공백 포함 5,000자 이상**이어야 합니다. 저장한 뒤 아래 명령으로 확인하고, 모자라면 내용을 보강합니다. 같은 말을 반복해서 늘리지 않고 정보를 더합니다.

  ```sh
  awk 'f>=2; /^---$/{f++}' src/content/blog/<파일명>.md | LC_ALL=en_US.UTF-8 wc -m
  ```

### 4. 말투

- 실제 블로거가 쓴 것처럼 자연스러운 **해요체**로 씁니다. 개인적인 경험담, 소소한 팁, 실패담을 섞어 생동감을 줍니다.
- 다음과 같은 AI 같은 표현은 피합니다: "~에 대해 알아보겠습니다", "결론적으로", "다양한", "중요한 역할을 합니다", "~라고 할 수 있습니다", 모든 문단을 똑같은 틀로 시작하기, 기계적인 요약 반복, 과한 이모지.
- 문장 길이에 변화를 주고, 짧은 문장도 섞습니다.
- 사실 정보(유래, 영양, 수치)는 정확하게 쓰고, 확실하지 않은 내용은 단정하지 않습니다.

### 5. 사진 (Unsplash)

- 글의 음식과 관련된 사진을 **Unsplash에서 검색해** 넣습니다. `heroImage`와 별도로 **본문 중간에도 1장 이상 꼭** 넣습니다.
- 사진 찾는 방법:
  1. WebSearch로 `unsplash <음식 영문명>`을 검색합니다(`allowed_domains: ["unsplash.com"]`).
  2. 사진 페이지(`https://unsplash.com/photos/<id>`)를 web-fetch로 열어 `https://images.unsplash.com/photo-...` 원본 주소, 작가 이름, 사진 설명을 확인합니다. unsplash.com은 curl 접근을 차단합니다.
  3. 사진 설명이나 태그가 **글의 음식과 정말 맞는지** 확인한 뒤에 씁니다.
- 주소 형식: `https://images.unsplash.com/photo-XXXX?w=1600&q=80&auto=format&fit=crop` (본문 사진은 `w=1200`도 괜찮습니다)
- 본문 삽입 형식: alt 텍스트에 키워드를 넣고, 바로 다음 줄에 출처를 기울임체로 적습니다.

  ```md
  ![잘 끓인 김치찌개 한 냄비](https://images.unsplash.com/photo-XXXX?w=1200&q=80&auto=format&fit=crop)
  *사진: 작가이름 / Unsplash*
  ```

### 6. frontmatter 템플릿

```md
---
title: '핵심 키워드가 들어간 제목'
description: '80~150자 요약'
pubDate: 'YYYY-MM-DD'   # 작성 당일 날짜
heroImage: 'https://images.unsplash.com/photo-XXXX?w=1600&q=80&auto=format&fit=crop'
heroImageAlt: '대표 사진 설명 (키워드 포함)'
tags: ['핵심키워드', '연관키워드1', '연관키워드2']
---
```

### 7. 마무리 확인

1. 글자 수가 5,000자 이상인지 확인합니다.
2. 본문에 사진이 1장 이상 있는지 확인합니다.
3. `npm run build`가 통과하는지 확인합니다. 이미지 주소가 잘못되면 여기서 실패합니다.
4. 사용자에게 제목, 파일 경로, 핵심 키워드, 글자 수를 짧게 보고합니다.
