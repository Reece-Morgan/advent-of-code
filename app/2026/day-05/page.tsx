"use client";

import styled from "styled-components";
import { Title } from "@aoc/components";
import { testData, input } from "./input";
import { sumReachableNumbers } from "./functions";

const TwentyTwentySix_Day5 = () => {
  return (
    <>
      <Title>2026 - Day 5</Title>
      <Subtitle>Part 1</Subtitle>
      <Answer>{sumReachableNumbers(input)}</Answer>
      <Subtitle>Part 2</Subtitle>
      <Answer>incomplete</Answer>
    </>
  );
};

export default TwentyTwentySix_Day5;

const Subtitle = styled.h2`
  text-align: center;
`;

const Answer = styled.div`
  text-align: center;
`;
