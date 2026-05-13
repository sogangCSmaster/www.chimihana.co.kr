# www.chimihana.co.kr

취미하나 (chimihana) 공식 홈페이지의 **정적 사이트 버전**.
원래 AWS EC2에서 동적으로 운영되던 사이트를 GitHub Pages로 이전하여 서버 비용을 절감했습니다.

## 운영 정보

- **도메인**: https://www.chimihana.co.kr/
- **호스팅**: GitHub Pages (이 레포의 `main` 브랜치 루트)
- **연락처**: 010-4495-1302 · hana_625@naver.com
- **주소**: 송파구 방이동 51-11 대종빌딩 10층 1006호
- **운영시간**: 매일 10:30 - 19:00

## 레포 구조

```
.
├── CNAME              # 커스텀 도메인 설정 (www.chimihana.co.kr)
├── .nojekyll          # Jekyll 처리 비활성화 (정적 HTML 그대로 서빙)
├── 404.html           # 한국어 커스텀 404 페이지
├── robots.txt
├── sitemap.xml
├── index.html         # PC 홈
├── intro/index.html   # 회사 소개 등 PC 페이지들
├── b2b/index.html     # 사업 문의 (Google Form iframe placeholder)
├── b2c/index.html     # 개인 신청 (Google Form iframe placeholder)
├── news/list/, news/read/{1,3,4,7,8,9}/
├── review/list/
├── m/                 # 모바일 미러 (동일 페이지 트리)
│   ├── index.html
│   └── …
├── css/, js/, fonts/, images/   # 정적 자산
└── _raw/              # 원본 다운로드 (참고용, 배포에서 제외 가능)
```

## PC ↔ 모바일 분기

각 HTML `<head>` 최상단에 인라인 `device-redirect` 스크립트가 삽입돼 있어, User-Agent에 따라 자동으로 PC/모바일 트리로 리디렉션됩니다.

- 모바일 UA가 `/intro` 접속 → `/m/intro/`로 이동
- PC UA가 `/m/intro/` 접속 → `/intro/`로 이동
- 강제 토글:
  - `?nomo=1` → PC 강제 (localStorage 저장)
  - `?mo=1` → 모바일 강제 (localStorage 저장)

SEO를 위해 PC 페이지에는 `<link rel="alternate" media="only screen and (max-width:640px)">`, 모바일 페이지에는 PC 페어를 가리키는 `<link rel="canonical">`이 설정돼 있습니다.

## Google Form 연결 (운영자 작업)

`b2b/`와 `b2c/` (PC와 `/m/` 모바일 각 2개씩 총 4개 파일)에 폼이 들어있던 자리는 Google Form iframe placeholder로 교체돼 있습니다.

1. Google Form 두 개 생성
   - **b2b (사업 문의)**: 회사/기관명, 담당자, 부서, 직급, 연락처(전화 11자리), E-mail, 문의내용(장문)
   - **b2c (개인 신청)**: 작성자, 연락처, E-mail, 연령대(20대/30대/40대/50대/60대 이상), 신청 프로그램(드롭다운: 심리상담/심리검사/심리미술치료/컬러테라피/아로마테라피/솝앤밤/캘리그라피/핸드메이드DIY/이벤트프로그램), 문의내용
2. 폼 응답 알림을 `hana_625@naver.com`로 받도록 설정 권장
3. Google Form 화면 우측 상단 "보내기" → "< >" 임베드 탭에서 src URL 복사
4. 다음 4개 파일에서 `REPLACE_B2B_FORM_ID` / `REPLACE_B2C_FORM_ID` 부분을 실제 폼 ID로 교체:
   - `b2b/index.html`
   - `b2c/index.html`
   - `m/b2b/index.html`
   - `m/b2c/index.html`
5. 커밋 후 푸시

```bash
# 예시 (PC b2b만)
sed -i.bak 's|REPLACE_B2B_FORM_ID|1FAIpQLSe-XXXXXXXXXXXXXXXXX|g' b2b/index.html m/b2b/index.html
sed -i.bak 's|REPLACE_B2C_FORM_ID|1FAIpQLSe-YYYYYYYYYYYYYYYYY|g' b2c/index.html m/b2c/index.html
rm -f b2b/index.html.bak b2c/index.html.bak m/b2b/index.html.bak m/b2c/index.html.bak
git add b2b b2c m/b2b m/b2c
git commit -m "feat: wire google form URLs"
git push
```

## 로컬 미리보기

```bash
python3 -m http.server 8000
# http://localhost:8000/
# 모바일 검증: Chrome DevTools → Toggle device toolbar → iPhone → /intro 접속
# 강제 PC: http://localhost:8000/intro/?nomo=1
```

## GitHub Pages 활성화

1. https://github.com/sogangCSmaster/www.chimihana.co.kr/settings/pages
2. **Source**: Deploy from a branch
3. **Branch**: `main`, Folder: `/ (root)`
4. **Custom domain**: `www.chimihana.co.kr` (CNAME 파일로 자동 채워짐)
5. DNS 변경 후 "DNS check successful" 표시되면 **Enforce HTTPS** 체크 (Let's Encrypt 자동 발급에 1-2시간 소요)

## DNS 설정

도메인 등록기관(카페24/가비아 등) DNS 콘솔에서 다음과 같이 설정:

| 레코드 | 호스트 | 값 |
| --- | --- | --- |
| CNAME | `www` | `sogangcsmaster.github.io.` |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

**팁**: DNS 변경 24시간 전에 TTL을 300초로 낮춰두면 롤백이 빠릅니다. EC2 종료는 DNS 전파 확인 후 최소 48시간 뒤에 진행하세요.

## 분석 도구

- **Google Tag Manager**: `GTM-WLN4ZDB`
- **Google Analytics**: `UA-213191476-1` *(Universal Analytics는 2023년 7월 1일부터 데이터 수집이 중단되었습니다. GA4로 마이그레이션 권장 — GTM 컨테이너에 새 GA4 측정 ID 태그를 추가하세요.)*

## 페이지 갱신 / 콘텐츠 수정

각 페이지는 단독 정적 HTML입니다. 같은 페이지의 PC/모바일 두 버전을 모두 수정해야 합니다:

```
/intro/index.html       # PC
/m/intro/index.html     # 모바일
```

이미지 교체는 `images/` 또는 `images/mo/` 에 같은 파일명으로 덮어쓰면 됩니다.

## 라이센스 / 폰트 안내

- 본문 폰트로 Apple SD Gothic Neo (TTF)와 Poppins를 사용합니다. Apple SD Gothic Neo는 라이센스 검토가 필요할 수 있어, 장기적으로 무료 한국어 폰트(Pretendard, Noto Sans KR)로의 교체를 검토하세요.
- 사이트 콘텐츠 저작권은 © chimihana 2021—현재 (취미하나).

## 변경 이력

- 2026-05-13: EC2 동적 서버 → GitHub Pages 정적 사이트 마이그레이션
