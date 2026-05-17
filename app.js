const mysql = require('mysql2');

// 1. 데이터베이스 연결 설정
const connection = mysql.createConnection({
    host: '127.0.0.1', // 'localhost' 대신 '127.0.0.1'을 입력!
    user: 'root',
    password: '',
    database: 'ticket_db',
    port: 3306 // 포트 번호를 명시적으로 적어줍니다.
  });

// 2. 실제 연결 실행
connection.connect((err) => {
  if (err) {
    console.error('DB 연결 실패: ' + err.stack);
    return;
  }
  console.log('데이터베이스에 성공적으로 연결되었습니다.');
});

// 3. [과제 3]에서 작성한 쿼리 테스트 해보기
const query = `
  SELECT s.row_num, s.col_num
  FROM performances p
  JOIN seats s ON p.pf_id = s.pf_id
  WHERE p.title = '2026 월드 투어: 아델 내한공연' AND s.is_available = true;
`;

connection.query(query, (err, results) => {
  if (err) throw err;
  console.log('예약 가능한 좌석 리스트:', results);
});

// 4. 연결 종료 (테스트 후)
connection.end();