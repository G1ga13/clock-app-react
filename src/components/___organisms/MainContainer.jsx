import styled from "styled-components";
import QuoteDisplay from "../___molecules/quoteShow/QuoteShow";
import DayBackground from "../../assets/images/day_background.png";
import ShowUp from "../___molecules/clockContainer/InformationDisplay";

const MainBox = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-left: 165px;
  width: 100%;
  height: 100vh;
  border: 5px solid red;
  background-image: url(${DayBackground});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
`;
function Main() {
  return (
    <MainBox>
      <QuoteDisplay />
      {/* <ShowUp /> */}
    </MainBox>
  );
}

export default Main;
