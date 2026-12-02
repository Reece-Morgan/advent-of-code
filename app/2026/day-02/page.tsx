"use client";

import styled from "styled-components";
import { Title } from "@aoc/components";
import { input } from "./input";
import { calculateTravelDistance, rearrangeProgramString } from "./functions";

const TwentyTwentySix_Day2 = () => {
  const optimalProgram = rearrangeProgramString(input);
  return (
    <>
      <Title>2026 - Day 2</Title>
      <Subtitle>Part 1</Subtitle>
      <Answer>{calculateTravelDistance(input)}</Answer>
      <Subtitle>Part 2</Subtitle>
      <Answer>{calculateTravelDistance(optimalProgram)}</Answer>
    </>
  );
};

export default TwentyTwentySix_Day2;

const Subtitle = styled.h2`
  text-align: center;
`;

const Answer = styled.div`
  text-align: center;
`;
