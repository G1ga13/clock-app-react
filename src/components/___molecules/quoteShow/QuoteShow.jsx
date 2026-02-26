import styled from "styled-components";
import Quote from "../../___atoms/quote/Quote";

const ActiveDisplay = styled.div`
  width: 540px;
  border: 1px solid red;
`;

function QuoteDisplay() {
  return (
    <ActiveDisplay>
      <Quote />
    </ActiveDisplay>
  );
}

export default QuoteDisplay;
