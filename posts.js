// 새 글은 목록 맨 위에 한 덩어리를 추가하세요. cat: sql, it, life, history, science
window.POSTS = [
  {cat:"sql", date:"2027-01-02", url:"sql-create-table.html", title:"SQL 열세 번째 걸음: CREATE TABLE과 제약 조건, 잘못된 데이터를 문 앞에서 막기", desc:"기본 키, NOT NULL, UNIQUE, CHECK, 외래 키로 나쁜 값을 막는 법과 NULL이 빠져나가는 함정까지 그림으로 정리했어요."},
  {cat:"sql", date:"2027-01-01", url:"sql-running-total.html", title:"SQL 열두 번째 걸음: 누적 합계와 전월 대비 증감, 윈도 함수로 흐름 읽기", desc:"통장 잔액 같은 누적 합계, LAG로 지난달과 비교하기, 최근 3일 이동 평균과 빠진 날짜 함정까지 그림으로 정리했어요."},
  {cat:"sql", date:"2026-12-31", url:"sql-date-range.html", title:"SQL 열한 번째 걸음: 날짜 다루기, 기간 조회와 월별 집계", desc:"마지막 날을 빠뜨리는 BETWEEN 함정, 지난달 매출, 주문 없는 날을 0으로 채우는 법까지 그림으로 정리했어요."},
  {cat:"sql", date:"2026-12-30", url:"sql-coalesce.html", title:"SQL 열 번째 걸음: COALESCE와 NULLIF로 빈 값 다루기", desc:"빈 칸 채우기, 0으로 나누기 막기, 합계와 평균이 조용히 틀어지는 실수까지 그림으로 정리했어요."},
  {cat:"sql", date:"2026-12-29", url:"sql-like.html", title:"SQL 아홉 번째 걸음: LIKE로 글자 일부만 알아도 찾기", desc:"%와 _로 단어 찾기, 10%처럼 기호가 든 글자 찾기, NULL과 대소문자 함정까지 그림으로 정리했어요."},
  {cat:"sql", date:"2026-12-28", url:"sql-window-rank.html", title:"SQL 여덟 번째 걸음: 윈도 함수로 순위 매기고 그룹별 1등 뽑기", desc:"ROW_NUMBER, RANK, DENSE_RANK의 차이와 그룹별 상위 몇 개, 최근 기록 한 건 뽑는 법을 그림으로 정리했어요."},
  {cat:"sql", date:"2026-12-27", url:"sql-union.html", title:"SQL 일곱 번째 걸음: UNION으로 두 결과를 위아래로 합치기", desc:"UNION과 UNION ALL의 차이, INTERSECT와 EXCEPT, 합계가 틀어지는 실수까지 그림으로 정리했어요."},
  {cat:"sql", date:"2026-12-26", url:"sql-case.html", title:"SQL 여섯 번째 걸음: CASE로 조건에 따라 다르게 보여 주기", desc:"점수에 등급 붙이기, 조건별 개수 세기, 원하는 순서로 정렬하기."},
  {cat:"sql", date:"2026-12-25", url:"sql-insert-update-delete.html", title:"SQL 다섯 번째 걸음: INSERT, UPDATE, DELETE로 데이터 넣고 고치고 지우기", desc:"데이터를 넣고, 고치고, 지우는 법과 실수를 막는 습관까지."},
  {cat:"sql", date:"2026-12-24", url:"sql-subquery.html", title:"SQL 네 번째 걸음: 서브쿼리 완전 정복, 질문 속의 질문 풀기", desc:"IN, EXISTS, 상관 서브쿼리, WITH, NULL 함정까지 그림으로 정리했어요."},
  {cat:"life", date:"2026-12-24", url:"life-heating.html", title:"난방비 아끼는 겨울 습관 5가지", desc:"실내온도, 단열, 외출할 때 보일러 설정까지."},
  {cat:"life", date:"2026-12-24", url:"life-frozen-pipe.html", title:"한파에 수도계량기 동파 막는 법", desc:"채우고, 틀고, 녹이기만 기억하세요."},
  {cat:"sql", date:"2026-12-24", url:"sql-join.html", title:"SQL 세 번째 걸음: JOIN으로 두 표 이어 붙이기", desc:"INNER JOIN과 LEFT JOIN을 예제로 알아봐요."},
  {cat:"sql", date:"2026-12-23", url:"sql-group-by.html", title:"SQL 두 번째 걸음: GROUP BY로 묶어서 계산하기", desc:"COUNT, AVG, GROUP BY, HAVING을 예제로 알아봐요."},
  {cat:"sql", date:"2026-12-23", url:"sql-basic.html", title:"SQL 첫걸음: SELECT로 원하는 데이터 꺼내기", desc:"SELECT, WHERE, ORDER BY를 예제로 알아봐요."}
];
