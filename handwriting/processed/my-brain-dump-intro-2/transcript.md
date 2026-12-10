<!-- source: handwriting/processed/my-brain-dump-intro-2/ -->

<!-- page 1 -->
12 / 9  작업 내역.

1. 블로그 초기 세팅 & 배포.

- AstroPaper 템플릿으로 저장소 생성 및 Github Pages에 배포.

  - 깃모지 설치 + 커밋 컨벤션 생성.
  - 문제: deploy.yml 이 npm ci를 쓰는데 저장소에는 pnpm-lock.yaml 만 있어서 배포 실패
    - → pnpm으로 설치하도록 수정.
  - 문제 : 배포된 사이트의 UI가 전부 깨졌음.
    - → 하위 경로의 base 설정이 없었음.

2. 손글씨 → 블로그 글 파이프라인 설계.
   : 손글씨 사진을 판독해서 md 블로그 글을 만드는 파이프라인.
   - 문제 : Pro 구독과 API 크레딧 결제가 따로라서 추가 비용이 듦.
     - → API 방식을 버리고 Claude Code 스킬을 활용.
       - 아무 파일명으로 올리면 폴더명과 파일명을 Claude 가 판단함.
       - 페이지 순서는 주제별로 다시 묶음.

3. 테스트 진행.

4. GitHub에 사진만 올리면 초안 PR이 생기게 자동화.
   : 매번 PC에서 실행하지 않고, GitHub에 사진만 올리면 Actions가 글 초안 PR을 만들게 하기
