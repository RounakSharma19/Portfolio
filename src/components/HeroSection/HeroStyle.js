import styled from "styled-components";

export const HeroContainer = styled.div`
  background: ${({ theme }) => theme.card_light};
  display: flex;
  justify-content: center;
  position: relative;
  padding: 88px 30px 100px;
  z-index: 1;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 70% 96%, 0 100%);

  @media (max-width: 960px) {
    padding: 64px 24px 84px;
  }
  @media (max-width: 640px) {
    padding: 42px 18px 68px;
    clip-path: none;
  }
`;

export const HeroBg = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  max-width: 1360px;
  overflow: hidden;
  padding: 0 30px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;

  @media (max-width: 960px) {
    justify-content: center;
    padding: 0;
  }
`;

export const HeroInnerContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: clamp(32px, 5vw, 72px);
  width: 100%;
  max-width: 1180px;

  @media (max-width: 960px) {
    flex-direction: column-reverse;
    gap: 34px;
  }
`;

export const HeroLeftContainer = styled.div`
  flex: 1 1 58%;
  min-width: 0;
  max-width: 680px;
  order: 1;

  @media (max-width: 960px) {
    order: 2;
    width: 100%;
    max-width: 720px;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 20px;
  }
`;

export const HeroRightContainer = styled.div`
  flex: 0 0 34%;
  display: flex;
  justify-content: center;
  align-items: center;
  order: 2;
  min-width: 0;

  @media (max-width: 960px) {
    order: 1;
    width: 100%;
    margin-bottom: 8px;
  }
`;

export const Img = styled.img`
  display: block;
  width: clamp(250px, 30vw, 360px);
  height: clamp(250px, 30vw, 360px);
  aspect-ratio: 1 / 1;
  object-fit: cover;
  object-position: center 20%;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid ${({ theme }) => theme.primary};
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.28);
  box-sizing: border-box;

  @media (max-width: 960px) {
    width: min(72vw, 300px);
    height: min(72vw, 300px);
  }
  @media (max-width: 640px) {
    width: min(78vw, 270px);
    height: min(78vw, 270px);
  }
`;

export const Title = styled.div`
  font-weight: 750;
  font-size: clamp(40px, 4.1vw, 58px);
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.16;
  margin-bottom: 18px;

  @media (max-width: 960px) {
    text-align: center;
  }
  @media (max-width: 640px) {
    font-size: 38px;
    line-height: 1.2;
    margin-bottom: 14px;
  }
`;

export const TextLoop = styled.div`
  font-weight: 650;
  font-size: clamp(22px, 2.45vw, 32px);
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.35;
  margin-bottom: 20px;
  white-space: normal;

  @media (max-width: 960px) {
    justify-content: center;
    text-align: center;
  }
  @media (max-width: 640px) {
    font-size: clamp(19px, 5vw, 23px);
    gap: 8px;
    margin-bottom: 16px;
  }
`;

export const Span = styled.span`
  color: ${({ theme }) => theme.primary};
  cursor: default;
  white-space: normal;
  min-width: 0;
  display: inline-flex;

  .Typewriter,
  .Typewriter__wrapper,
  .Typewriter__cursor {
    white-space: normal;
  }
`;

export const SubTitle = styled.div`
  font-size: 19px;
  line-height: 1.7;
  margin-bottom: 34px;
  color: ${({ theme }) => theme.text_primary + 95};

  @media (max-width: 960px) {
    text-align: center;
  }
  @media (max-width: 640px) {
    font-size: 16px;
    line-height: 1.65;
    margin-bottom: 26px;
  }
`;

export const ResumeButton = styled.a`
  appearance: button;
  text-decoration: none;
  display: inline-block;
  width: 95%;
  max-width: 300px;
  text-align: center;
  padding: 16px 0;
  color: ${({ theme }) => theme.white};
  border-radius: 20px;
  cursor: pointer;
  font-size: 20px;
  font-weight: 600;
  transition: all 0.2s ease-in-out !important;
  background: linear-gradient(225deg, hsla(271, 100%, 50%, 1) 0%, hsla(294, 100%, 50%, 1) 100%);
  box-shadow: 0 12px 30px rgba(120, 45, 220, 0.22);

  &:hover {
    transform: translateY(-2px);
    filter: brightness(1.05);
  }

  @media (max-width: 640px) {
    padding: 12px 0;
    font-size: 18px;
  }
`;
