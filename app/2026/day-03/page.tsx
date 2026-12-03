"use client";

import styled from "styled-components";
import { Title } from "@aoc/components";
import { input } from "./input";
import { countSquares, countRotatedSquares } from "./functions";

const TwentyTwentySix_Day3 = () => {
  return (
    <>
      <Title>2026 - Day 3</Title>
      <Subtitle>Part 1</Subtitle>
      <Answer>{countSquares(input)}</Answer>
      <Subtitle>Part 2</Subtitle>
      <Answer>{countRotatedSquares(input)}</Answer>
    </>
  );
};

export default TwentyTwentySix_Day3;

const Subtitle = styled.h2`
  text-align: center;
`;

const Answer = styled.div`
  text-align: center;
`;
