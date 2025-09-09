import type { ConnectState } from '@/models/connect';
import type { CurrentUser } from '@/models/user';
import { Typography } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import { connect, useParams } from 'umi';

import request from '@/utils/request';

import type { ConnectProps } from 'umi';
interface SecurityLayoutProps extends Partial<ConnectProps> {
  loading?: boolean;
  currentUser?: CurrentUser;
  urlOverride?: string;
}

// const AuthComponent: React.FC<AuthComponentProps> = ({
const JsGameContainer: React.FC<SecurityLayoutProps> = ({ currentUser, urlOverride }) => {
  const [excercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);

  let exercisePool: any;
  const params = useParams();
  const gameInfo = {
    rootUrl: window.urls.storageGames,
    name: 'GName',
    folder: params.page || 'RoboPeli',
  };

  const bucketUrl = 'https://storage.googleapis.com/loruplay/games';
  let gameUrl = bucketUrl + '/' + gameInfo.folder + '/index.html';

  // Add URL parameters to the game URL
  const currentParams = new URLSearchParams(window.location.search);
  if (currentParams.toString()) {
    gameUrl += '?' + currentParams.toString();
  }

  if (urlOverride) gameUrl = urlOverride;
  const iframeRef = useRef(null);

  const sendMessage = (type: string, data: any) => {
    const targetWindow = iframeRef.current.contentWindow;
    const formattedData = {
      type: type,
      origin: 'loru',
      body: { data },
    };
    //console.log('[REACT] sending:  ', formattedData)
    targetWindow.postMessage(formattedData, '*');
  };

  const sendAccount = () => {
    sendMessage('SetAccount', currentUser);
  };

  const sendQuestions = (questions) => {
    //console.log('Sending SELECTED QUESTIONS:', questions)
    sendMessage('SetQuestions', questions);
  };

  const getExercisesFromServer = async () => {
    //console.log('USER:',currentUser)
    let groupId = window.utils.groupId;
    if (!groupId) {
      const urlParams = new URLSearchParams(window.location.search);
      groupId = urlParams.get('groupId');
    }
    console.log(currentUser);
    try {
      let id = currentUser?.id;
      if (!id) id = 'G' + groupId;
      //console.log(id)
      if (!id) return;
      request('/api/skills/actives' + '?userId=' + id, {})
        .then((r) => {
          setExercises(r);
          const poolArray = [];
          excercises &&
            r.exercises.map((exercise) => {
              const updatedExercise = exercise.questions.map((question) => {
                let skillData = {
                  id: question.key,
                  skill: 0,
                  count: 0,
                };
                //etstään sopiva skilldata
                exercise.skillData?.map((item) => {
                  if (item.id === question.key) {
                    skillData = item;
                  }
                });
                //jos väärät on tyhjiä pitää ne arpoa toisista oike
                if (question.wrongAnswer1 === '') {
                  for (let i = 0; i < 1000; i++) {
                    question.wrongAnswer1 = getRandomItem(exercise.questions).answer;
                    if (question.answer !== question.wrongAnswer1) break;
                  }
                }
                if (question.wrongAnswer2 === '') {
                  for (let i = 0; i < 1000; i++) {
                    question.wrongAnswer2 = getRandomItem(exercise.questions).answer;
                    if (question.answer !== question.wrongAnswer2) break;
                  }
                }
                if (question.wrongAnswer3 === '') {
                  for (let i = 0; i < 1000; i++) {
                    question.wrongAnswer3 = getRandomItem(exercise.questions).answer;
                    if (question.answer !== question.wrongAnswer3) break;
                  }
                }

                return {
                  ...question, // Spread existing properties
                  skillIdRef: exercise.skillId, // Add new property
                  skillData: skillData,
                };
              });
              //console.log('XXXXXXXXXXXXXXX',updatedArray)
              poolArray.push(...updatedExercise);
              //console.log(exercise.questions)
            });
          //console.log('POOL1:', poolArray)
          exercisePool = poolArray;
          setLoading(false);
        })
        .catch((e) => console.log(e));
    } catch (e) {
      console.log(e);
      //setLoading(false)
    }
  };

  const lowestSkillQuestions = () => {
    //console.log('POOL:',exercisePool)
    const sortedPool = [...exercisePool];
    sortedPool.sort((a, b) => a.skillData.skill - b.skillData.skill);
    //console.log('SORTED POOL::', sortedPool)
    const selectedQuestions = sortedPool.slice(0, 6);
    return selectedQuestions;
  };

  //TODO lisää random järjestys
  const selectQuestions = () => {
    if (exercisePool?.length > 1) {
      setLoading(false);
      const currentQuestions = lowestSkillQuestions();
      if (currentQuestions.length > 0) {
        sendQuestions(currentQuestions);
      }
    } else {
      setTimeout(() => selectQuestions, 100);
    }
  };

  const sendAllQuestions = () => {
    if (exercisePool?.length > 1) {
      setLoading(false);
      const currentQuestions = exercisePool;
      if (currentQuestions.length > 0) {
        sendQuestions(currentQuestions);
      }
    } else {
      setTimeout(() => selectQuestions, 100);
    }
  };

  const updateExerciseToServer = (skillId: String, id: Number, skill: Number, count: Number) => {
    if (!skillId) return;
    //when user answers send  to server and update local
    // console.log(' POOL:before update ', exercisePool)
    const updatedPool = exercisePool;
    updatedPool.map((e) => {
      if (e.skillIdRef === skillId && e.key === id) {
        e.skillData.count = count;
        e.skillData.skill = skill;
      }
    });
    //console.log('UPDATED POOL: ', updatedPool)
    //console.log('UPDATED one Question key: ',id)
    exercisePool = [...updatedPool];
    request('/api/skills/', {
      method: 'POST',
      data: { skillId: skillId, id: id, skill: skill, count: count },
    })
      .then((r) => {})
      .catch((e) => console.log(e));
  };

  function getRandomItem(arr) {
    const randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex];
  }

  useEffect(() => {
    // console.log('Exercises:',excercises)
    window.addEventListener('message', handlePostMessage);
    return () => {
      window.removeEventListener('message', handlePostMessage);
    };
  }, []);

  // useEffect(()=> {
  //   console.log('POOL:',exercisePool)
  //   if(exercisePool !== undefined){
  //     setLoading(false);
  //     const currentQuestions = selectQuestions();
  //     if (currentQuestions.length > 0) {
  //       sendQuestions(currentQuestions);
  //     }
  //   }
  // }, [exercisePool]);

  useEffect(() => {
    getExercisesFromServer();
  }, [currentUser]); // <- listen to changes in currentUser

  //Recieving messages from game TODO: Tää on kesken, ei jostain syystä ollenkaan saa sortattuja kysymyksiä.
  const handlePostMessage = (event: any) => {
    if (event.origin === 'http://localhost:8000') return;
    //console.log('[REACT_RECIEVED]:',event)

    switch (event.data.type) {
      case 'Initialize':
        sendAccount();
        break;
      case 'GetQuestions':
        selectQuestions();
        break;
      case 'GetAllQuestions':
        sendAllQuestions();
        break;
      case 'AnswerCorrect':
        let correctid = event.data.body.skillData.id;
        if (correctid === null) correctid = event.data.body.key;
        updateExerciseToServer(
          event.data.body.skillIdRef,
          correctid,
          event.data.body.skillData.skill + 1,
          event.data.body.skillData.count + 1,
        );
        break;
      case 'AnswerWrong':
        let id = event.data.body.skillData.id;
        if (id === null) id = event.data.body.key;
        updateExerciseToServer(
          event.data.body.skillIdRef,
          id,
          event.data.body.skillData.skill - 1,
          event.data.body.skillData.count + 1,
        );
        break;

      default:
    }
  };

  return (
    <>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          {excercises ? (
            <iframe
              ref={iframeRef}
              src={gameUrl}
              style={{ width: '100%', height: '100%', border: 0 }}
            />
          ) : (
            <Typography.Title> No active questions! </Typography.Title>
          )}
        </>
      )}
    </>
  );
};

export default connect(({ user }: ConnectState) => ({
  currentUser: user.currentUser,
}))(JsGameContainer);
