export type Student = {
  id: string;
  name: string;
};

const studentDataString = `1101강지현
1102강형민
1103고대현
1104고연우
1107김민규
1108김민성
1109김부관
1110김은찬
1112류도검
1113박세환
1114박시현
1115백인우
1116변성재
1117변준섭
1118서진검
1119서형준
1121안상윤
1124오시우
1126이준우
1127전민관
1601강동윤
1602강민기
1603김민수
1605김정헌
1606도효상
1607박주안
1610배지한
1611배호준
1613안정훈
1614양민서
1615이성호
1616이준협
1617이태
1618임진서
1619장정훈
1620정찬우
1621조우진
1622차호연
1623채진현
1624최강민
1625최시영
1626최재원
1627하건우
1628강정빈`;

export const students: Student[] = studentDataString
  .split('\n')
  .map(line => line.trim())
  .filter(line => line)
  .map(line => {
    const id = line.substring(0, 4);
    const name = line.substring(4);
    return { id, name };
  });
