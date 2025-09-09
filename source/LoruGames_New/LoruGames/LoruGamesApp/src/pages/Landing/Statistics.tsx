
import React, { useEffect, useState } from "react";
import { Button, Col, Modal, Space } from 'antd';
import { history } from 'umi';
import { Typography } from 'antd';
import { useTranslation } from "react-i18next";
import request from "@/utils/request";
import Title from "antd/es/typography/Title";
import { text } from "express";
import styled, { keyframes } from "styled-components";


const LoruStats = () => {
    const [skillCount, setSkillCount] = useState(0)
    const fadeIn = keyframes`
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
    `;

    const FadingDiv = styled.div`
    animation: ${fadeIn} 1s ease-in-out;
    `;

    useEffect(() => {
        request
            .get('api/statistics/exercises')
            .then((data) => {
                setSkillCount(data.total)
               // console.log(data)

            })
            .catch((e) => console.log(e));
    }, [])

    return (
        <>
        <FadingDiv>

        <Title>Number of questions answered by signed in users:
        {skillCount}
        </Title>

        </FadingDiv>



        </>
    )
}

export default LoruStats;