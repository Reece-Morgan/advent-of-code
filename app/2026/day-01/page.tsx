"use client";

import styled from "styled-components";
import { Title } from "@aoc/components";
import { input } from "./input";
import { calculateTopThreeOccurences, calculateLeastThreeOccurences } from "./functions";

const TwentyTwentySix_Day1 = () => {
  return (
    <>
      <Title>2026 - Day 1</Title>
      <Subtitle>Part 1</Subtitle>
      <Answer>{calculateTopThreeOccurences(input)}</Answer>
      <Subtitle>Part 2</Subtitle>
      <Answer>{calculateLeastThreeOccurences(input)}</Answer>
    </>
  );
};

export default TwentyTwentySix_Day1;

const Subtitle = styled.h2`
  text-align: center;
`;

const Answer = styled.div`
  text-align: center;
`;
