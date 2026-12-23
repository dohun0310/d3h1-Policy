// 개인정보 처리방침과 이용약관의 시행일. 배포일에 맞춰 이 값만 바꾸면 두 문서와 부칙의 날짜가 함께 바뀐다.
export const effectiveDate = "2026-12-23";

const [year, month, day] = effectiveDate.split("-").map(Number);

export const effectiveDateLabel = `${year}년 ${month}월 ${day}일`;
