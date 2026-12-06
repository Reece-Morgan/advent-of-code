"use client";

import styled from "styled-components";
import { Title } from "@aoc/components";
import { testData, input } from "./input";
import { findMiddleLight } from "./functions";

const TwentyTwentySix_Day6 = () => {
  return (
    <>
      <Title>2026 - Day 6</Title>
      <Subtitle>Part 1</Subtitle>
      <Answer>{findMiddleLight(input)}</Answer>
      <Subtitle>Part 2</Subtitle>
      <Answer>incomplete</Answer>
    </>
  );
};

export default TwentyTwentySix_Day6;

const Subtitle = styled.h2`
  text-align: center;
`;

const Answer = styled.div`
  text-align: center;
`;
