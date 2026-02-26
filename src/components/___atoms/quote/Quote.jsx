import styled from "styled-components";

const QuoteText = styled.p`
  font-family: "Inter";
  font-weight: 400;
  font-size: 18px;
  line-height: 28px;
  letter-spacing: 0px;
  vertical-align: bottom;
  color: rgba(255, 255, 255, 1);
`;

const QuoteOwner = styled.p`
  font-family: "Inter";
  font-weight: 700;
  font-size: 18px;
  line-height: 28px;
  letter-spacing: 0px;
  vertical-align: bottom;
  color: rgba(255, 255, 255, 1);
`;

const QuoteBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 13px;
`;

function Quote() {
  return (
    <QuoteBox>
      <QuoteText>
        “The science of operations, as derived from mathematics more especially,
        is a science of itself, and has its own abstract truth and value.”
      </QuoteText>
      <QuoteOwner>Ada Lovelace</QuoteOwner>
    </QuoteBox>
  );
}

export default Quote;
