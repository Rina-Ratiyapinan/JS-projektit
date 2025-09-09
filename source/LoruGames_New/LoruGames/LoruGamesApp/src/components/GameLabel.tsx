import { text } from 'express';
import React from 'react';
import styled from 'styled-components';



const StyledGameLabel = styled.div`
  color: ${window.colors.dark};

  display: block;
  background-color: white;
  position: absolute;
  z-index: 2;
  font-size: 22px;
  line-height: 45px;
  font-weight: 700;
  margin: 0 0 2em;
  max-width: 160px;
  text-decoration: none;
  width: 100%;

  transform: translate(-10px, 240px);

  border-radius: 10px;
  font-size: 24px;

  border: px solid;
  box-shadow: inset 0 0 20px rgba(255, 255, 255, 0);
  outline: 1px solid;
  outline-color: rgba(255, 255, 255, 0.5);

  text-shadow: none;



`;
const GameLabel = ({text}) => {
  if(!text) text= "💻";
  return(<>
    <StyledGameLabel>{text}</StyledGameLabel>
  </>)

  };



export default GameLabel;
