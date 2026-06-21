// ⚙️ Firebase 설정 — 새 프로젝트를 만든 뒤 콘솔에서 복사한 값으로 아래를 교체하세요.
// (이 값들은 클라이언트에 노출돼도 되는 공개 키입니다. 보안은 database.rules.json 규칙으로 겁니다.)
//
// 채우는 법: Firebase 콘솔 → 프로젝트 설정(⚙️) → 내 앱 → 웹 앱(</>) 추가 → firebaseConfig 복사.
// 특히 databaseURL 이 채워져 있어야 실시간 동기화가 켜집니다.

export const firebaseConfig = {
  apiKey: "여기에-apiKey",
  authDomain: "여기에.firebaseapp.com",
  databaseURL: "https://여기에-default-rtdb.firebasedatabase.app",
  projectId: "여기에-projectId",
  storageBucket: "여기에.appspot.com",
  messagingSenderId: "여기에-senderId",
  appId: "여기에-appId"
};
