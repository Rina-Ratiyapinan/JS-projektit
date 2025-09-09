import React from 'react';
import { Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';

const PlayButton = () => {
  const { t } = useTranslation();
  return <StyledPlayButton><Typography.Text style={{fontSize:'30px'}}>{t('component.lorug.data.play')}</Typography.Text></StyledPlayButton>;
};
const StyledPlayButton = styled.div`
  color: ${window.colors.dark};
  /* cursor: pointer; */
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
  text-transform: uppercase;
  width: 100%;

  border: px solid;
  box-shadow: inset 0 0 20px rgba(255, 255, 255, 0);
  outline: 1px solid;
  outline-color: rgba(255, 255, 255, 0.5);
  outline-offset: -5px;
  text-shadow: none;
  transition: all 1250ms cubic-bezier(0.19, 1, 0.22, 1);

  &:hover {
    text-shadow: 1px 1px 2px white;
    border: 1px solid;
    outline-color: rgba(255, 255, 255, 0);
    outline-offset: 15px;
    box-shadow: inset 0 0 20px white, 0 0 20px white;
  }
`;

export default PlayButton;
