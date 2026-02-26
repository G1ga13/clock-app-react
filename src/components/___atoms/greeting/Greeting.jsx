import styled from "styled-components";
import Sun from "../../../assets/images/Sun_icon.svg";

const GreetingText = styled.p`
  font-family: "Inter";
  font-weight: 400;
  font-size: 20px;
  line-height: 28px;
  letter-spacing: 4px;
  vertical-align: bottom;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 1);
`;

function Greeting() {
  return (
    <Greeting>
      <img src={Sun} alt="Sun" /> GOOD MORNING, IT’S CURRENTLY
    </Greeting>
  );
}

export default Greeting;
