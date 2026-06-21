# 🧑‍🏫 실시간 협업 화이트보드 (mini-jamboard)

잼보드처럼 여러 명이 동시에 그리고, 포스트잇을 붙이고, 페이지를 넘기는 **순수 정적 웹앱**입니다.
실시간 동기화는 **Firebase Realtime Database**로 합니다 (별도 서버 없음 → Vercel 정적 배포).

- 펜 / 형광펜 (7색), 포스트잇 (4색, 더블클릭 편집), 이미지 삽입, 격자 배경
- 페이지 무제한 추가, 실시간 커서, PNG 저장
- **강사 화면잠금** — 강사만 보이는 버튼, 누르면 학생은 읽기 전용

---

## 1. Firebase 설정 (필수)

1. <https://console.firebase.google.com> 에서 **새 프로젝트 생성**
2. **빌드 → Realtime Database → 데이터베이스 만들기** (위치 선택 → 테스트 모드로 시작)
3. **빌드 → Authentication → 시작하기 → 로그인 방법 → "익명" 사용 설정**
4. 프로젝트 설정(⚙️) → **내 앱 → 웹 앱 추가(`</>`)** → 나오는 `firebaseConfig` 복사
5. 복사한 값을 **`firebase-config.js`** 에 붙여넣기 (특히 `databaseURL` 필수)
6. **Realtime Database → 규칙** 탭에 **`database.rules.json`** 내용을 붙여넣고 **게시**

> 규칙은 "로그인(익명 포함)한 사람만 읽기/쓰기"입니다. 화면잠금은 강사용 소프트 제어로,
> 규칙이 아니라 화면(클라이언트)에서 막습니다. 익명 로그인을 켜지 않으면 화면 상단에 안내가 뜹니다.

---

## 2. 강사 / 학생 주소

- **학생**: 배포 주소 그대로 (예: `https://내앱.vercel.app/`)
- **강사**: 끝에 **`/admin`** 만 붙이면 됨 (예: `https://내앱.vercel.app/admin`) → 화면잠금 버튼이 보임
- 로컬 테스트에서 `/admin` 경로가 안 잡히면 `#admin` 또는 `?admin` 으로도 강사 모드가 됩니다.

> ⚠️ `/admin` 에는 비밀번호가 없습니다. 주소만 알면 누구나 강사 모드가 됩니다(수업용 소프트 제어).

---

## 3. 로컬 실행

ES 모듈을 쓰기 때문에 파일 더블클릭(`file://`)으로는 안 됩니다. 간단한 정적 서버가 필요합니다.

```powershell
npx serve .
```

안내된 주소(예: `http://localhost:3000`)로 접속. 다른 기기/시크릿창으로 동시 접속해 동기화 확인.

---

## 4. Vercel 배포

1. 이 폴더를 GitHub 저장소로 push
2. <https://vercel.com> → **Add New → Project → 저장소 선택**
3. Framework Preset: **Other**, Build/Output: **비워둠** (정적 그대로). `vercel.json`이 `/admin` 라우팅을 처리합니다.
4. Deploy → 생성된 주소가 학생 링크, `+/admin` 이 강사 링크.

---

## 파일 구조

| 파일 | 역할 |
|------|------|
| `index.html` | 앱 전체 (Fabric.js 캔버스 + Firebase 동기화) |
| `firebase-config.js` | **내 Firebase 키 (직접 입력)** |
| `database.rules.json` | Realtime Database 보안 규칙 |
| `vercel.json` | `/admin` → 앱 라우팅, 클린 URL |

## 데이터 구조 (Realtime Database)

```
/whiteboard
  /isLocked            (bool)   강사 화면잠금
  /totalPages          (number) 총 페이지 수
  /pages/{n}           { data: "<fabric JSON 문자열>", writer: "<클라이언트ID>" }
  /cursors/{clientId}  { x, y, name }   접속 종료 시 자동 삭제
```
