# 임시 의견란 설정 (나중에 삭제할 기능)

**현재 상태**: Firebase 프로젝트 `fifty-years-of-feeling`(Firestore 서울 리전, 무료 Spark 요금제)에 연결되어 있고 아래 보안 규칙이 게시되어 있습니다. 설정값은 `feedback.js`에 들어 있습니다. 부적절한 글은 Firebase 콘솔 > Firestore > `feedback` 컬렉션에서 삭제하세요. 의견란을 없앨 때는 아래 "완전히 지우기" 후 Firebase 콘솔 > 프로젝트 설정 > 프로젝트 삭제로 프로젝트까지 지울 수 있습니다.

사이트 맨 아래 의견란은 디자인에 포함되지 않는 임시 기능입니다. 파일은 `feedback.js`, `feedback.css` 두 개뿐입니다.

## 연결하기 (Firebase)
1. https://console.firebase.google.com 에서 프로젝트를 만든다.
2. 빌드 > Firestore Database > 데이터베이스 만들기 (프로덕션 모드, 가까운 지역).
3. 프로젝트 설정 > 일반 > 내 앱 > 웹 앱(</>) 추가 → 표시되는 `firebaseConfig` 값(apiKey, authDomain, projectId, appId)을 `feedback.js` 맨 위 `firebaseConfig`에 붙여 넣는다. (웹 설정값은 공개되어도 되는 값이다.)
4. Firestore > 규칙에 아래를 붙여 넣고 게시한다. 누구나 읽고 쓸 수 있지만 수정·삭제는 막고, 글자 수를 제한한다.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /feedback/{doc} {
      allow read: if true;
      allow create: if request.resource.data.keys().hasOnly(['name','message','createdAt'])
        && request.resource.data.message is string
        && request.resource.data.message.size() > 0
        && request.resource.data.message.size() <= 500
        && request.resource.data.name is string
        && request.resource.data.name.size() <= 20
        && request.resource.data.createdAt == request.time;
      allow update, delete: if false;
    }
  }
}
```

5. 부적절한 글은 Firebase 콘솔 > Firestore > `feedback` 컬렉션에서 직접 삭제한다.

설정 전에는 이 브라우저에만 저장되는 시험 모드로 동작합니다.

## 완전히 지우기
- `feedback.js`, `feedback.css`, 이 파일 삭제
- `index.html`에서 `TEMP FEEDBACK` 주석이 붙은 두 줄 삭제
