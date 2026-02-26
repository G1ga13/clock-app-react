import { useState } from "react";
import styled from "styled-components";

const Time = styled.h1`
  font-family: "Inter";
  font-weight: 700;
  font-size: 200px;
  line-height: 200px;
  letter-spacing: -5px;
  vertical-align: bottom;
  color: rgba(255, 255, 255, 1);
`;

function TimeText() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    setInterval(() => {
      setTime(new Date());
    }, 60000);
  }, []);
  return (
    <Time>
      {time.getHours()} : {time.getMinutes()}
    </Time>
  );
}

export default TimeText;
