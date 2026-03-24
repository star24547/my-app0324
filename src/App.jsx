function Hello() {
  return <h1> 안녕하세요 React </h1>;
}

function User({name}) {
  return <h2> 안녕하세요 {name}님 </h2>;
}

function Product({name, price}) {
 return (
    <div>
    <h3> 상품: {name} </h3>
    <h3> 가격: {price}만원 </h3>
    </div>
 )
}

function ProfileCard({name, age, job}) {
  return (
    <div>
      <h3> 이름: {name} </h3>
      <h3> 나이: {age} </h3>
      <h3> 직업: {job} </h3>
    </div>
  );
}

function Button({text, onClick}) {
  return <button onClick={onClick}> {text} </button>;
}

function Box({children}) {
  return (
    <div>
      {children}
    </div>
  );
}

function FruitList({fruits}) {
  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}

function App() {
  const fruit = ["사과", "바나나", "포도"];
  return (
    <div>
      <h1> 4주차 실습 </h1>
      <hr />
      <h2> 실습 1 </h2>
      <Hello />
      <hr />
      <h2> 실습 2 </h2>
      <User name="홍길동1" />
      <User name="홍길동2" />
      <User name="홍길동3" />
      <User name="홍길동4" />
      <User name="홍길동5" />
      <hr />
      <h2> 실습 3 </h2>
      <Product name="노트북" price={100} />
      <Product name="키보드" price={5} />
      <Product name="마우스" price={3} />
      <hr />
      <h2> 실습 4 </h2>
      <ProfileCard name="홍길동" age={30} job="개발자" />
      <ProfileCard name="김민지" age={30} job="의사" />
      <ProfileCard name="이순신" age={30} job="요리사" />
      <hr />
      <h2> 실습 5 </h2>
      <Button text="로그인" />
      <Button text="회원가입" />
      <Button text="삭제" />
      <hr />
      <h2> 실습 6 </h2>
      <Box>
        <h1> 안녕하세요 </h1>
        <h2> 안녕하세요!! </h2>
      </Box>
      <hr />
      <h2> 실습 7 </h2>
      <FruitList fruits={fruit} />
    </div>
  );
}
export default App;