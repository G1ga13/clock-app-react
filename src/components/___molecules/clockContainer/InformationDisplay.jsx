import styled from "styled-components";
import Greeting from "../../___atoms/greeting/Greeting";
import TimeText from "../../___atoms/clock/Clock";

const Display = styled.div`
  width: 100%;
  height: 400px;
  display: flex;
  background-color: rgba(255, 255, 255, 0.75);
`;

function ShowUp() {
  return (
    <Display>
      <Greeting />
      <TimeText />
    </Display>
  );
}

export default ShowUp;
