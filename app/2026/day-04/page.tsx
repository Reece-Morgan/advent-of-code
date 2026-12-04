"use client";

import styled from "styled-components";
import { Title } from "@aoc/components";
import { input } from "./input";
import { calculateNumberOfInstructions, calculateNumberOfInstructionsNoWhitespace } from "./functions";

const TwentyTwentySix_Day4 = () => {
  return (
    <>
      <Title>2026 - Day 4</Title>
      <Subtitle>Part 1</Subtitle>
      <Answer>{calculateNumberOfInstructions(input)}</Answer>
      <Subtitle>Part 2</Subtitle>
      <Answer>{calculateNumberOfInstructionsNoWhitespace(input)}</Answer>
    </>
  );
};

export default TwentyTwentySix_Day4;

const Subtitle = styled.h2`
  text-align: center;
`;

const Answer = styled.div`
  text-align: center;
`;
