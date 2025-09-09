import { Button, Card, Col, Collapse, List, Row, Space, Typography } from 'antd';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { history } from 'umi';

import gameImage from '@/assets/images/loruPelit.png';
import GameLabel from '@/components/GameLabel';
import PlayButton from '@/components/PlayButton';

import useCookieConsent from '@/hooks/useCookieConsent';
import { reopenCookieModal } from '@/utils/cookieConsent';
import LoruShop from '../LoruShop';

const Landing: React.FC<{}> = () => {
  const { t } = useTranslation();
  const { Meta } = Card;
  const { hasConsent, isLoading } = useCookieConsent();
  const [isReopeningModal, setIsReopeningModal] = useState(false);

  const [isImageVisible, setIsImageVisible] = useState(true);

  const handleReopenCookieModal = () => {
    setIsReopeningModal(true);
    console.log('Cookie settings button clicked');
    reopenCookieModal();
  };

  //Checks window size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setIsImageVisible(false);
      } else {
        setIsImageVisible(true);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const loruInfoData = [
    {
      title: t('landing.ItsFree'),
      content: t('landing.reportsAsPaid'),
      imgUrl: '/assets/info1.png',
    },
    {
      title: t('landing.fromTeachers'),
      content: t('landing.toTeachers'),
      imgUrl: '/assets/info2.png',
    },
    {
      title: t('landing.coppaFerpa'),
      content: t('landing.gdpr'),
      imgUrl: '/assets/info3.png',
    },
  ];
  const gamesData = [
    {
      gameName: 'RoboGame',
      label: '👉🖱️💻📱',
      title: 'Loru Bot!',
      icon: 'RoboGame.jpg',
    },
    {
      gameName: 'FoxGame',
      label: '👉🖱️💻📱',
      title: 'Fox Run!',
      icon: 'FoxGame.jpg',
    },
  ];

  const instuctionsData = [
    {
      title: '1',
      description: t('landing.instructions.step1'),
      imgUrl: '/assets/lorugames-grafiikka-nettiin-kyna.png',
    },
    {
      title: '2',
      description: t('landing.instructions.step2'),
      imgUrl: '/assets/lorugames-grafiikka-nettiin-tietokone.png',
    },
    {
      title: '3',
      description: t('landing.instructions.step3'),
      imgUrl: '/assets/lorugames-grafiikka-nettiin-laskin.png',
    },
  ];

  // Loru FAQ
  const loruFaqData = [
    {
      title: t('landing.faqWhatIsLoruQ'),
      content: t('landing.faqWhatIsLoruA'),
    },
    {
      title: t('landing.faqHowLoruWorksQ'),
      content: t('landing.faqHowLoruWorksA'),
    },
    {
      title: t('landing.faqCanIHomeschoolQ'),
      content: t('landing.faqCanIHomeschoolA'),
    },
    {
      title: t('landing.faqHowToRegisterQ'),
      content: t('landing.faqHowToRegisterA'),
    },
    {
      title: t('landing.faqHowToFollowLearningQ'),
      content: t('landing.faqHowToFollowLearningA'),
    },
    {
      title: t('landing.faqAreLanguagesQ'),
      content: t('landing.faqAreLanguagesA'),
      imgUrl: '/assets/kielivalikkoSmall.png',
    },
    {
      title: t('landing.faqIsFreeQ'),
      content: t('landing.faqIsFreeA'),
    },
    {
      title: t('landing.faqHowToPremiumQ'),
      content: t('landing.faqHowToPremiumA'),
    },
    {
      title: t('landing.faqCanIMobileQ'),
      content: t('landing.faqCanIMobileA'),
    },
    {
      title: t('landing.faqHowToGetHelpQ'),
      content: t('landing.faqHowToGetHelpA'),
    },
    {
      title: t('landing.faqCanUseWithouthSignInQ'),
      content: t('landing.faqCanUseWithouthSignInA'),
    },
  ];

  return (
    <>
      <div
        style={{
          backgroundImage: 'url(/assets/LoruFox.png)',
          width: '100%',
          overflowX: 'hidden',
          //height: "100%",
          transform: 'translate(200,00)',
          gridRow: '1',
          gridColumn: '1',
          position: 'sticky',

          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundAttachment: 'fixed',
          backgroundPosition: 'center',
        }}
      >
        {/* HERO BG IMAGES */}
        <div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100px',
            zIndex: 2,
          }}
        >
          <img
            width={'100%'}
            src="\assets\yla.png"
            style={{
              marginTop: 0,
              position: 'absolute',
            }}
          />
        </div>
        {/* HERO TITLE AND BUTTONS */}
        <Space
          direction="vertical"
          style={{
            marginLeft: '2%',
            marginTop: '15%',
            marginBottom: '5%',
            marginRight: '2%',
            width: '95%',
            height: '70%',
            justifyContent: 'center',
            textAlign: 'center',
            alignItems: 'center',
          }}
        >
          <Typography.Title
            level={2}
            style={{
              color: 'white',
              textShadow: `3px 3px  ${window.colors.grey}`,
              fontSize: 'xxx-large',
            }}
          >
            {t('landing.youAssign')} <br /> {t('landing.studentsPlay')}
          </Typography.Title>

          <Space direction="vertical" style={{ width: '100%' }}>
            <Button
              href="/portal"
              type="primary"
              block
              style={{ height: '70px', background: `${window.colors.pink}`, zIndex: 3 }}
            >
              <Typography.Title
                level={2}
                style={{
                  color: 'white',
                  fontSize: 'xxx-large',
                  textShadow: `2px 2px,  ${window.colors.grey}`,
                }}
              >
                {t('landing.getStarted')}
              </Typography.Title>
            </Button>
            <Button
              href="/games"
              type="primary"
              block
              style={{ height: '70px', background: `${window.colors.green}`, zIndex: 3 }}
            >
              <Typography.Title
                level={2}
                style={{
                  color: 'black',
                  fontSize: 'xxx-large',
                  textShadow: `3px 3px  ${window.colors.grey}`,
                }}
              >
                {t('landing.play')}
              </Typography.Title>
            </Button>
          </Space>
          {!hasConsent && (
            <div style={{ textAlign: 'center', padding: '40px', position: 'relative', zIndex: 10 }}>
              <Button
                type="primary"
                size="large"
                loading={isReopeningModal}
                onClick={handleReopenCookieModal}
                style={{
                  background: isReopeningModal ? '#40a9ff' : '#1890ff',
                  borderColor: isReopeningModal ? '#40a9ff' : '#1890ff',
                  marginBottom: '10px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 2px 8px rgba(24, 144, 255, 0.3)',
                  position: 'relative',
                  zIndex: 10,
                  pointerEvents: 'auto',
                }}
              >
                🍪{' '}
                {isReopeningModal
                  ? 'Opening Settings...'
                  : 'Enable Cookies to Play or use the Portal'}
              </Button>
              <div>
                <Typography.Text type="secondary" style={{ color: 'white' }}>
                  {isReopeningModal ? 'Please wait...' : 'Click to review your cookie settings'}
                </Typography.Text>
              </div>
            </div>
          )}
        </Space>
        {/* LORU IN NUSTHELL */}
        <Space
          style={{
            width: '100%',
            textAlign: 'center',
            marginBottom: '10px',
          }}
        >
          <Row
            style={{
              padding: '5%',
              width: '100%',
              justifyContent: 'center',
              alignContent: 'center',
            }}
          >
            {instuctionsData.map((item) => (
              <Col xs={24} xl={8} key={item.title}>
                <Card
                  bordered={false}
                  style={{
                    maxWidth: '800px',
                    textAlign: 'center',
                    margin: '30px',
                    background: `${window.colors.blue}`,
                  }}
                  cover={
                    <div style={{ height: '300px', paddingTop: '30px' }}>
                      <img src={item.imgUrl} style={{ height: '100%' }} />
                    </div>
                  }
                >
                  <Typography.Title style={{ color: 'white' }}>{item.title}</Typography.Title>
                  <Typography.Title level={2} style={{ color: 'white' }}>
                    {item.description}
                  </Typography.Title>
                </Card>
              </Col>
            ))}
          </Row>
        </Space>
        {/* TRY LORUBOT */}
        <Space
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: `${window.colors.teal}`,
            height: '70vh', // Adjust the height as needed
          }}
        >
          <Row
            style={{
              padding: '5%',
              width: '100%',
              justifyContent: 'center',
              alignContent: 'center',
            }}
          >
            <Col xs={24} xl={12}>
              <Typography.Title level={2}>{t('landing.tryLoruBot')}</Typography.Title>

              <Typography.Paragraph>{t('landing.lorubotInstructins')}</Typography.Paragraph>
            </Col>
            <Col xs={24} xl={12} style={{ textAlign: 'center' }}>
              <a href={`${'/play/'}${gamesData[0].gameName}${'?groupCode=6s1cgl'}`}>
                <img
                  src={`${window.urls.storageGames}${gamesData[0].icon}`}
                  width={'60%'}
                  style={{ borderRadius: 15 }}
                />
              </a>
            </Col>
          </Row>
        </Space>
        {/* TRY OTHER GAMES */}
        <Space
          direction="vertical"
          style={{
            padding: '5%',
            width: '100%',
            verticalAlign: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            position: 'relative',

            //height:'80%',
            //background: `${window.colors.pink}`,
          }}
        >
          <Typography.Title>{t('landing.tryGames')}</Typography.Title>

          <List
            grid={{
              gutter: 3,
              xs: 1,
              sm: 1,
              md: 1,
              lg: 1,
              xl: 1,
              xxl: 1,
            }}
            style={{
              height: '100%',
              color: '#fff',
              lineHeight: '160px',
              width: '100%',
            }}
            dataSource={gamesData}
            renderItem={(item, index) => (
              <List.Item
                key={item.gameName}
                style={{
                  padding: '20px',
                  background: 'transparent',
                }}
              >
                <Card
                  hoverable
                  bordered={false}
                  style={{
                    height: '300px',
                    width: '300px',
                    backgroundColor: '#1abc9c',
                    textAlign: 'center',
                    background: 'transparent',
                  }}
                  onClick={() => history.push(`${'/play/'}${item.gameName}?groupCode=6s1cgl`)}
                  cover={
                    // INFO hover effect causes a bug on some mobile devices
                    window.innerWidth > 1023 ? (
                      <div
                        style={{
                          justifyContent: 'center',
                          textAlign: 'center',
                        }}
                      >
                        <GameLabel text={item.label} />

                        <div
                          className="game-card"
                          style={{
                            height: '300px',
                            borderRadius: '8px',
                            justifyContent: 'center',
                            textAlign: 'center',
                            width: '20px',
                          }}
                        >
                          <PlayButton />
                          <img
                            style={{
                              height: '300px',
                              borderRadius: '16px',
                              objectFit: 'cover',
                              justifyContent: 'center',
                              textAlign: 'center',
                            }}
                            alt={item.title}
                            src={`${window.urls.storageGames}${item.icon}`}
                          />
                        </div>
                      </div>
                    ) : (
                      <>
                        <img
                          style={{
                            height: '300px',
                            borderRadius: '16px',
                            objectFit: 'cover',
                            justifyContent: 'center',
                            textAlign: 'center',
                          }}
                          alt={item.title}
                          // onError={e=>console.log(e.currentTarget.parentNode)}
                          onError={(e) =>
                            (e.currentTarget.parentNode!.parentNode!.style.display = 'none')
                          }
                          src={`${window.urls.storageGames}${item.icon}`}
                        />
                      </>
                    )
                  }
                />
              </List.Item>
            )}
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'relative',
              overflow: 'visible',
            }}
          >
            <img
              src={gameImage}
              style={{
                display: isImageVisible ? 'block' : 'none',
                maxWidth: '100%',
                height: 'auto',
                position: 'absolute',
                left: '60%',
                top: isImageVisible ? '-640px' : '-200px',
                transform: 'translateX(-50%)',
              }}
            />
          </div>
        </Space>
        {/* LORUSTATISTICS */}
        {/* <LoruStats/> */}
        {/* THREE INFO CARDS */}
        <Space
          style={{
            padding: '5%',
            width: '100%',
            verticalAlign: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            position: 'relative',
            background: `${window.colors.pink}`,
          }}
        >
          <Row
            style={{
              padding: '5%',
              width: '100%',
              justifyContent: 'center',
              alignContent: 'center',
            }}
          >
            {loruInfoData.map((item) => (
              <Col xs={24} xl={8} key={item.title}>
                <Card
                  cover={
                    <img
                      style={{
                        width: '90%',
                        borderRadius: '16px',
                        objectFit: 'cover',
                      }}
                      src={item.imgUrl}
                    />
                  }
                  style={{
                    maxWidth: '540px',
                    height: '100%',
                    backgroundColor: 'transparent',
                    objectFit: 'fill',
                    padding: '5px',
                  }}
                >
                  <Meta
                    title={
                      <Typography.Title level={5} style={{ overflow: 'visible' }}>
                        {' '}
                        {item.title}
                      </Typography.Title>
                    }
                    description={
                      <Typography.Paragraph
                        style={{ height: '20%', width: '100%', overflow: 'visible' }}
                      >
                        {' '}
                        {item.content}{' '}
                      </Typography.Paragraph>
                    }
                  />
                </Card>
              </Col>
            ))}
          </Row>
        </Space>
        {/* Shop */}

        <LoruShop />
        {/* FAQ KORTIT */}
        <Space
          style={{
            // padding: '5%',
            width: '100%',
            verticalAlign: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            position: 'relative',
            background: `${window.colors.white}`,
          }}
        >
          <Row
            style={{
              padding: '5%',
              width: '100%',
              justifyContent: 'center',
              alignContent: 'center',
            }}
          >
            <Col xs={24} xl={16}>
              <Typography.Title level={1}>{t('landing.faqHeader')}</Typography.Title>
              <Typography.Paragraph>{t('landing.faqBody')}</Typography.Paragraph>
              <Collapse
                style={{ background: `${window.colors.teal}` }}
                size="large"
                items={loruFaqData.map((item, index) => ({
                  key: `faq-${index}`,
                  label: <Typography.Title level={5}>{item.title}</Typography.Title>,
                  children: (
                    <>
                      <Typography.Paragraph>{item.content}</Typography.Paragraph>
                      {item.imgUrl && <img src={item.imgUrl} style={{ height: '100%' }} />}
                    </>
                  ),
                }))}
              />
            </Col>
          </Row>
        </Space>
        {/* FOOTER */}
        <Space
          direction="vertical"
          style={{
            width: '100%',
            verticalAlign: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            position: 'relative',
            // marginBottom: '80px',
            padding: '25px',
            background: `${window.colors.teal}`,
          }}
        >
          <img width={'200px'} src="/logo.svg" />
          ❤️ LoruGames - 2025 ❤️ <br />
          miika (at) lorugames.com
        </Space>
      </div>
    </>
  );
};
export default Landing;
