---
title: "트러블슈팅: pnpm 저장소에서 npm ci로 GitHub Pages 배포 실패"
author: 차주연
pubDatetime: 2026-12-10T14:35:00+09:00
slug: github-pages-npm-ci-failure
featured: false
draft: false
tags:
  - Troubleshooting
  - GitHubActions
  - pnpm
description: "deploy.yml이 npm ci를 쓰는데 저장소에는 pnpm-lock.yaml만 있어서 GitHub Pages 배포가 실패했고, pnpm으로 설치하도록 수정했다."
---

## 현상

GitHub Pages 배포가 실패했다.

<!-- 보강: Actions 로그의 실제 에러 메시지 -->

## 원인

deploy.yml이 `npm ci`를 쓰는데, 저장소에는 `pnpm-lock.yaml`만 있었다.

<!-- 보강: 로그의 어떤 부분을 보고 원인을 찾았는지 -->

## 해결

pnpm으로 설치하도록 deploy.yml을 수정했다.

<!-- 보강: 수정한 deploy.yml 부분 (before/after) -->
