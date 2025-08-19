import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {

  let post = '오늘의 금쪽이는 누구?';
  // document.querySelector('h4').innerHTML = post; 라는 걸 JSX 문법으로 더 쉽게 가능
  // 데이터바인딩 : { 변수명 }

  //자료를 잠깐 저장할 때 state 문법
  // let [ a, b ]
  let [글제목, b] = useState('박승혁아니면 김종식이 유력')
  let [글제목1, b1] = useState('우리는 케로베로스')
  let [글제목2, b2] = useState('종식아 얼굴 좀 보자')
  let [logo, setLogo] = useState('당당하게 살자 금쪽이들아');
  // a : state에 보관했던 자료 나옴
  // b : state 변경 도와주는 함수

  //state 사용하는 이유 : state쓰던 html은 자동 재렌더링됨. state 변경 시 html에 바로 반영

  return (
    <div className="App">
      <div className="black-nav">
        <h4>{logo}</h4>
        {/* style={{color : 'red', fontSize : '16px'}} 태그 안에 이렇게 적어도 스타일 적용 가능 */}
       </div>
       <div className="list">
        <h4>{ post }</h4>
        <h4>{ 글제목 }</h4>
        <p>8월 19일 숙제에요 하고 있어요</p>
       </div>
        <div className="list">
        <h4>{ 글제목1 }</h4>
        <p>8월 19일 숙제에요 하나 더 만들었어요</p>
       </div>
        <div className="list">
        <h4>{ 글제목2 }</h4>
        <p>8월 19일 숙제에요 마지막이어요</p>
       </div>
    </div>


// return() 안에는 병렬로 태그 2개 이상 기입 금지
// <div></div><div></div>처럼 된 거
  );
}

export default App;
