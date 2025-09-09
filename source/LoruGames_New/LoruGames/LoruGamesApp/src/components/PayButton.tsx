import { Button } from 'antd';
import React, { useContext } from 'react';
import { PayModalContext } from '@/layouts/GlobalWrapper';

// INFO TEMP remove stripe and trial
// export default () => {
//   const { payModalVisible, setPayModalVisible } = useContext(PayModalContext);
//   // useEffect(() => {
//   //   if (window.user?.hasValidLicense && window.user?.subsciptionType !== 'trial') {
//   //     location.reload();
//   //     return null;
//   //   }
//   // }, []);

//   return (
//     <>
//       {(window.user.hasValidLicense &&
//         (window.user.subsciptionType && window.user.subsciptionType !== 'trial' ? (
//           // <Button size="large" type="link">
//           //   Manage Active License
//           // </Button>
//           <></>
//         ) : (
//           <Button size="large" type="link" onClick={() => setPayModalVisible(true)}>
//             Upgrade License
//           </Button>
//         ))) || (
//         <Button size="large" type="primary" onClick={() => setPayModalVisible(true)}>
//           See the full data and names with the premium license
//         </Button>
//       )}
//     </>
//   );
// };


export default () => {
  const { payModalVisible, setPayModalVisible } = useContext(PayModalContext);
  // useEffect(() => {
  //   if (window.user?.hasValidLicense && window.user?.subsciptionType !== 'trial') {
  //     location.reload();
  //     return null;
  //   }
  // }, []);

  return (
    <>
      {(window.user.hasValidLicense &&
        (window.user.subsciptionType && window.user.subsciptionType !== 'trial' ? (
          // <Button size="large" type="link">
          //   Manage Active License
          // </Button>
          <></>
        ) : (
          <Button size="large" type="link" onClick={() => setPayModalVisible(true)}>
            Upgrade License
          </Button>
        ))) || (
        null
      )}
    </>
  );
};
